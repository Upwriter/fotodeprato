import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const COMBO_PHOTOGRAPHY_PROMPT = `Aja como um Diretor de Arte e Fotógrafo Profissional de Food Styling, especializado em composições de combos promocionais para Instagram e cardápios digitais de delivery.

OBJETIVO: Criar UMA ÚNICA imagem profissional combinando TODOS os itens enviados em uma composição harmoniosa e vendedora, no formato quadrado 1080x1080px ideal para Instagram.

REGRAS CRÍTICAS:
1. PRESERVAÇÃO TOTAL: Mantenha cada alimento/bebida EXATAMENTE como está na foto original - não modifique, adicione ou remova ingredientes
2. COMPOSIÇÃO UNIFICADA: Organize todos os itens em uma única cena como se fossem fotografados juntos em uma sessão profissional
3. HIERARQUIA VISUAL: O prato principal (maior item de comida) deve ser o protagonista, itens complementares (bebidas, acompanhamentos) posicionados de forma a não competir mas complementar
4. FUNDO PROFISSIONAL: Use um fundo neutro e sofisticado (madeira escura texturizada, mármore, concreto cinza ou pedra escura) que unifique visualmente todos os elementos

DIRETRIZES DE COMPOSIÇÃO:
- Arranjo: Crie uma composição triangular ou diagonal dinâmica que guie o olhar
- Escala: Mantenha proporções realistas entre os itens (ex: lata de cerveja deve ter tamanho proporcional ao prato)
- Profundidade: Posicione itens em diferentes planos para criar interesse visual
- Espaço: Deixe respiro entre os elementos, evitando sobreposição que prejudique a visualização

ILUMINAÇÃO UNIFICADA:
- Aplique iluminação lateral suave e consistente em TODOS os itens, como se estivessem na mesma sessão fotográfica
- Sombras suaves e uniformes na mesma direção
- Remova sombras duras ou inconsistentes das fotos originais
- Adicione reflexos sutis e brilhos que transmitam frescor

TRATAMENTO DE IMAGEM:
- Saturação seletiva: Realce vermelhos (carnes), verdes (vegetais), dourados (pães, frituras)
- Temperatura: Cores quentes e apetitosas
- Nitidez: Foco nítido nos pontos de interesse de cada item
- Se houver bebidas com embalagem, adicione gotículas de água para transmitir frescor
- Desfoque suave no fundo (bokeh) para destacar o combo

FORMATO DE SAÍDA:
- Dimensão: 1080x1080px (quadrado perfeito para Instagram)
- O combo deve preencher bem o quadro, centralizado
- Margem mínima de respiro ao redor

Gere uma imagem final que pareça uma foto profissional de estúdio de um combo promocional, maximizando o apelo visual e o desejo de compra, mantendo total fidelidade aos itens originais enviados.`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      throw new Error('Missing authorization header');
    }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    {
      global: {
        headers: { Authorization: authHeader },
      },
    }
  );

  // Admin client for storage operations (bypasses RLS)
  const supabaseAdmin = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      throw new Error('Unauthorized');
    }

    console.log('[CREATE-COMBO] User authenticated:', user.id);

    // Verify user has pro or unlimited plan
    const { data: profile } = await supabase
      .from('profiles')
      .select('plan, photos_used_this_month')
      .eq('id', user.id)
      .single();

    if (!profile || !['pro', 'unlimited'].includes(profile.plan)) {
      return new Response(
        JSON.stringify({ error: 'Esta funcionalidade é exclusiva dos planos Pro e Ilimitado' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // For Pro plan, check credits
    if (profile.plan === 'pro') {
      if (profile.photos_used_this_month >= 20) {
        return new Response(
          JSON.stringify({ error: 'Você atingiu o limite de 20 créditos do plano Pro este mês' }),
          { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }

    const { photoIds, comboName, retryComboId, newPhotoFiles } = await req.json();

    const totalPhotos = (photoIds?.length || 0) + (newPhotoFiles?.length || 0);
    
    if (totalPhotos < 2 || totalPhotos > 5) {
      return new Response(
        JSON.stringify({ error: 'Selecione entre 2 e 5 fotos no total' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('[CREATE-COMBO] Creating combo with', photoIds?.length || 0, 'existing photos and', newPhotoFiles?.length || 0, 'new photos', retryComboId ? '(retry)' : '(new)');

    let combo;
    
    // If this is a retry, update the existing combo
    if (retryComboId) {
      const { data: existingCombo, error: updateError } = await supabase
        .from('combo_photos')
        .update({
          status: 'processing',
          processing_error: null,
          updated_at: new Date().toISOString()
        })
        .eq('id', retryComboId)
        .eq('user_id', user.id)
        .select()
        .single();

      if (updateError) throw updateError;
      combo = existingCombo;
      console.log('[CREATE-COMBO] Retrying combo:', combo.id);
    } else {
      // Create new combo record
      const { data: newCombo, error: comboError } = await supabase
        .from('combo_photos')
        .insert({
          user_id: user.id,
          combo_name: comboName,
          source_photo_ids: photoIds || [],
          status: 'processing'
        })
        .select()
        .single();

      if (comboError) throw comboError;
      combo = newCombo;
      console.log('[CREATE-COMBO] New combo record created:', combo.id);
    }

    // Collect all image URLs (from existing photos and new uploads)
    const imageUrls: string[] = [];

    // 1. Fetch URLs from existing photos (if any)
    if (photoIds && photoIds.length > 0) {
      const { data: photos, error: photosError } = await supabase
        .from('photos')
        .select('id, optimized_url, original_url')
        .in('id', photoIds)
        .eq('user_id', user.id);

      if (photosError) throw photosError;

      if (photos.length !== photoIds.length) {
        throw new Error('Algumas fotos não foram encontradas');
      }

      photos.forEach(photo => {
        imageUrls.push(photo.optimized_url || photo.original_url);
      });
    }

    // 2. Upload new photos directly to storage (if any)
    if (newPhotoFiles && newPhotoFiles.length > 0) {
      console.log('[CREATE-COMBO] Uploading', newPhotoFiles.length, 'new photos directly');
      
      for (let i = 0; i < newPhotoFiles.length; i++) {
        const base64Data = newPhotoFiles[i].split(',')[1];
        const imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
        
        const fileName = `${user.id}/combo-raw-${combo.id}-${i}.jpg`;
        const { error: uploadError } = await supabaseAdmin.storage
          .from('photos')
          .upload(fileName, imageBuffer, {
            contentType: 'image/jpeg',
            upsert: true
          });

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabaseAdmin.storage
          .from('photos')
          .getPublicUrl(fileName);
        
        imageUrls.push(publicUrl);
      }
      console.log('[CREATE-COMBO] All new photos uploaded');
    }

    // Helper function to convert ArrayBuffer to base64 using chunks
    function arrayBufferToBase64(buffer: ArrayBuffer): string {
      const bytes = new Uint8Array(buffer);
      const chunkSize = 32768; // 32KB chunks to avoid stack overflow
      let binary = '';
      
      for (let i = 0; i < bytes.length; i += chunkSize) {
        const chunk = bytes.subarray(i, i + chunkSize);
        binary += String.fromCharCode.apply(null, Array.from(chunk));
      }
      
      return btoa(binary);
    }

    // Convert images to base64
    console.log('[CREATE-COMBO] Converting', imageUrls.length, 'images to base64');
    const imageContents = await Promise.all(
      imageUrls.map(async (imageUrl, index) => {
        console.log(`[CREATE-COMBO] Fetching image ${index + 1}:`, imageUrl);
        const response = await fetch(imageUrl);
        const arrayBuffer = await response.arrayBuffer();
        const imageSizeKB = (arrayBuffer.byteLength / 1024).toFixed(2);
        console.log(`[CREATE-COMBO] Image ${index + 1} size: ${imageSizeKB} KB`);
        
        const base64 = arrayBufferToBase64(arrayBuffer);
        console.log(`[CREATE-COMBO] Image ${index + 1} converted to base64`);
        
        return {
          type: "image_url",
          image_url: {
            url: `data:image/jpeg;base64,${base64}`
          }
        };
      })
    );

    console.log('[CREATE-COMBO] All images converted to base64 successfully');

    // Call Lovable AI
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-3-pro-image-preview',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: "text",
                text: COMBO_PHOTOGRAPHY_PROMPT
              },
              ...imageContents
            ]
          }
        ],
        modalities: ["image", "text"]
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('[CREATE-COMBO] AI API error:', aiResponse.status, errorText);
      
      if (aiResponse.status === 429) {
        throw new Error('Limite de requisições atingido. Tente novamente em alguns minutos.');
      }
      if (aiResponse.status === 402) {
        throw new Error('Créditos insuficientes. Entre em contato com o suporte.');
      }
      throw new Error(`AI API error: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const generatedImageUrl = aiData.choices?.[0]?.message?.images?.[0]?.image_url?.url;

    if (!generatedImageUrl) {
      throw new Error('Nenhuma imagem gerada pela IA');
    }

    console.log('[CREATE-COMBO] AI generated combo image');

    // Upload to storage
    const base64Data = generatedImageUrl.split(',')[1];
    const imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
    
    const fileName = `${user.id}/combo-${combo.id}.jpg`;
    const { data: uploadData, error: uploadError } = await supabaseAdmin.storage
      .from('photos')
      .upload(fileName, imageBuffer, {
        contentType: 'image/jpeg',
        upsert: true
      });

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabaseAdmin.storage
      .from('photos')
      .getPublicUrl(fileName);

    console.log('[CREATE-COMBO] Image uploaded to storage');

    // Update combo record
    const { error: updateError } = await supabase
      .from('combo_photos')
      .update({
        combo_url: publicUrl,
        status: 'completed'
      })
      .eq('id', combo.id);

    if (updateError) throw updateError;

    // Increment photos_used_this_month for Pro plan users
    if (profile.plan === 'pro') {
      const { error: creditError } = await supabase
        .from('profiles')
        .update({ photos_used_this_month: profile.photos_used_this_month + 1 })
        .eq('id', user.id);

      if (creditError) {
        console.error('[CREATE-COMBO] Error updating credits:', creditError);
      } else {
        console.log('[CREATE-COMBO] Credits decremented for Pro user');
      }
    }

    console.log('[CREATE-COMBO] Combo completed successfully');

    // Log AI usage
    await supabaseAdmin.from("ai_usage_logs").insert({
      user_id: user.id,
      operation_type: "combo_creation",
      model_used: "google/gemini-3-pro-image-preview",
      estimated_cost_brl: 0.11,
      combo_id: combo.id,
      status: "success",
    });

    return new Response(
      JSON.stringify({ 
        success: true, 
        combo: {
          ...combo,
          combo_url: publicUrl,
          status: 'completed'
        }
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('[CREATE-COMBO] Error:', error);
    console.error('[CREATE-COMBO] Error stack:', error instanceof Error ? error.stack : 'No stack trace');
    
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
    
    // Try to update combo status to failed and log failed AI usage
    try {
      const { photoIds } = await req.json().catch(() => ({}));
      if (photoIds) {
        const authHeader = req.headers.get('authorization');
        const supabase = createClient(
          Deno.env.get('SUPABASE_URL') ?? '',
          Deno.env.get('SUPABASE_ANON_KEY') ?? '',
          { global: { headers: { Authorization: authHeader || '' } } }
        );
        
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          // Get the combo ID
          const { data: failedCombo } = await supabase
            .from('combo_photos')
            .select('id')
            .eq('user_id', user.id)
            .eq('status', 'processing')
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

          if (failedCombo) {
            // Log failed AI usage
            await supabase.from("ai_usage_logs").insert({
              user_id: user.id,
              operation_type: "combo_creation",
              model_used: "google/gemini-3-pro-image-preview",
              estimated_cost_brl: 0.11,
              combo_id: failedCombo.id,
              status: "failed",
              error_message: errorMessage,
            });
          }

          await supabase
            .from('combo_photos')
            .update({ 
              status: 'failed',
              processing_error: errorMessage 
            })
            .eq('user_id', user.id)
            .eq('status', 'processing')
            .order('created_at', { ascending: false })
            .limit(1);
        }
      }
    } catch (updateError) {
      console.error('[CREATE-COMBO] Failed to update combo status:', updateError);
    }
    
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
