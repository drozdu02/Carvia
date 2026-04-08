import { Eye, MapPin } from "lucide-react";
import { Badge } from "@carvia/ui/badge";

interface CarHeaderProps {
  title: string;
  location: string;
}

export const CarHeader = ({ title, location }: CarHeaderProps) => {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {/*<Badge variant="secondary">Używany</Badge>*/}
        <Badge variant="outline" className="gap-1">
          <Eye className="h-3 w-3" />
          245 wyświetleń
        </Badge>
      </div>

      <h1 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h1>

      <div className="flex items-center gap-2 text-muted-foreground">
        <MapPin className="h-4 w-4" />
        <span>{location}</span>
      </div>
    </div>
  );
};
