import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@carvia/ui/card";
import { Badge } from "@carvia/ui/badge";
import { Separator } from "@carvia/ui/separator";

const technicalInfo = [
  { label: "Silnik", value: "3.0 CDI V6" },
  { label: "Moc", value: "231 KM (170 kW)" },
  { label: "Moment obrotowy", value: "540 Nm" },
  { label: "Skrzynia biegów", value: "Automatyczna 7-biegowa" },
  { label: "Napęd", value: "4MATIC (4x4)" },
  { label: "Pojemność", value: "2 987 cm³" },
  { label: "Norma emisji", value: "Euro 5" },
];

interface CarDetailsProps {
  brand: string;
  year: number;
  doors: number;
}

export const CarDetails = ({ brand, year, doors }: CarDetailsProps) => {
  const basicInfo = [
    { label: "Brand", value: brand },
    { label: "Model pojazdu", value: "ML" },
    { label: "Generacja", value: "W164 (2005-2011)" },
    { label: "Rok produkcji", value: year },
    { label: "Kolor", value: "Czarny" },
    { label: "Liczba drzwi", value: doors },
    { label: "Liczba miejsc", value: "5" },
  ];
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Details</CardTitle>
          <Badge
            variant="secondary"
            className="gap-1 bg-green-100 text-green-700"
          >
            <CheckCircle2 className="h-3 w-3" />
            Zweryfikowane dane
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="mb-3 text-sm font-medium text-muted-foreground">
            Primary information
          </h4>
          <div className="space-y-2">
            {basicInfo.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-1"
              >
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h4 className="mb-3 text-sm font-medium text-muted-foreground">
            Specyfikacja techniczna
          </h4>
          <div className="space-y-2">
            {technicalInfo.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-1"
              >
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
