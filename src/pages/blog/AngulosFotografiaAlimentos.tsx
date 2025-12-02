import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";

const AngulosFotografiaAlimentos = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Guia Definitivo de Ângulos para Fotografia de Alimentos"
        description="Descubra qual ângulo usar para cada tipo de prato e como isso impacta a percepção do cliente nas fotos de cardápio."
        url="https://www.fotodeprato.com.br/blog/angulos-fotografia-alimentos"
        type="article"
        publishedTime="2024-11-28"
        author="Ana Silva"
      />
      <Header />
      
      <article className="container mx-auto px-4 pt-32 pb-20 max-w-4xl">
        <Link to="/blog" className="inline-flex items-center text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para o Blog
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Guia Definitivo de Ângulos para Fotografia de Alimentos
        </h1>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-8">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>Marina Costa</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>26 de Novembro, 2024</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>7 min de leitura</span>
          </div>
        </div>

        <img 
          src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&h=600&fit=crop" 
          alt="Diferentes ângulos de fotografia de alimentos"
          className="w-full h-[400px] object-cover rounded-lg mb-8"
        />

        <div className="prose prose-lg max-w-none">
          <h2>Por Que o Ângulo Importa Tanto?</h2>
          <p>
            O ângulo de fotografia pode fazer ou quebrar uma imagem de alimentos. Um hambúrguer fotografado de cima perde completamente suas camadas e altura. Uma pizza vista lateralmente não mostra sua composição. Escolher o ângulo correto é fundamental para destacar os pontos fortes de cada prato.
          </p>

          <h2>Os Quatro Ângulos Essenciais</h2>

          <h3>1. Ângulo de 0° - Vista Lateral (Eye Level)</h3>
          <p>
            O ângulo lateral, ao nível dos olhos, é perfeito para qualquer prato com altura ou camadas que precisam ser destacadas. Este é o ângulo obrigatório para:
          </p>
          <ul>
            <li><strong>Hambúrgueres e sanduíches:</strong> Revela todas as camadas, o recheio generoso e a altura impressionante</li>
            <li><strong>Bolos em camadas:</strong> Mostra o trabalho de confeitaria e os diferentes sabores</li>
            <li><strong>Milk-shakes e bebidas altas:</strong> Evidencia coberturas, toppings e a altura do copo</li>
            <li><strong>Parfaits e sobremesas em camadas:</strong> Cada camada se torna visível e apetitosa</li>
            <li><strong>Empilhamentos:</strong> Panquecas, cookies, qualquer prato que jogue com verticalidade</li>
          </ul>

          <h4>Dicas para Ângulo Lateral</h4>
          <p>
            Posicione a câmera exatamente na mesma altura do ponto focal do prato. Use um fundo desfocado (baixa profundidade de campo) para fazer o prato saltar da imagem. Certifique-se de que a iluminação lateral ou frontal revela texturas.
          </p>

          <h3>2. Ângulo de 45° - Vista Três Quartos</h3>
          <p>
            Este é o ângulo mais natural e versátil - é como vemos a comida quando nos sentamos à mesa. Funciona para aproximadamente 80% dos pratos e é especialmente eficaz para:
          </p>
          <ul>
            <li><strong>Pratos em tigelas:</strong> Sopas, saladas, bowls - mostra profundidade e conteúdo</li>
            <li><strong>Pratos com componentes variados:</strong> Permite ver diferentes elementos sem perder nenhum</li>
            <li><strong>Pratos principais tradicionais:</strong> Steaks, peixes, massas - o ângulo mais familiar</li>
            <li><strong>Café da manhã e brunch:</strong> Ovos, torradas, frutas ficam naturais e convidativos</li>
          </ul>

          <h4>Otimizando o Ângulo de 45°</h4>
          <p>
            Este ângulo permite incluir elementos de contexto (talheres, guardanapos, bebidas) sem roubar o foco do prato principal. Use profundidade de campo média (f/4-f/5.6) para manter o prato nítido enquanto o fundo desfoca suavemente.
          </p>

          <h3>3. Ângulo de 90° - Vista Aérea (Flat Lay)</h3>
          <p>
            A vista de cima, diretamente perpendicular ao prato, é ideal para mostrar composições, padrões e o arranjo completo. Use flat lay para:
          </p>
          <ul>
            <li><strong>Pizzas:</strong> A vista que mostra toda a distribuição dos ingredientes</li>
            <li><strong>Pratos redondos com design:</strong> Risottos, pratos decorados, composições artísticas</li>
            <li><strong>Spreads e mesas compartilhadas:</strong> Brunchs, tapas, mezze - mostra a abundância</li>
            <li><strong>Ingredientes e processo:</strong> Flat lay de ingredientes antes de cozinhar</li>
            <li><strong>Bebidas vistas de cima:</strong> Cafés com latte art, coquetéis decorados</li>
          </ul>

          <h4>Mestria no Flat Lay</h4>
          <p>
            A simetria é sua aliada no flat lay. Use elementos em números ímpares ao redor do prato principal. Certifique-se de que a câmera está perfeitamente paralela à superfície - qualquer inclinação arruina o efeito. Iluminação deve ser uniforme e difusa.
          </p>

          <h3>4. Ângulos Experimentais (15°-30° e acima de 90°)</h3>
          <p>
            Ângulos pouco convencionais criam drama e interesse visual, mas exigem cuidado. Use-os para:
          </p>
          <ul>
            <li><strong>Ângulo muito baixo (15°-30°):</strong> Cria drama e monumentaliza o prato, perfeito para comunicar indulgência</li>
            <li><strong>Ângulo ligeiramente acima de 90°:</strong> Mostra o prato e um pouco do ambiente ao redor, criando contexto</li>
          </ul>

          <h2>Matching Ângulo com Tipo de Prato: Guia Rápido</h2>

          <h3>Entradas e Aperitivos</h3>
          <p>
            <strong>45° é rei:</strong> A maioria das entradas funciona melhor neste ângulo natural. Exceção: aperitivos empilhados (45° ou 0°) e tábuas de frios (90°).
          </p>

          <h3>Pratos Principais</h3>
          <p>
            <strong>Varia por altura:</strong> Pratos baixos e largos (steaks, peixes) = 45°. Pratos com elementos verticais = 0°. Pratos redondos com design = 90°.
          </p>

          <h3>Sobremesas</h3>
          <p>
            <strong>Exiba a arte:</strong> Tortas e bolos de camada = 0°. Sobremesas em taças = 45°. Cookies e docinhos = 90°. Sobremesas altas (sundaes) = 0° ou 45°.
          </p>

          <h3>Bebidas</h3>
          <p>
            <strong>Altura é tudo:</strong> Bebidas altas = 0° para mostrar toda a altura. Cafés com latte art = 90°. Coquetéis decorados = 45° ou 90° dependendo da decoração.
          </p>

          <h2>Combinando Múltiplos Ângulos</h2>
          <p>
            Para cardápios digitais e marketing robusto, fotografe cada prato em 2-3 ângulos diferentes. Isso oferece versatilidade para diferentes usos: o ângulo principal para o cardápio, um close-up para redes sociais, um flat lay para contexto.
          </p>

          <h2>Erros Comuns de Ângulo</h2>

          <h3>1. Ângulo 90° em Pratos com Altura</h3>
          <p>
            Fotografar um hambúrguer de cima elimina completamente seu apelo visual. Você perde as camadas, o recheio generoso, o queijo derretido - tudo que faz o prato desejável.
          </p>

          <h3>2. Ângulo 0° em Pratos Baixos</h3>
          <p>
            Um bife visto lateralmente não mostra seu tamanho, o ponto da carne ou os acompanhamentos. Você vê apenas a borda - nada apetitoso.
          </p>

          <h3>3. Ângulo 45° Mal Executado</h3>
          <p>
            Muito perto de 90° e o prato parece chapado. Muito perto de 0° e você perde contexto. O verdadeiro 45° é mais difícil de acertar do que parece - pratique!
          </p>

          <h2>Ajustando o Ângulo para Diferentes Plataformas</h2>

          <h3>Instagram Feed (Quadrado)</h3>
          <p>
            Flat lays (90°) e ângulos de 45° funcionam melhor no formato quadrado. Eles preenchem bem o frame sem deixar espaços vazios.
          </p>

          <h3>Instagram Stories e Reels (Vertical)</h3>
          <p>
            Ângulos de 0° e 45° funcionam perfeitamente no formato vertical. Use a altura do frame para mostrar pratos altos ou criar composições com múltiplos elementos.
          </p>

          <h3>Cardápios Digitais</h3>
          <p>
            45° é o mais eficaz para cardápios. Ele mostra o prato claramente sem truques visuais que possam criar expectativas irreais nos clientes.
          </p>

          <h2>Técnicas Avançadas de Ângulo</h2>

          <h3>Movimento e Ângulo Dinâmico</h3>
          <p>
            Combine ângulos interessantes com movimento: um garfo entrando no prato a 45°, um molho sendo despejado a 0°, ingredientes sendo polvilhados a 90°. O ângulo escolhido deve complementar e destacar a ação.
          </p>

          <h3>Série de Ângulos Progressivos</h3>
          <p>
            Crie uma história contando a refeição através de ângulos: comece com flat lay da mesa completa (contexto), vá para 45° do prato principal (foco), termine com 0° de um detalhe irresistível (close-up de textura ou recheio).
          </p>

          <h2>Conclusão: O Ângulo Conta a História</h2>
          <p>
            Cada ângulo comunica algo diferente. 90° diz "abundância e variedade". 45° diz "venha, sente-se e coma". 0° diz "olhe essa altura, essas camadas, essa indulgência". Escolha o ângulo que melhor conta a história que seu prato precisa contar.
          </p>

          {/* CTA Section */}
          <div className="mt-12 p-8 bg-primary/5 rounded-lg border-2 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Otimize Automaticamente Qualquer Ângulo</h3>
            <p className="text-lg mb-6">
              Nossa IA identifica o melhor ângulo para cada tipo de prato e otimiza iluminação, cores e composição em segundos. Experimente agora!
            </p>
            <Link to="/">
              <Button size="lg" className="w-full md:w-auto">
                Comece Gratuitamente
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

export default AngulosFotografiaAlimentos;