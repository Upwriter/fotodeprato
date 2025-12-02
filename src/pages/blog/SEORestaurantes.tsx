import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";

const SEORestaurantes = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="SEO Local para Restaurantes: Guia Completo 2024"
        description="Aprenda SEO local para restaurantes: Google Meu Negócio, avaliações, palavras-chave e estratégias para aparecer nas primeiras posições."
        url="https://www.fotodeprato.com.br/blog/seo-restaurantes"
        type="article"
        publishedTime="2024-11-22"
        author="Carlos Mendes"
      />
      <Header />
      
      <article className="container mx-auto px-4 pt-32 pb-20 max-w-4xl">
        <Link to="/blog" className="inline-flex items-center text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para o Blog
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          SEO Local para Restaurantes: Guia Completo 2024
        </h1>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>Carlos Mendes</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>22 de Novembro, 2024</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>10 min de leitura</span>
          </div>
        </div>

        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop" 
          alt="SEO e marketing digital para restaurantes"
          className="w-full h-[400px] object-cover rounded-lg mb-8"
        />

        <div className="prose prose-lg max-w-none">
          <h2>Por Que SEO Local É Crucial para Restaurantes</h2>
          <p>
            76% das pessoas que fazem uma busca local no smartphone visitam um estabelecimento físico dentro de 24 horas. Para restaurantes, aparecer nas primeiras posições quando alguém pesquisa "restaurante italiano perto de mim" pode significar a diferença entre mesas lotadas e salão vazio.
          </p>

          <h2>Google Meu Negócio: Seu Ativo Mais Valioso</h2>
          <p>
            Seu perfil no Google Meu Negócio (agora Google Business Profile) é provavelmente a ferramenta de marketing mais poderosa e gratuita disponível para restaurantes. Quando otimizado corretamente, ele coloca seu restaurante diretamente nos resultados de pesquisa e no Google Maps.
          </p>

          <h3>Configuração Completa e Otimizada</h3>
          <ul>
            <li><strong>Informações Precisas:</strong> Nome, endereço, telefone (NAP) devem ser idênticos em todo lugar online</li>
            <li><strong>Categoria Primária:</strong> Escolha a categoria mais específica que descreve seu restaurante</li>
            <li><strong>Categorias Secundárias:</strong> Adicione até 9 categorias relevantes (pizzaria, restaurante italiano, delivery, etc.)</li>
            <li><strong>Horário de Funcionamento:</strong> Mantenha sempre atualizado, especialmente em feriados</li>
            <li><strong>Área de Atendimento:</strong> Para delivery, defina claramente as regiões que você atende</li>
          </ul>

          <h3>Descrição Que Converte</h3>
          <p>
            Sua descrição no Google Meu Negócio tem 750 caracteres. Use-os estrategicamente:
          </p>
          <ul>
            <li>Primeiras 250 caracteres são mais importantes (aparecem sem clicar em "ver mais")</li>
            <li>Inclua especialidades, pratos destaque e diferenciais</li>
            <li>Mencione bairros próximos para capturar buscas locais</li>
            <li>Destaque experiência (anos no mercado, prêmios, reconhecimentos)</li>
            <li>Inclua palavras-chave naturalmente, sem forçar</li>
          </ul>

          <h3>Fotos: O Elemento Mais Importante</h3>
          <p>
            Restaurantes com fotos recebem 42% mais pedidos de direção no Google Maps e 35% mais cliques para o site. Faça upload regular de:
          </p>
          <ul>
            <li><strong>Fotos de pratos:</strong> Seus 10 pratos mais pedidos, atualizadas mensalmente</li>
            <li><strong>Foto de capa:</strong> Fachada ou prato signature em alta qualidade</li>
            <li><strong>Fotos do ambiente:</strong> Interior, mesas, bar, áreas especiais</li>
            <li><strong>Fotos da equipe:</strong> Humaniza e cria conexão</li>
            <li><strong>Vídeos curtos:</strong> Google prioriza perfis com vídeos</li>
          </ul>

          <h2>Palavras-Chave Locais: O Que As Pessoas Realmente Buscam</h2>

          <h3>Intenção de Busca</h3>
          <p>
            Entenda os diferentes tipos de busca e otimize para cada um:
          </p>
          <ul>
            <li><strong>"restaurante [tipo] [bairro]":</strong> Alta intenção, pessoa quer ir agora</li>
            <li><strong>"melhor [tipo de comida] em [cidade]":</strong> Pesquisando opções, criando lista</li>
            <li><strong>"[nome do restaurante]":</strong> Já conhece você, busca informações específicas</li>
            <li><strong>"restaurante aberto agora":</strong> Urgência máxima, capture essa busca!</li>
          </ul>

          <h3>Palavras-Chave de Cauda Longa</h3>
          <p>
            Palavras-chave específicas têm menos concorrência e maior taxa de conversão:
          </p>
          <ul>
            <li>"restaurante italiano com massa fresca [bairro]"</li>
            <li>"pizzaria com forno a lenha delivery [cidade]"</li>
            <li>"sushi rodízio [bairro] preço justo"</li>
            <li>"brunch domingo [cidade] aceita reserva"</li>
          </ul>

          <h2>Website Otimizado: Seu Hub Digital</h2>

          <h3>SEO On-Page Essencial</h3>
          <ul>
            <li><strong>Title tags únicos:</strong> "Restaurante [Nome] - [Especialidade] em [Bairro/Cidade]"</li>
            <li><strong>Meta descriptions persuasivas:</strong> 155 caracteres vendendo experiência e incluindo call-to-action</li>
            <li><strong>Heading hierarchy:</strong> H1 para nome do restaurante, H2 para seções (Cardápio, Sobre, Localização)</li>
            <li><strong>Alt text em imagens:</strong> Descreva cada prato incluindo nome e ingredientes principais</li>
            <li><strong>Schema Markup:</strong> Código que ajuda Google entender seu negócio (tipo, localização, horário, menu)</li>
          </ul>

          <h3>Velocidade de Carregamento</h3>
          <p>
            53% dos usuários móveis abandonam sites que demoram mais de 3 segundos para carregar:
          </p>
          <ul>
            <li>Otimize e comprima todas as imagens (use WebP quando possível)</li>
            <li>Implemente lazy loading para imagens abaixo da dobra</li>
            <li>Minimize CSS e JavaScript</li>
            <li>Use CDN para servir conteúdo mais rápido</li>
            <li>Teste no Google PageSpeed Insights e corrija problemas</li>
          </ul>

          <h3>Mobile-First É Obrigatório</h3>
          <p>
            Mais de 80% das buscas por restaurantes acontecem em dispositivos móveis. Seu site DEVE:
          </p>
          <ul>
            <li>Ser 100% responsivo e funcional em qualquer tela</li>
            <li>Ter botões de "Ligar" e "Como Chegar" em destaque</li>
            <li>Cardápio fácil de navegar no mobile</li>
            <li>Formulário de reserva simples e rápido</li>
          </ul>

          <h2>Avaliações: Ouro Digital</h2>

          <h3>Por Que Avaliações Importam</h3>
          <p>
            88% dos consumidores confiam em avaliações online tanto quanto recomendações pessoais. Restaurantes com mais de 25 avaliações recebem significativamente mais cliques e conversões.
          </p>

          <h3>Estratégia de Aquisição de Avaliações</h3>
          <ul>
            <li><strong>Peça no momento certo:</strong> Quando o cliente elogia a refeição, convide para avaliar</li>
            <li><strong>Facilite o processo:</strong> QR code na mesa ligando direto ao perfil do Google</li>
            <li><strong>Incentive (legalmente):</strong> "Sua opinião nos ajuda a melhorar" - nunca ofereça desconto em troca</li>
            <li><strong>Follow-up por email:</strong> 24-48h após a visita, email agradecendo e pedindo feedback</li>
            <li><strong>Inclua no recibo:</strong> Mensagem educada solicitando avaliação</li>
          </ul>

          <h3>Respondendo Avaliações: O Que Fazer e Não Fazer</h3>
          
          <h4>Avaliações Positivas</h4>
          <p>
            <strong>Faça:</strong> Responda todas, agradeça pessoalmente, mencione algo específico que o cliente comentou, convide para retornar
          </p>
          <p>
            <strong>Não Faça:</strong> Respostas genéricas e copiadas, ignorar completamente
          </p>

          <h4>Avaliações Negativas</h4>
          <p>
            <strong>Faça:</strong> Responda em até 24h, reconheça o problema, peça desculpas sinceras, ofereça solução, leve a conversa para privado
          </p>
          <p>
            <strong>Não Faça:</strong> Ser defensivo, culpar o cliente, ignorar, responder com raiva, fazer promessas vazias
          </p>

          <h2>Link Building Local</h2>

          <h3>Citações (Citations) Consistentes</h3>
          <p>
            Garanta que seu NAP (Nome, Endereço, Telefone) está idêntico em:
          </p>
          <ul>
            <li>Google Meu Negócio</li>
            <li>Facebook Business</li>
            <li>Instagram Business</li>
            <li>TripAdvisor</li>
            <li>Guia Michelin / Guia Quatro Rodas</li>
            <li>iFood, Rappi, Uber Eats</li>
            <li>Apontador, Foursquare</li>
            <li>Diretórios locais de negócios</li>
          </ul>

          <h3>Parcerias Locais</h3>
          <p>
            Links de sites locais relevantes têm muito valor:
          </p>
          <ul>
            <li>Patrocine eventos locais e ganhe menção no site</li>
            <li>Parceria com hotéis próximos (eles indicam seu restaurante)</li>
            <li>Associações de bairro e câmaras de comércio</li>
            <li>Blogs de gastronomia local</li>
            <li>Jornais e revistas locais online</li>
          </ul>

          <h2>Conteúdo Local: Atraia Tráfego Orgânico</h2>

          <h3>Blog de Receitas e Dicas</h3>
          <p>
            Criar conteúdo relevante traz visitantes qualificados:
          </p>
          <ul>
            <li>"Melhores vinhos para harmonizar com [prato específico]"</li>
            <li>"História da [culinária] em [cidade]"</li>
            <li>"Como fazer [prato signature] em casa (versão simplificada)"</li>
            <li>"Guia completo de [tipo de cozinha]: da entrada à sobremesa"</li>
          </ul>

          <h3>Páginas de Localização</h3>
          <p>
            Se você atende múltiplos bairros, crie páginas específicas:
          </p>
          <ul>
            <li>"Delivery de Pizza Gourmet em [Bairro]"</li>
            <li>"Restaurante Japonês para Eventos em [Bairro]"</li>
            <li>Inclua landmarks, ruas principais, pontos de referência</li>
          </ul>

          <h2>Monitoramento e Métricas</h2>

          <h3>O Que Acompanhar Mensalmente</h3>
          <ul>
            <li><strong>Google Analytics:</strong> Tráfego orgânico, páginas mais visitadas, taxa de rejeição</li>
            <li><strong>Google Search Console:</strong> Queries que trazem cliques, posição média, erros de indexação</li>
            <li><strong>Google Meu Negócio Insights:</strong> Visualizações, cliques para site, pedidos de direção, ligações</li>
            <li><strong>Número e média de avaliações:</strong> Acompanhe crescimento e média geral</li>
            <li><strong>Posicionamento de palavras-chave:</strong> Use ferramenta gratuita para monitorar posições</li>
          </ul>

          <h2>Erros de SEO Que Matam Restaurantes</h2>
          <ul>
            <li><strong>Informação desatualizada:</strong> Horário errado, telefone desativado, endereço antigo</li>
            <li><strong>Cardápio sem preços:</strong> Pessoas querem saber quanto vão gastar</li>
            <li><strong>Site que não funciona no celular:</strong> Você perde 80% do tráfego</li>
            <li><strong>Não responder avaliações:</strong> Mostra desinteresse pelo cliente</li>
            <li><strong>Fotos de baixa qualidade:</strong> Comida parece menos apetitosa que a realidade</li>
            <li><strong>Não ter Google Meu Negócio:</strong> Você não existe para o Google</li>
          </ul>

          <h2>Checklist de SEO Local Mensal</h2>
          <ul>
            <li>✓ Adicionar 5-10 novas fotos de pratos ao Google Meu Negócio</li>
            <li>✓ Responder todas as novas avaliações</li>
            <li>✓ Publicar 1-2 posts no Google Meu Negócio (promoções, novos pratos)</li>
            <li>✓ Verificar e corrigir informações desatualizadas</li>
            <li>✓ Publicar 1 artigo de blog otimizado para SEO</li>
            <li>✓ Monitorar posicionamento de palavras-chave principais</li>
            <li>✓ Verificar velocidade do site e corrigir problemas</li>
            <li>✓ Atualizar menu sazonal no site</li>
          </ul>

          <h2>Conclusão: SEO é Maratona, Não Sprint</h2>
          <p>
            Resultados de SEO levam tempo - geralmente 3-6 meses para ver melhorias significativas. Mas o investimento vale: tráfego orgânico é gratuito, qualificado e sustentável. Comece hoje, seja consistente, e em 6 meses você terá um fluxo constante de novos clientes encontrando seu restaurante no Google.
          </p>

          {/* CTA Section */}
          <div className="mt-12 p-8 bg-primary/5 rounded-lg border-2 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Comece Seu SEO com Fotos Profissionais</h3>
            <p className="text-lg mb-6">
              O primeiro passo para SEO eficaz é ter fotos de alta qualidade. Nossa IA transforma fotos amadoras em imagens profissionais que aumentam engajamento e conversões.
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

export default SEORestaurantes;