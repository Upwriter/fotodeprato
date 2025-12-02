import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useProfile } from "@/hooks/useProfile";
import { useProfileUpdate } from "@/hooks/useProfileUpdate";
import { useSubscriptionHistory } from "@/hooks/useSubscriptionHistory";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Upload, Loader2, User, Calendar, CreditCard, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

const Profile = () => {
  const { user } = useAuth();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { subscriptionHistory, isLoading: subLoading } = useSubscriptionHistory();
  const { updateProfile, isUpdating, uploadAvatar, isUploadingAvatar } = useProfileUpdate();

  const [restaurantName, setRestaurantName] = useState("");
  const [cuisineType, setCuisineType] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const updates = {
      restaurant_name: restaurantName || profile?.restaurant_name || "",
      cuisine_type: cuisineType || profile?.cuisine_type || "",
    };
    await updateProfile(updates);
    setIsEditing(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && user) {
      await uploadAvatar(file, user.id);
    }
  };

  const handleEditToggle = () => {
    if (!isEditing) {
      setRestaurantName(profile?.restaurant_name || "");
      setCuisineType(profile?.cuisine_type || "");
    }
    setIsEditing(!isEditing);
  };

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Erro ao carregar perfil</p>
      </div>
    );
  }

  const PLAN_NAMES: Record<string, string> = {
    free: "Gratuito",
    starter: "Starter",
    pro: "Pro",
    unlimited: "Ilimitado",
  };

  const PLAN_LIMITS: Record<string, number> = {
    free: 2,
    starter: 10,
    pro: 20,
    unlimited: 999,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-6 sm:py-8 mt-20 sm:mt-24">
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">Meu Perfil</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Gerencie suas informações e acompanhe seu histórico
            </p>
          </div>

          <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-3">
            {/* Profile Info Card */}
            <Card className="lg:col-span-2 shadow-card">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Informações do Restaurante</CardTitle>
                <CardDescription className="text-sm">Atualize os dados do seu estabelecimento</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar Section */}
                <div className="flex items-center gap-4 sm:gap-6">
                  <Avatar className="h-20 w-20 sm:h-24 sm:w-24">
                    <AvatarImage src={profile.avatar_url || ""} />
                    <AvatarFallback>
                      <User className="h-10 w-10 sm:h-12 sm:w-12" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Label htmlFor="avatar-upload" className="cursor-pointer">
                      <div className="flex items-center gap-2 text-sm text-primary hover:text-primary/80">
                        <Upload className="h-4 w-4" />
                        {isUploadingAvatar ? "Enviando..." : "Alterar foto"}
                      </div>
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleAvatarUpload}
                        disabled={isUploadingAvatar}
                      />
                    </Label>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, PNG ou GIF (máx. 2MB)
                    </p>
                  </div>
                </div>

                <Separator />

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="restaurant-name">Nome do Restaurante</Label>
                    <Input
                      id="restaurant-name"
                      value={isEditing ? restaurantName : profile.restaurant_name}
                      onChange={(e) => setRestaurantName(e.target.value)}
                      disabled={!isEditing}
                      placeholder="Ex: Restaurante Sabor & Arte"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cuisine-type">Tipo de Culinária</Label>
                    <Input
                      id="cuisine-type"
                      value={isEditing ? cuisineType : profile.cuisine_type}
                      onChange={(e) => setCuisineType(e.target.value)}
                      disabled={!isEditing}
                      placeholder="Ex: Italiana, Brasileira, Japonesa"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input value={user?.email || ""} disabled />
                  </div>

                  <div className="flex gap-2 flex-col sm:flex-row">
                    {isEditing ? (
                      <>
                        <Button type="submit" disabled={isUpdating} className="min-h-[44px]">
                          {isUpdating ? "Salvando..." : "Salvar"}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsEditing(false)}
                          className="min-h-[44px]"
                        >
                          Cancelar
                        </Button>
                      </>
                    ) : (
                      <Button type="button" onClick={handleEditToggle} className="min-h-[44px]">
                        Editar Perfil
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <div className="space-y-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg">Plano Atual</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Plano:</span>
                    <Badge variant="default" className="text-sm">
                      {PLAN_NAMES[profile.plan]}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Renovação:</span>
                    <span className="text-sm">
                      {format(new Date(profile.plan_renew_date), "dd/MM/yyyy", { locale: ptBR })}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Uso Mensal
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Fotos processadas</span>
                      <span className="text-sm font-medium">
                        {profile.photos_used_this_month} / {PLAN_LIMITS[profile.plan]}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{
                          width: `${Math.min(
                            (profile.photos_used_this_month / PLAN_LIMITS[profile.plan]) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Indicações feitas</span>
                    <span className="text-sm font-medium">{profile.referrals_made}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Subscription History */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <CreditCard className="h-5 w-5" />
                Histórico de Assinaturas
              </CardTitle>
              <CardDescription className="text-sm">
                Últimas transações e mudanças de plano
              </CardDescription>
            </CardHeader>
            <CardContent>
              {subLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : subscriptionHistory && subscriptionHistory.length > 0 ? (
                <div className="space-y-4">
                  {subscriptionHistory.map((sub, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{sub.plan_name}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(sub.created), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={sub.status === "active" ? "default" : "secondary"}
                      >
                        {sub.status === "active" ? "Ativo" : sub.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CreditCard className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>Nenhum histórico de assinatura disponível</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;