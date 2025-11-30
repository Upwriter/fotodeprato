import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Blog = () => {
  const posts = [
    {
      title: "Como a Fotografia Profissional Aumenta Vendas em Restaurantes",
      excerpt: "Descubra como imagens de alta qualidade podem transformar o desempenho do seu cardápio e impulsionar suas vendas em até 50%.",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=500&fit=crop",
      category: "Dicas de Vendas",
      date: "15 de Dezembro, 2024",
      readTime: "5 min",
      author: "Ana Silva",
      slug: "fotografia-profissional-vendas"
    },
    {
      title: "O Poder das Cores na Fotografia Gastronômica",
      excerpt: "Entenda como a psicologia das cores influencia a percepção de sabor e como usar isso a seu favor.",
      image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&h=500&fit=crop",
      category: "Fotografia",
      date: "10 de Dezembro, 2024",
      readTime: "7 min",
      author: "Marina Costa",
      slug: "poder-cores-fotografia"
    },
    {
      title: "Iluminação Perfeita: O Segredo das Fotos Profissionais",
      excerpt: "Aprenda os princípios básicos de iluminação que fazem toda a diferença em fotos de alimentos.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop",
      category: "Técnicas",
      date: "5 de Dezembro, 2024",
      readTime: "6 min",
      author: "Ana Silva",
      slug: "iluminacao-perfeita"
    },
    {
      title: "IA na Fotografia: Como Funciona Nossa Tecnologia",
      excerpt: "Um mergulho profundo em como a inteligência artificial aprende a otimizar fotos de alimentos mantendo a autenticidade.",
      image: "https://images.unsplash.com/photo-1551978421-e7aa03b25a84?w=800&h=500&fit=crop",
      category: "Tecnologia",
      date: "1 de Dezembro, 2024",
      readTime: "8 min",
      author: "Carlos Mendes",
      slug: "#"
    },
    {
      title: "Tendências de Food Styling para 2025",
      excerpt: "As principais tendências que vão dominar a fotografia gastronômica no próximo ano.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=500&fit=crop",
      category: "Tendências",
      date: "25 de Novembro, 2024",
      readTime: "5 min",
      author: "Marina Costa",
      slug: "#"
    },
    {
      title: "Otimizando Seu Cardápio Digital para Delivery",
      excerpt: "Dicas específicas para fotos que convertem em plataformas de entrega como iFood e Rappi.",
      image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&h=500&fit=crop",
      category: "Delivery",
      date: "20 de Novembro, 2024",
      readTime: "6 min",
      author: "Pedro Santos",
      slug: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Blog</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Insights, dicas e tendências sobre fotografia gastronômica e marketing digital 
            para restaurantes
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="pb-20 px-4">
        <div className="container mx-auto">
          <Card className="overflow-hidden border-none shadow-2xl">
            <div className="grid md:grid-cols-2">
              <div className="aspect-[4/3] md:aspect-auto">
                <img 
                  src={posts[0].image} 
                  alt={posts[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <Badge className="w-fit mb-4">{posts[0].category}</Badge>
                <h2 className="text-3xl font-bold mb-4">{posts[0].title}</h2>
                <p className="text-muted-foreground mb-6 text-lg">{posts[0].excerpt}</p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{posts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{posts[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{posts[0].readTime} de leitura</span>
                  </div>
                </div>
                <Link to={`/blog/${posts[0].slug}`}>
                  <Button size="lg">Ler Artigo Completo</Button>
                </Link>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8">Artigos Recentes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post, index) => (
              <Card key={index} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow">
                <Link to={post.slug !== "#" ? `/blog/${post.slug}` : "#"} className="block">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <Badge className="mb-3">{post.category}</Badge>
                    <h3 className="text-xl font-bold mb-3 line-clamp-2">{post.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
