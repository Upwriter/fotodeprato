import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const MenuDigitalDelivery = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Otimizando Seu Cardápio Digital para Delivery"
        description="Dicas específicas para fotos que convertem em plataformas de entrega como iFood e Rappi."
        url="https://www.fotodeprato.com.br/blog/menu-digital-delivery"
        type="article"
        publishedTime="2024-11-20"
        author="Pedro Santos"
      />
      <Header />
      
      <article className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Link to="/blog">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Voltar ao Blog
            </Button>
          </Link>

          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Como Otimizar Seu Cardápio Digital Para Delivery
            </h1>
            
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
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
                <span>6 min de leitura</span>
              </div>
            </div>

            <img 
              src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1200&h=600&fit=crop"
              alt="Cardápio digital otimizado para delivery"
              className="w-full rounded-2xl shadow-2xl mb-8"
            />
          </header>

          <div className="prose prose-lg max-w-none">
            <h2>O Cardápio Digital é Sua Vitrine no Mundo do Delivery</h2>
            
            <p>
              Com o crescimento exponencial do delivery no Brasil, seu cardápio digital 
              tornou-se a principal interface entre seu restaurante e os clientes. Diferente 
              do cardápio físico, onde o cliente já está no estabelecimento, o cardápio digital 
              precisa convencer, seduzir e fechar a venda em segundos - enquanto compete com 
              dezenas de outros restaurantes.
            </p>

            <p>
              Estudos mostram que 93% dos brasileiros já pediram comida online, e o mercado 
              movimenta mais de R$ 30 bilhões anualmente. Nesse cenário competitivo, cada 
              detalhe conta - e a fotografia é o fator número 1 na decisão de compra.
            </p>

            <h2>As Particularidades das Plataformas de Delivery</h2>

            <h3>iFood: O Gigante Brasileiro</h3>

            <p>
              Com mais de 60% do mercado brasileiro, o iFood tem características específicas 
              que você precisa dominar:
            </p>

            <ul>
              <li><strong>Foto quadrada obrigatória:</strong> A relação 1:1 é padrão. Fotos 
              retangulares são cortadas automaticamente, muitas vezes perdendo elementos importantes</li>
              
              <li><strong>Miniatura pequena:</strong> Sua foto aparece inicialmente em tamanho 
              reduzido na lista de restaurantes. Ela precisa ser impactante mesmo pequena</li>
              
              <li><strong>Fundo claro recomendado:</strong> Fundos muito escuros podem se 
              confundir com a interface do app</li>
              
              <li><strong>Peso máximo:</strong> Imagens muito pesadas demoram para carregar, 
              aumentando a taxa de abandono</li>
            </ul>

            <h3>Rappi: Visual Dinâmico</h3>

            <ul>
              <li>Permite fotos retangulares (16:9) que dão mais destaque</li>
              <li>Interface com fundo claro - fotos vibrantes se destacam</li>
              <li>Sistema de busca visual mais desenvolvido</li>
              <li>Categorias com maior ênfase visual</li>
            </ul>

            <h3>Uber Eats: Minimalismo Elegante</h3>

            <ul>
              <li>Design limpo com muito espaço negativo</li>
              <li>Fotos com fundo branco/neutro funcionam muito bem</li>
              <li>Ênfase em composição minimalista</li>
              <li>Qualidade técnica é mais valorizada que quantidade</li>
            </ul>

            <h2>Os 7 Pilares da Foto Perfeita Para Delivery</h2>

            <h3>1. Enquadramento e Composição</h3>

            <p>
              <strong>Regra do Primeiro Plano Dominante:</strong> O prato principal deve 
              ocupar 60-70% do quadro. Em telas pequenas de smartphone, você tem apenas 
              1-2 segundos de atenção. Não desperdice espaço com elementos secundários.
            </p>

            <p>
              <strong>Ângulo de 45 graus:</strong> Para a maioria dos pratos, o ângulo de 
              45 graus mostra tanto a vista superior quanto a lateral, revelando camadas, 
              recheios e texturas. Exceção: pizzas, açaí, e pratos planos funcionam melhor 
              vistos diretamente de cima (90 graus).
            </p>

            <h3>2. Claridade e Brilho</h3>

            <p>
              Fotos ligeiramente mais claras (exposição +0.3 a +0.7) transmitem frescor e 
              limpeza. Imagens escuras, por mais artísticas que sejam, tendem a ter performance 
              inferior em delivery porque:
            </p>

            <ul>
              <li>Dificultam visualização em ambientes claros</li>
              <li>Podem ser associadas inconscientemente a alimentos velhos</li>
              <li>Competem mal com a interface clara dos apps</li>
              <li>Perdem detalhes importantes em telas pequenas</li>
            </ul>

            <h3>3. Contraste Inteligente</h3>

            <p>
              Contraste moderado (não excessivo) ajuda o prato a "saltar" da tela. Use fundos 
              que contrastem com o prato:
            </p>

            <ul>
              <li>Hambúrguer escuro → fundo claro</li>
              <li>Salada verde → fundo branco ou madeira clara</li>
              <li>Sushi → ardósia preta ou cinza escuro</li>
              <li>Pizza → madeira natural ou mesa de pedra</li>
            </ul>

            <h3>4. Cores Vibrantes (Mas Realistas)</h3>

            <p>
              Aumente a saturação em 10-20%, mas NUNCA ao ponto de parecer artificial. 
              Clientes experientes identificam manipulação excessiva e perdem confiança. 
              Priorize realçar:
            </p>

            <ul>
              <li><strong>Vermelhos:</strong> Tomates, molhos, carnes</li>
              <li><strong>Verdes:</strong> Alface, ervas, vegetais</li>
              <li><strong>Dourados:</strong> Frituras, pães, queijos gratinados</li>
            </ul>

            <h3>5. Nitidez nos Pontos Certos</h3>

            <p>
              O foco principal deve estar absolutamente nítido. Use desfoque leve (bokeh) 
              no fundo e elementos secundários para direcionar o olhar. Em fotos para 
              delivery, seja mais conservador com o bokeh - você ainda precisa mostrar 
              acompanhamentos claramente.
            </p>

            <h3>6. Contexto Sem Distração</h3>

            <p>
              Elementos de apoio (talheres, guardanapos, ingredientes crus) podem adicionar 
              contexto, MAS devem estar desfocados ou em segundo plano discreto. Nunca 
              compete com o prato principal por atenção visual.
            </p>

            <h3>7. Tamanho e Formato Otimizados</h3>

            <p>
              Especificações técnicas ideais para as principais plataformas:
            </p>

            <ul>
              <li><strong>Resolução:</strong> Mínimo 1080x1080px (quadrado) ou 1920x1080px (retangular)</li>
              <li><strong>Peso:</strong> Máximo 500KB (idealmente 200-300KB)</li>
              <li><strong>Formato:</strong> JPG com qualidade 85-90%</li>
              <li><strong>Espaço de cor:</strong> sRGB (não Adobe RGB)</li>
            </ul>

            <h2>Estratégias de Otimização Por Tipo de Prato</h2>

            <h3>Hambúrgueres e Sanduíches</h3>

            <p>
              Mostre SEMPRE o corte transversal para revelar camadas e recheio. Um 
              hambúrguer fechado é infinitamente menos atraente que um cortado ao meio 
              mostrando queijo derretendo, bacon crocante, e camadas de ingredientes.
            </p>

            <p>
              <strong>Técnica do "pull-apart":</strong> Separe ligeiramente as duas metades 
              do pão para criar tensão visual e destacar o recheio.
            </p>

            <h3>Pizzas</h3>

            <p>
              Foto zenital (de cima) com uma fatia parcialmente separada para mostrar espessura 
              da borda e do queijo. Foco absoluto na textura: queijo derretido com fios, 
              bordas douradas, ingredientes frescos.
            </p>

            <h3>Pratos Executivos e Marmitas</h3>

            <p>
              Desafio: mostrar variedade sem parecer bagunça. Solução: organização clara 
              com cada elemento visível. Ângulo de 45 graus para mostrar quantidade e 
              variedade. Foco no item proteico (carne, frango, peixe).
            </p>

            <h3>Sobremesas</h3>

            <p>
              Macrofotografia é sua aliada. Aproxime-se para mostrar texturas irresistíveis: 
              chocolate derretendo, cobertura brilhante, frutas frescas, camadas visíveis. 
              Sobremesas vendem pela indulgência visual.
            </p>

            <h3>Bebidas e Açaí</h3>

            <p>
              Condensação no copo = frescor visual. Canudo colorido e decoração no topo. 
              Para açaí e smoothie bowls: vista zenital mostrando todos os toppings 
              organizados simetricamente.
            </p>

            <h2>O Erro Fatal: Fotos Genéricas</h2>

            <p>
              Muitos restaurantes cometem o erro de usar fotos de banco de imagens ou 
              fotos genéricas que não representam exatamente o que servem. Isso causa:
            </p>

            <ul>
              <li><strong>Expectativas não atendidas:</strong> Cliente pede baseado na foto, 
              recebe algo diferente, e avalia negativamente</li>
              
              <li><strong>Perda de confiança:</strong> Fotos enganosas destroem credibilidade</li>
              
              <li><strong>Aumento de reclamações:</strong> 70% das avaliações negativas em 
              delivery mencionam diferença entre foto e produto real</li>
              
              <li><strong>Menor fidelização:</strong> Cliente se sente enganado e não volta</li>
            </ul>

            <h2>Testando e Iterando: O Método Científico</h2>

            <p>
              Grandes redes de delivery fazem A/B testing constante de fotos. Você deveria fazer o mesmo:
            </p>

            <h3>Experimento Simples</h3>

            <ol>
              <li>Escolha seu prato mais vendido</li>
              <li>Crie 3 versões de foto (ângulos ou estilos diferentes)</li>
              <li>Alterne a cada 2 semanas</li>
              <li>Compare vendas, visualizações e taxa de conversão</li>
              <li>Mantenha a vencedora, teste nova variante contra ela</li>
            </ol>

            <h3>Métricas Para Acompanhar</h3>

            <ul>
              <li><strong>Taxa de conversão:</strong> % de visualizações que viram pedidos</li>
              <li><strong>Valor médio do pedido:</strong> Fotos melhores aumentam ticket médio</li>
              <li><strong>Taxa de abandono:</strong> Quantos veem o prato mas não compram</li>
              <li><strong>Avaliações:</strong> Comentários mencionando apresentação</li>
            </ul>

            <h2>Checklist: Sua Foto Está Pronta Para Delivery?</h2>

            <p>Antes de publicar, verifique:</p>

            <ul>
              <li>☐ Resolução adequada (mínimo 1080x1080px)?</li>
              <li>☐ Peso otimizado (máximo 500KB)?</li>
              <li>☐ Enquadramento quadrado para iFood ou adequado para plataforma?</li>
              <li>☐ Prato ocupa 60-70% do quadro?</li>
              <li>☐ Cores vibrantes mas realistas?</li>
              <li>☐ Boa iluminação sem sombras pesadas?</li>
              <li>☐ Foco nítido no elemento principal?</li>
              <li>☐ Representação fiel do prato real?</li>
              <li>☐ Testada em tela de smartphone?</li>
              <li>☐ Funciona bem em miniatura?</li>
            </ul>

            <h2>Conclusão: Investimento que se Paga</h2>

            <p>
              No delivery, você não tem garçom para recomendar, não tem cheiro da cozinha 
              para atrair, não tem ambiente acolhedor. Você tem apenas suas fotos. E elas 
              precisam vender por você.
            </p>

            <p>
              Restaurantes que investem em fotografia de qualidade otimizada para delivery 
              veem aumento médio de 40-60% nas vendas dos itens fotografados. Com milhões 
              de pedidos acontecendo diariamente, uma foto 10% melhor pode significar 
              dezenas de pedidos adicionais por mês.
            </p>

            <p>
              Não deixe que fotos amadoras custem sua competitividade. O delivery veio 
              para ficar - é hora de profissionalizar sua presença digital.
            </p>
          </div>

          {/* CTA Section */}
          <div className="mt-16 p-8 bg-gradient-to-r from-primary to-secondary rounded-2xl text-primary-foreground">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-4">
                Otimize Suas Fotos Para Delivery em Minutos
              </h3>
              <p className="text-xl mb-6 opacity-90">
                Nossa IA foi treinada especificamente para fotos de delivery, aplicando 
                automaticamente todas as otimizações que aumentam conversão.
              </p>
              <Link to="/">
                <Button size="lg" variant="secondary" className="text-lg">
                  Começar Agora
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default MenuDigitalDelivery;