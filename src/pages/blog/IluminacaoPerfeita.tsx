import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const IluminacaoPerfeita = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Iluminação Perfeita: O Segredo das Fotos Profissionais"
        description="Aprenda os princípios básicos de iluminação que fazem toda a diferença em fotos de alimentos para seu cardápio."
        url="https://www.fotodeprato.com.br/blog/iluminacao-perfeita"
        type="article"
        publishedTime="2024-12-05"
        author="Ana Silva"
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
              Iluminação Perfeita: O Segredo das Fotos Profissionais
            </h1>
            
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Ana Silva</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>5 de Dezembro, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>6 min de leitura</span>
              </div>
            </div>

            <img 
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=600&fit=crop"
              alt="Exemplo de iluminação profissional em fotografia de alimentos"
              className="w-full rounded-2xl shadow-2xl mb-8"
            />
          </header>

          <div className="prose prose-lg max-w-none">
            <h2>Por Que a Iluminação é o Elemento Mais Importante</h2>
            
            <p>
              A palavra "fotografia" vem do grego e significa literalmente "escrever com luz". 
              Na fotografia gastronômica, a iluminação não é apenas importante - ela é tudo. 
              A diferença entre uma foto medíocre e uma imagem que vende está, na maioria das 
              vezes, na qualidade da iluminação.
            </p>

            <p>
              Mesmo com um smartphone básico, uma iluminação excelente pode criar fotos 
              impressionantes. Por outro lado, uma câmera profissional de R$ 30.000 com 
              iluminação ruim produzirá resultados decepcionantes. Entender e dominar a 
              iluminação é a chave para elevar suas fotos de cardápio a um nível profissional.
            </p>

            <h2>Tipos de Iluminação Para Fotografia de Alimentos</h2>

            <h3>Luz Natural: A Escolha dos Profissionais</h3>

            <p>
              A luz natural é considerada o padrão-ouro na fotografia de alimentos por 
              várias razões fundamentais:
            </p>

            <ul>
              <li><strong>Cores fiéis:</strong> Reproduz as cores dos alimentos de forma 
              precisa e natural, sem distorções</li>
              
              <li><strong>Suavidade:</strong> Quando difusa (em dias nublados ou próxima 
              a janelas), cria sombras suaves e transições graduais</li>
              
              <li><strong>Acessibilidade:</strong> Não requer equipamento caro - apenas 
              uma janela e conhecimento de como usá-la</li>
              
              <li><strong>Versatilidade:</strong> Pode ser modificada e controlada com 
              rebatedores e difusores simples</li>
            </ul>

            <h4>Como Usar Luz Natural Efetivamente</h4>

            <p>
              <strong>Melhor horário:</strong> Entre 9h-11h e 14h-16h quando a luz não 
              está muito dura. Evite meio-dia quando o sol está diretamente acima.
            </p>

            <p>
              <strong>Posicionamento ideal:</strong> Coloque seu prato próximo a uma 
              janela grande, com o alimento perpendicular à fonte de luz (iluminação 
              lateral) para criar profundidade e textura.
            </p>

            <p>
              <strong>Dias nublados são seus aliados:</strong> Nuvens funcionam como 
              um difusor natural gigante, criando a luz suave perfeita para alimentos.
            </p>

            <h3>Luz Artificial: Controle e Consistência</h3>

            <p>
              Quando a luz natural não está disponível ou você precisa de resultados 
              consistentes independente da hora do dia:
            </p>

            <h4>Flash e Luz Contínua</h4>

            <ul>
              <li><strong>Softboxes:</strong> Caixas difusoras que criam luz suave similar 
              à de uma janela em dia nublado</li>
              
              <li><strong>Ring lights:</strong> Úteis para eliminar sombras completamente, 
              mas podem criar um visual muito plano - use com cuidado</li>
              
              <li><strong>Painéis LED:</strong> Oferecem controle de temperatura de cor e 
              intensidade, ideais para trabalho profissional</li>
            </ul>

            <h2>Direção da Luz: O Que Funciona Melhor</h2>

            <h3>Iluminação Lateral (Side Lighting)</h3>

            <p>
              A mais versátil e usada por profissionais. A luz vem de 45-90 graus em 
              relação ao prato:
            </p>

            <ul>
              <li>Cria profundidade e dimensão através de sombras sutis</li>
              <li>Realça texturas como crostas crocantes e superfícies brilhantes</li>
              <li>Funciona bem para praticamente qualquer tipo de alimento</li>
              <li>Permite controle fácil com rebatedores do lado oposto</li>
            </ul>

            <h3>Iluminação Traseira (Backlighting)</h3>

            <p>
              A luz vem de trás do prato, em direção à câmera:
            </p>

            <ul>
              <li>Cria um efeito luminoso e etéreo, perfeito para bebidas e líquidos</li>
              <li>Faz vapor e fumaça ficarem visíveis e dramáticos</li>
              <li>Ilumina bordas e contornos, criando separação do fundo</li>
              <li>Requer cuidado para não criar silhuetas escuras no primeiro plano</li>
            </ul>

            <h3>Iluminação Frontal (Front Lighting)</h3>

            <p>
              A luz vem de frente para o prato, na mesma direção da câmera:
            </p>

            <ul>
              <li>Elimina a maioria das sombras</li>
              <li>Pode criar imagens planas sem profundidade se usada isoladamente</li>
              <li>Funciona melhor como luz de preenchimento combinada com outras direções</li>
              <li>Útil para documentação de pratos onde detalhes são mais importantes que drama</li>
            </ul>

            <h3>Iluminação Zenital (Top Lighting)</h3>

            <p>
              Luz vindo diretamente de cima, popular em redes sociais:
            </p>

            <ul>
              <li>Ideal para flat lays (fotos de cima para baixo)</li>
              <li>Mostra bem a organização e layout do prato</li>
              <li>Minimiza sombras dramáticas</li>
              <li>Menos efetiva para mostrar altura e camadas dos alimentos</li>
            </ul>

            <h2>Qualidade da Luz: Dura vs. Suave</h2>

            <h3>Luz Dura</h3>

            <p>
              Cria sombras definidas e de alto contraste. Características:
            </p>

            <ul>
              <li>Fontes pequenas ou distantes (sol do meio-dia, flash direto)</li>
              <li>Realça texturas e defeitos - pode ser muito cruel</li>
              <li>Cria mood dramático e contrastado</li>
              <li>Raramente ideal para fotografia de alimentos</li>
            </ul>

            <h3>Luz Suave (Difusa)</h3>

            <p>
              Cria sombras graduais e transições suaves. Características:
            </p>

            <ul>
              <li>Fontes grandes ou difundidas (janela grande, softbox, dia nublado)</li>
              <li>Suaviza imperfeições e texturas indesejadas</li>
              <li>Cria visual mais apetitoso e acolhedor</li>
              <li>Geralmente preferida para quase todos os tipos de alimentos</li>
            </ul>

            <h2>Modificadores de Luz: Ferramentas Essenciais</h2>

            <h3>Rebatedores (Reflectors)</h3>

            <p>
              Superfícies que refletem luz de volta ao prato para preencher sombras:
            </p>

            <ul>
              <li><strong>Branco:</strong> Reflexo suave e natural, versátil</li>
              <li><strong>Prateado:</strong> Reflexo mais intenso e brilhante</li>
              <li><strong>Dourado:</strong> Adiciona calor à cena, bom para pães e assados</li>
              <li><strong>DIY:</strong> Papel branco, cartolina ou isopor funcionam perfeitamente</li>
            </ul>

            <h3>Difusores</h3>

            <p>
              Materiais translúcidos colocados entre a luz e o prato para suavizá-la:
            </p>

            <ul>
              <li>Cortinas brancas ou papel vegetal sobre janelas</li>
              <li>Tecidos translúcidos entre flash e prato</li>
              <li>Criam luz mais uniforme e agradável</li>
            </ul>

            <h3>Bloqueadores e Bandeiras</h3>

            <p>
              Materiais opacos usados para criar sombras intencionais ou bloquear luz 
              de áreas específicas:
            </p>

            <ul>
              <li>Controlam onde a luz chega e onde não chega</li>
              <li>Aumentam contraste e drama de forma controlada</li>
              <li>Papelão preto ou cartolina escura servem bem</li>
            </ul>

            <h2>Temperatura de Cor: Quente vs. Frio</h2>

            <h3>Luz Quente (2700K-3500K)</h3>

            <ul>
              <li>Tons amarelados e alaranjados</li>
              <li>Transmite conforto, aconchego e familiaridade</li>
              <li>Ideal para massas, pães, comida caseira, sobremesas</li>
              <li>Perfeita para criar atmosfera acolhedora</li>
            </ul>

            <h3>Luz Neutra (4000K-5000K)</h3>

            <ul>
              <li>Mais próxima da luz do dia</li>
              <li>Reproduz cores fielmente sem adicionar tons</li>
              <li>Versátil para praticamente qualquer tipo de prato</li>
              <li>Profissional e limpa</li>
            </ul>

            <h3>Luz Fria (5500K-6500K)</h3>

            <ul>
              <li>Tons azulados</li>
              <li>Transmite frescor e modernidade</li>
              <li>Funciona para frutos do mar, saladas, pratos contemporâneos</li>
              <li>Pode fazer alguns pratos parecerem menos apetitosos se mal usada</li>
            </ul>

            <h2>Erros Comuns de Iluminação e Como Evitá-los</h2>

            <h3>1. Flash Direto da Câmera</h3>

            <p>
              Cria luz dura e plana que elimina dimensão e pode deixar alimentos com 
              aparência artificial. <strong>Solução:</strong> Sempre difunda ou rebata 
              o flash, ou melhor ainda, use luz ambiente.
            </p>

            <h3>2. Sombras Muito Escuras</h3>

            <p>
              Obscurecem detalhes importantes do prato. <strong>Solução:</strong> Use 
              rebatedores no lado oposto à luz principal para iluminar as sombras.
            </p>

            <h3>3. Iluminação Múltipla Sem Propósito</h3>

            <p>
              Várias fontes de luz em intensidades similares criam confusão visual. 
              <strong>Solução:</strong> Defina uma luz principal dominante e use as 
              outras como suporte.
            </p>

            <h3>4. Ignorar a Luz Ambiente</h3>

            <p>
              Lâmpadas amareladas do teto misturadas com luz natural criam tons estranhos. 
              <strong>Solução:</strong> Apague luzes artificiais ao usar luz natural, ou 
              use apenas luz artificial com temperatura de cor consistente.
            </p>

            <h2>Como Nossa IA Corrige Problemas de Iluminação</h2>

            <p>
              O Foto de Prato analisa automaticamente a iluminação das suas fotos e aplica 
              correções profissionais:
            </p>

            <ul>
              <li>Equilibra exposição preservando detalhes em altas-luzes e sombras</li>
              <li>Corrige temperatura de cor para tornar alimentos mais apetitosos</li>
              <li>Suaviza sombras muito duras sem perder dimensão</li>
              <li>Realça iluminação natural de forma sutil e profissional</li>
              <li>Mantém a autenticidade do prato enquanto otimiza o visual</li>
            </ul>

            <h2>Conclusão</h2>

            <p>
              Dominar a iluminação é o divisor de águas entre fotos amadoras e imagens 
              profissionais que realmente vendem. Não é necessário equipamento caro - 
              compreender os princípios e usar uma janela adequadamente já produz 
              resultados extraordinários.
            </p>

            <p>
              Se você não tem tempo ou recursos para dominar técnicas de iluminação, 
              nossa tecnologia pode transformar fotos com iluminação problemática em 
              imagens profissionais automaticamente. Mas entender os fundamentos sempre 
              ajudará você a capturar fotos melhores desde o início, facilitando o 
              processo de otimização e gerando resultados ainda mais impressionantes.
            </p>
          </div>

          {/* CTA Section */}
          <div className="mt-16 p-8 bg-gradient-to-r from-primary to-secondary rounded-2xl text-primary-foreground">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-4">
                Corrija Problemas de Iluminação Automaticamente
              </h3>
              <p className="text-xl mb-6 opacity-90">
                Nossa IA detecta e corrige automaticamente problemas de iluminação, 
                equilibrando exposição e realçando detalhes em segundos.
              </p>
              <Link to="/">
                <Button size="lg" variant="secondary" className="text-lg">
                  Testar Gratuitamente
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

export default IluminacaoPerfeita;
