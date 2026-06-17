import { Card, CardContent, CardHeader, CardTitle } from "@carvia/ui/card";
import { Separator } from "@carvia/ui/separator";
import {
  formatBodyType,
  formatFuelType,
  formatTransmission,
} from "@/lib/car-labels";

interface CarDetailsProps {
  brand: string;
  model: string;
  year: number;
  color: string;
  doors: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  bodyType: string;
  engineSize: number;
  power: number;
  vin: string;
}

type DetailRow = {
  label: string;
  value: string | number;
};

const DetailList = ({ items }: { items: DetailRow[] }) => (
  <div className="space-y-2">
    {items.map((item) => (
      <div
        key={item.label}
        className="flex items-center justify-between gap-4 py-1"
      >
        <span className="text-muted-foreground">{item.label}</span>
        <span className="text-right font-medium">{item.value}</span>
      </div>
    ))}
  </div>
);

export const CarDetails = ({
  brand,
  model,
  year,
  color,
  doors,
  mileage,
  fuelType,
  transmission,
  bodyType,
  engineSize,
  power,
  vin,
}: CarDetailsProps) => {
  const basicInfo: DetailRow[] = [
    { label: "Marka", value: brand },
    { label: "Model pojazdu", value: model },
    { label: "Rok produkcji", value: year },
    { label: "Kolor", value: color },
    { label: "Liczba drzwi", value: doors },
  ];

  const technicalInfo: DetailRow[] = [
    { label: "Przebieg", value: `${mileage.toLocaleString("pl-PL")} km` },
    { label: "Rodzaj paliwa", value: formatFuelType(fuelType) },
    { label: "Skrzynia biegów", value: formatTransmission(transmission) },
    { label: "Typ nadwozia", value: formatBodyType(bodyType) },
    {
      label: "Pojemność silnika",
      value: `${engineSize.toLocaleString("pl-PL")} cm³`,
    },
    { label: "Moc", value: `${power} KM` },
    { label: "VIN", value: vin },
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Szczegóły</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="mb-3 text-sm font-medium text-muted-foreground">
            Podstawowe informacje
          </h4>
          <DetailList items={basicInfo} />
        </div>

        <Separator />

        <div>
          <h4 className="mb-3 text-sm font-medium text-muted-foreground">
            Specyfikacja techniczna
          </h4>
          <DetailList items={technicalInfo} />
        </div>
      </CardContent>
    </Card>
  );
};
