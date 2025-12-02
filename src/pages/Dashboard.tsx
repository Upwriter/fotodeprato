import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { PhotoUpload } from "@/components/dashboard/PhotoUpload";
import { PhotoGallery } from "@/components/dashboard/PhotoGallery";
import { ReferralCard } from "@/components/dashboard/ReferralCard";
import { MonthlyResetInfo } from "@/components/dashboard/MonthlyResetInfo";
import { ComboCreator } from "@/components/dashboard/ComboCreator";
import { ComboGallery } from "@/components/dashboard/ComboGallery";
import { useProfile } from "@/hooks/useProfile";
import { usePhotos } from "@/hooks/usePhotos";
import { useCombos } from "@/hooks/useCombos";
import { usePhotoNotifications } from "@/hooks/usePhotoNotifications";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle } from "lucide-react";

const PLAN_LIMITS: Record<string, number> = {
  free: 2,
  starter: 10,
  pro: 20,
  unlimited: 999,
};

const Dashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { photos, isLoading: photosLoading, uploadPhoto, uploadPhotoAsync, isUploading, deletePhoto, isDeleting, retryPhoto, isRetrying } = usePhotos();
  const { combos, createCombo, isCreating, deleteCombo, isDeleting: isDeletingCombo, retryCombo, isRetrying: isRetryingCombo } = useCombos();
  usePhotoNotifications();

  useEffect(() => {
    if (searchParams.get("checkout") === "success") {
      toast.success("Assinatura ativada com sucesso!", {
        description: "Seu plano foi atualizado. Pode começar a usar agora!"
      });
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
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

  const limit = PLAN_LIMITS[profile.plan] || 0;
  const maxReferrals = 3;
  const bonusPhotos = Math.min(profile.referrals_made, maxReferrals);
  const totalLimit = profile.plan === "unlimited" ? 999 : limit + bonusPhotos;
  const remainingPhotos = totalLimit - profile.photos_used_this_month;

  // Wrapper function to adapt uploadPhoto for ComboCreator
  const handleUploadForCombo = async (file: File, dishName: string) => {
    return await uploadPhotoAsync({ file, dishName });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">
          {/* Header - order-0 */}
          <div className="order-0">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">Meu Dashboard</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Gerencie suas fotos e acompanhe seu uso mensal
            </p>
          </div>

          {/* Profile - order-1 */}
          <div className="order-1">
            <ProfileCard
              restaurantName={profile.restaurant_name}
              cuisineType={profile.cuisine_type}
              avatarUrl={profile.avatar_url}
              userId={profile.id}
            />
          </div>

          {/* Stats - order-2 */}
          <div className="order-2">
            <StatsCards
              plan={profile.plan}
              photosUsed={profile.photos_used_this_month}
              planRenewDate={profile.plan_renew_date}
              referralsMade={profile.referrals_made}
            />
          </div>

          {/* Photo Upload & Gallery - order-3 on mobile, order-4 on desktop */}
          <div className="order-3 lg:order-4 grid gap-8 lg:grid-cols-2">
            <PhotoUpload
              onUpload={uploadPhoto}
              isUploading={isUploading}
              remainingPhotos={remainingPhotos}
              userPlan={profile.plan}
            />
            <div className="lg:col-span-2">
              <PhotoGallery
                photos={photos}
                onDelete={deletePhoto}
                isDeleting={isDeleting}
                onRetry={retryPhoto}
                isRetrying={isRetrying}
                userPlan={profile.plan}
              />
            </div>
          </div>

          {/* Combos - order-4 on mobile, order-5 on desktop */}
          {(profile.plan === "pro" || profile.plan === "unlimited") && (
            <div className="order-4 lg:order-5 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Criar Combos</h2>
                <p className="text-muted-foreground">
                  Combine suas fotos em composições profissionais para Instagram
                </p>
              </div>
              
              <ComboCreator
                photos={photos}
                onCreateCombo={createCombo}
                onUploadPhoto={handleUploadForCombo}
                isCreating={isCreating}
                userPlan={profile.plan}
                remainingCredits={profile.plan === "pro" ? remainingPhotos : undefined}
              />

              <ComboGallery
                combos={combos}
                onDelete={deleteCombo}
                isDeleting={isDeletingCombo}
                onRetry={retryCombo}
                isRetrying={isRetryingCombo}
                userPlan={profile.plan}
              />
            </div>
          )}

          {/* Referral & Reset Info - order-5 on mobile (last), order-3 on desktop (before photos) */}
          <div className="order-5 lg:order-3 grid gap-4 grid-cols-1 lg:grid-cols-2">
            {profile.plan === "free" && (
              <ReferralCard
                referralCode={profile.referral_code}
                referralsMade={profile.referrals_made}
              />
            )}
            
            {profile.plan !== "unlimited" && (
              <MonthlyResetInfo planRenewDate={profile.plan_renew_date} />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;