import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import { Users, DollarSign, Image, TrendingUp } from "lucide-react";

interface AdminStats {
  users: {
    total: number;
    free: number;
    paid: number;
    by_plan: {
      [key: string]: {
        count: number;
        total_photos: number;
        avg_photos: number;
      };
    };
  };
  photos: {
    total: number;
    by_status: {
      pending: number;
      processing: number;
      completed: number;
      failed: number;
    };
    completed: number;
  };
  costs: {
    estimated_per_photo: number;
    total_estimated: number;
  };
  user_list: Array<{
    id: string;
    email: string;
    plan: string;
    photos_used: number;
    referrals_made: number;
    created_at: string;
  }>;
}

const Admin = () => {
  const { session } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!session) return;

      try {
        const { data, error } = await supabase.functions.invoke("admin-stats", {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
          },
        });

        if (error) throw error;
        setStats(data);
      } catch (error: any) {
        console.error("Error fetching admin stats:", error);
        toast.error("Erro ao carregar estatísticas");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [session]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  const getPlanBadgeColor = (plan: string) => {
    switch (plan) {
      case "free":
        return "secondary";
      case "starter":
        return "default";
      case "pro":
        return "default";
      case "unlimited":
        return "default";
      default:
        return "secondary";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Não foi possível carregar os dados</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">🔒 Painel Admin</h1>
          <p className="text-muted-foreground">Visão geral do sistema e métricas de uso</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.users.total}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.users.free} free · {stats.users.paid} pagos
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Fotos</CardTitle>
              <Image className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.photos.total}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.photos.completed} completadas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Custo por Foto</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(stats.costs.estimated_per_photo)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Estimativa Lovable AI</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Custo Total</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(stats.costs.total_estimated)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Baseado em {stats.photos.completed} fotos
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Photos by Plan */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>📈 Fotos por Plano</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(stats.users.by_plan).map(([plan, data]) => (
                <div key={plan} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Badge variant={getPlanBadgeColor(plan)} className="capitalize">
                      {plan}
                    </Badge>
                    <div>
                      <p className="font-medium">{data.count} usuários</p>
                      <p className="text-sm text-muted-foreground">
                        Média: {data.avg_photos.toFixed(1)} fotos/usuário
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{data.total_photos}</p>
                    <p className="text-xs text-muted-foreground">fotos totais</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* User List */}
        <Card>
          <CardHeader>
            <CardTitle>👥 Lista de Usuários</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Plano</TableHead>
                  <TableHead className="text-right">Fotos Usadas</TableHead>
                  <TableHead className="text-right">Indicações</TableHead>
                  <TableHead className="text-right">Cadastro</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.user_list.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={getPlanBadgeColor(user.plan)} className="capitalize">
                        {user.plan}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{user.photos_used}</TableCell>
                    <TableCell className="text-right">{user.referrals_made}</TableCell>
                    <TableCell className="text-right">{formatDate(user.created_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Admin;
