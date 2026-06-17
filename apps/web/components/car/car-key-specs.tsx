import { Activity, Car, Fuel, Gauge, Settings, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@carvia/ui/card";
import {
  formatBodyType,
  formatFuelType,
  formatTransmission,
} from "@/lib/car-labels";

interface CarKeySpecsProps {
  mileage: number;
  fuelType: string;
  transmission: string;
  bodyType: string;
  engineSize: number;
  power: number;
}

export const CarKeySpecs = ({
  mileage,
  fuelType,
  transmission,
  bodyType,
  engineSize,
  power,
}: CarKeySpecsProps) => {
  const specs = [
    { label: "Przebieg", value: `${mileage.toLocaleString("pl-PL")} km`, icon: Gauge },
    { label: "Rodzaj paliwa", value: formatFuelType(fuelType), icon: Fuel },
    { label: "Skrzynia biegów", value: formatTransmission(transmission), icon: Settings },
    { label: "Typ nadwozia", value: formatBodyType(bodyType), icon: Car },
    { label: "Pojemność silnika", value: `${engineSize.toLocaleString("pl-PL")} cm³`, icon: Activity },
    { label: "Moc", value: `${power} KM`, icon: Zap },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Najważniejsze</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {specs.map((spec) => (
            <div key={spec.label} className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <spec.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{spec.label}</p>
                <p className="font-semibold">{spec.value}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
