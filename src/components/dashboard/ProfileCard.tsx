import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

interface ProfileCardProps {
  restaurantName: string;
  cuisineType: string;
  avatarUrl?: string | null;
}

export const ProfileCard = ({ restaurantName, cuisineType, avatarUrl }: ProfileCardProps) => {
  const initials = restaurantName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="shadow-card">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={avatarUrl || undefined} alt={restaurantName} />
            <AvatarFallback className="bg-primary text-primary-foreground text-xl">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{restaurantName}</h2>
            <p className="text-muted-foreground flex items-center gap-2">
              <User className="h-4 w-4" />
              {cuisineType}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};