import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";

const GoogleMeuNegocioRestaurantes = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Google Meu Negócio: Transformando Buscas em Mesas Lotadas"
        description="Guia completo para otimizar o perfil do Google Meu Negócio do seu restaurante e aumentar visibilidade, avaliações e clientes."
        url="https://www.fotodeprato.com.br/blog/google-meu-negocio-restaurantes"
        type="article"
        publishedTime="2024-11-20"
        author="Pedro Santos"
      />
      <Header />
      
      <article className="container mx-auto px-4 pt-32 pb-20 max-w-4xl">
        <Link to="/blog" className="inline-flex items-center text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para o Blog
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Google Meu Negócio: Transformando Buscas em Mesas Lotadas
        </h1>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>Pedro Santos</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>20 de Novembro, 2024</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>9 min de leitura</span>
          </div>
        </div>

        <img 
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=600&fit=crop" 
          alt="Google Meu Negócio para restaurantes"
          className="w-full h-[400px] object-cover rounded-lg mb-8"
        />

        <div className="prose prose-lg max-w-none">
          <h2>O Poder do Google Meu Negócio para Restaurantes</h2>
          <p>
            Quando alguém pesquisa "restaurante perto de mim", o Google Meu Negócio decide quais estabelecimentos aparecem primeiro. Para restaurantes, este é o canal de marketing digital mais importante - e é completamente gratuito. Dominar esta ferramenta pode triplicar sua visibilidade local e encher suas mesas.
          </p>

          <h2>Primeiros Passos: Reivindicando e Verificando</h2>

          <h3>1. Reivindique Seu Perfil</h3>
          <p>
            Acesse business.google.com e procure pelo nome do seu restaurante. Três cenários possíveis:
          </p>
          <ul>
            <li><strong>Perfil já existe:</strong> Clique em "Reivindicar este negócio"</li>
            <li><strong>Perfil não existe:</strong> Crie um novo com informações completas</li>
            <li><strong>Perfil já é seu:</strong> Otimize seguindo este guia</li>
          </ul>

          <h3>2. Verificação</h3>
          <p>
            Google precisa confirmar que você é o dono legítimo. Métodos comuns:
          </p>
          <ul>
            <li><strong>Cartão postal:</strong> Google envia código para o endereço (5-14 dias)</li>
            <li><strong>Telefone ou SMS:</strong> Para alguns negócios elegíveis</li>
            <li><strong>Email:</strong> Se você já tem email verificado do Google Workspace</li>
            <li><strong>Verificação instantânea:</strong> Se seu site já está verificado no Google Search Console</li>
          </ul>

          <h2>Otimização Completa do Perfil</h2>

          <h3>Informações Básicas (NAP Consistency)</h3>
          <p>
            Nome, Endereço e Telefone devem ser idênticos em TODOS os lugares online:
          </p>
          <ul>
            <li><strong>Nome:</strong> Use o nome oficial, exatamente como na fachada</li>
            <li><strong>Endereço:</strong> Formato padrão, com CEP correto</li>
            <li><strong>Telefone:</strong> Número que realmente atende, formato (XX) XXXXX-XXXX</li>
            <li><strong>Website:</strong> URL principal do site (use https://)</li>
            <li><strong>Horário:</strong> Atualizado e preciso, incluindo feriados especiais</li>
          </ul>

          <h3>Categorias: A Base da Descoberta</h3>
          <p>
            Categorias determinam quando seu restaurante aparece nas buscas. Escolha estrategicamente:
          </p>
          <ul>
            <li><strong>Categoria Principal:</strong> Mais específica possível ("Restaurante Italiano" não "Restaurante")</li>
            <li><strong>Categorias Secundárias (até 9):</strong> Pizza, Massas, Delivery, Bar, Restaurante Familiar</li>
            <li><strong>Evite:</strong> Categorias que não refletem seu negócio - Google penaliza</li>
          </ul>

          <h3>Descrição Irresistível (750 Caracteres)</h3>
          <p>
            Primeiros 250 caracteres são críticos (aparecem sem expandir):
          </p>
          <ul>
            <li>Primeiro parágrafo: Especialidade e diferencial principal</li>
            <li>Segundo parágrafo: Pratos destaque, experiência, prêmios</li>
            <li>Terceiro parágrafo: Ambiente, ocasiões, bairros que você atende</li>
            <li>Inclua palavras-chave naturalmente (não force)</li>
            <li>Termine com call-to-action suave</li>
          </ul>

          <h4>Exemplo de Descrição Eficaz</h4>
          <p className="text-sm bg-muted p-4 rounded">
            "Trattoria Bella Napoli traz a autêntica culinária italiana para o coração de Pinheiros. Massas frescas feitas diariamente, molhos de receitas familiares de quatro gerações, e pizzas em forno a lenha napolitano desde 1998.
            
            Nosso menu destaca o Ragu alla Bolognese (8h de cozimento lento), Risotto al Tartufo com trufas importadas, e a Pizza Margherita premiada no concurso Sabor Italiano 2023.
            
            Ambiente acolhedor perfeito para jantares românticos, almoços de negócios e celebrações em família. Atendemos Pinheiros, Jardins, Vila Madalena e região. Reservas recomendadas para fins de semana."
          </p>

          <h2>Fotos: Seu Vendedor Silencioso</h2>

          <h3>Impacto das Fotos</h3>
          <p>
            Perfis com fotos de qualidade recebem:
          </p>
          <ul>
            <li>42% mais pedidos de direção no Google Maps</li>
            <li>35% mais cliques para o website</li>
            <li>Significativamente mais ligações</li>
          </ul>

          <h3>Estratégia de Fotos</h3>
          <ul>
            <li><strong>Foto de capa:</strong> Seu prato signature ou fachada impecável</li>
            <li><strong>Logo:</strong> Quadrado, fundo branco ou transparente, 720x720px mínimo</li>
            <li><strong>Pratos (15-30 fotos):</strong> Seus top sellers, atualizadas mensalmente</li>
            <li><strong>Interior (8-12 fotos):</strong> Diferentes ângulos do salão, mesas, bar</li>
            <li><strong>Exterior (3-5 fotos):</strong> Fachada dia/noite, área externa, entrada</li>
            <li><strong>Equipe (3-5 fotos):</strong> Chef, equipe, bastidores</li>
            <li><strong>Cardápios:</strong> Foto clara e legível do menu</li>
          </ul>

          <h3>Especificações Técnicas</h3>
          <ul>
            <li>Formato: JPG ou PNG</li>
            <li>Resolução mínima: 720x720px (quadrado) ou 720x540px (paisagem)</li>
            <li>Tamanho: Entre 10KB e 5MB</li>
            <li>Qualidade: Fotos claras, bem iluminadas, profissionais</li>
          </ul>

          <h2>Posts: Engajamento Regular</h2>

          <h3>Tipos de Posts</h3>
          <ul>
            <li><strong>Novidades:</strong> Novos pratos, menu sazonal, mudanças</li>
            <li><strong>Eventos:</strong> Happy hour especial, noite temática, música ao vivo</li>
            <li><strong>Ofertas:</strong> Promoções, combos, descontos (sempre com termos claros)</li>
            <li><strong>Produtos:</strong> Destaque um prato específico com preço</li>
          </ul>

          <h3>Frequência Ideal</h3>
          <p>
            Poste 2-4 vezes por semana para manter o perfil ativo. Posts expiram em 7 dias, então mantenha conteúdo fresco regularmente.
          </p>

          <h3>Dicas para Posts Eficazes</h3>
          <ul>
            <li>Use fotos chamativas de alta qualidade</li>
            <li>Textos curtos e diretos (até 300 palavras)</li>
            <li>Sempre inclua call-to-action ("Reserve agora", "Peça pelo delivery")</li>
            <li>Adicione link para reservas ou pedidos quando relevante</li>
          </ul>

          <h2>Avaliações: Seu Capital Social</h2>

          <h3>Por Que Avaliações São Críticas</h3>
          <ul>
            <li>Influenciam ranking nos resultados locais do Google</li>
            <li>88% dos consumidores confiam tanto quanto recomendações pessoais</li>
            <li>Média acima de 4.0 estrelas é essencial para competitividade</li>
            <li>Quantidade também importa: mais de 25 avaliações gera confiança</li>
          </ul>

          <h3>Como Aumentar Volume de Avaliações</h3>
          <ul>
            <li><strong>Momento certo:</strong> Quando cliente elogia, convide para avaliar</li>
            <li><strong>QR Code:</strong> Na mesa, no recibo, fácil de escanear</li>
            <li><strong>Email follow-up:</strong> 24-48h após visita, educado e pessoal</li>
            <li><strong>Facilite:</strong> Link direto para avaliação (não para o perfil geral)</li>
            <li><strong>Treine equipe:</strong> Todos devem pedir avaliações naturalmente</li>
          </ul>

          <h3>Respondendo Avaliações</h3>

          <h4>Avaliações Positivas (4-5 estrelas)</h4>
          <p>
            <strong>Sempre responda:</strong> Agradeça nominalmente, mencione algo específico que o cliente comentou, convide para retornar
          </p>
          <p className="text-sm bg-muted p-4 rounded">
            "Obrigado, Maria! Ficamos felizes que você tenha apreciado nosso Risotto de Funghi. Seu feedback sobre o atendimento da nossa equipe alegra nosso dia. Esperamos vê-la em breve para experimentar nosso novo menu de primavera!"
          </p>

          <h4>Avaliações Negativas (1-3 estrelas)</h4>
          <p>
            <strong>Responda em até 24h:</strong>
          </p>
          <ul>
            <li>Reconheça o problema especificamente</li>
            <li>Peça desculpas sinceras (sem desculpas genéricas)</li>
            <li>Explique brevemente o que aconteceu (sem defensiva)</li>
            <li>Ofereça solução concreta</li>
            <li>Convide para conversar offline</li>
          </ul>

          <p className="text-sm bg-muted p-4 rounded">
            "João, pedimos sinceras desculpas pela demora no atendimento na sexta-feira. Tivemos um volume atípico e nossa equipe estava reduzida. Já reforçamos o time para evitar que isso se repita. Gostaríamos de reconquistá-lo - entre em contato conosco no (11) 1234-5678 para que possamos oferecer uma experiência à altura do que você merece."
          </p>

          <h2>Perguntas e Respostas</h2>

          <h3>Responda Rapidamente</h3>
          <p>
            Qualquer pessoa pode fazer perguntas no seu perfil. Responda em até 24h para mostrar que você se importa. Perguntas comuns:
          </p>
          <ul>
            <li>"Tem opções vegetarianas/veganas?"</li>
            <li>"Aceita reservas?"</li>
            <li>"Tem estacionamento?"</li>
            <li>"Serve almoço executivo?"</li>
            <li>"Faz delivery?"</li>
          </ul>

          <h3>FAQ Proativa</h3>
          <p>
            Você mesmo pode adicionar perguntas frequentes e respondê-las. Isso antecipa dúvidas dos clientes e melhora a experiência.
          </p>

          <h2>Insights: Dados Que Importam</h2>

          <h3>Métricas Para Acompanhar</h3>
          <ul>
            <li><strong>Como clientes encontram você:</strong> Busca direta (nome) vs descoberta (categoria/localização)</li>
            <li><strong>Ações dos clientes:</strong> Cliques no site, ligações, pedidos de direção</li>
            <li><strong>Visualizações:</strong> Quantas pessoas veem seu perfil</li>
            <li><strong>Fotos:</strong> Quantas fotos visualizadas, comparações com concorrentes</li>
            <li><strong>Ligações:</strong> Horários de pico para ajustar disponibilidade</li>
          </ul>

          <h3>Use Dados Para Otimizar</h3>
          <p>
            Se muitas pessoas ligam mas poucas visitam: talvez preços não estão claros no perfil. Se muitas visualizações mas poucas ações: fotos podem não estar atrativas o suficiente.
          </p>

          <h2>Funcionalidades Extras</h2>

          <h3>Reservas Integradas</h3>
          <p>
            Integre com parceiros de reserva (como TheFork) para permitir reservas diretamente pelo Google.
          </p>

          <h3>Menu Online</h3>
          <p>
            Adicione link direto para seu cardápio digital ou upload de PDF. Inclua preços sempre que possível.
          </p>

          <h3>Mensagens</h3>
          <p>
            Ative mensagens para permitir que clientes entrem em contato diretamente pelo perfil. Responda em até 24h.
          </p>

          <h3>Produtos</h3>
          <p>
            Destaque pratos específicos com foto, descrição e preço. Google pode mostrá-los diretamente nas buscas.
          </p>

          <h2>Erros Fatais a Evitar</h2>
          <ul>
            <li><strong>Informação desatualizada:</strong> Horário errado = cliente frustrado</li>
            <li><strong>Não responder avaliações:</strong> Mostra desinteresse</li>
            <li><strong>Fotos amadoras ou antigas:</strong> Representa mal seu negócio</li>
            <li><strong>Perfil incompleto:</strong> Google prioriza perfis 100% preenchidos</li>
            <li><strong>Categorias erradas:</strong> Aparecer em buscas irrelevantes desperdiça impressões</li>
            <li><strong>Ignorar perguntas:</strong> Pessoas vão perguntar em outro restaurante</li>
          </ul>

          <h2>Checklist de Manutenção Semanal</h2>
          <ul>
            <li>✓ Adicionar 3-5 novas fotos de pratos</li>
            <li>✓ Criar 2-3 posts sobre novidades ou promoções</li>
            <li>✓ Responder todas as novas avaliações</li>
            <li>✓ Responder todas as perguntas</li>
            <li>✓ Verificar horários especiais para próxima semana</li>
            <li>✓ Revisar insights e ajustar estratégia</li>
          </ul>

          <h2>Conclusão: Consistência Gera Resultados</h2>
          <p>
            Google Meu Negócio recompensa restaurantes que mantêm perfis ativos, atualizados e engajados. Dedique 30 minutos por semana para otimizar e manter seu perfil. Em 2-3 meses, você verá aumento significativo em visibilidade, ligações e visitas.
          </p>

          {/* CTA Section */}
          <div className="mt-12 p-8 bg-primary/5 rounded-lg border-2 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Destaque-se com Fotos Profissionais</h3>
            <p className="text-lg mb-6">
              Seu perfil do Google Meu Negócio merece fotos de qualidade profissional. Nossa IA transforma fotos comuns em imagens que vendem, aumentando cliques e conversões.
            </p>
            <Link to="/">
              <Button size="lg" className="w-full md:w-auto">
                Otimize Suas Fotos Agora
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default GoogleMeuNegocioRestaurantes;