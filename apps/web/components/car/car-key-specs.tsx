import { Activity, Car, Fuel, Gauge, Settings, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@carvia/ui/card";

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
    { label: "Mileage", value: `${mileage} km`, icon: Gauge },
    { label: "Fuel type", value: fuelType, icon: Fuel },
    { label: "Transmission", value: transmission, icon: Settings },
    { label: "Body type", value: bodyType, icon: Car },
    { label: "Engine size", value: `${engineSize} cm³`, icon: Activity },
    { label: "Power", value: `${power} KM`, icon: Zap },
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
