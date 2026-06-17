"use client";

import { ReactNode, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@carvia/ui/button";
import { Input } from "@carvia/ui/input";
import { Label } from "@carvia/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@carvia/ui/select";
import { cn } from "@/lib/utils";
import {
  BODY_TYPE_LABELS,
  BODY_TYPE_MAP,
  buildListingSearchParams,
  FUEL_TYPE_LABELS,
  FUEL_TYPE_MAP,
  parseListingFilters,
  searchParamsToRecord,
} from "@/lib/listing-filters";

const carMakes = [
  "Audi",
  "BMW",
  "Ford",
  "Honda",
  "Hyundai",
  "Kia",
  "Mazda",
  "Mercedes-Benz",
  "Opel",
  "Peugeot",
  "Renault",
  "Skoda",
  "Toyota",
  "Volkswagen",
  "Volvo",
];

const bodyTypes = Object.entries(BODY_TYPE_LABELS).map(([id, label]) => ({
  id,
  label,
}));

const fuelTypes = Object.entries(FUEL_TYPE_LABELS).map(([id, label]) => ({
  id,
  label,
}));

const reverseFuelMap = Object.fromEntries(
  Object.entries(FUEL_TYPE_MAP).map(([ui, api]) => [api, ui]),
);

const reverseBodyMap = Object.fromEntries(
  Object.entries(BODY_TYPE_MAP).map(([ui, api]) => [api, ui]),
);

const FilterSection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div className="space-y-2">
    <h3 className="text-sm font-medium">{title}</h3>
    {children}
  </div>
);

const FilterChip = ({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      "rounded-md border px-2.5 py-1 text-xs transition-colors",
      selected
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
    )}
  >
    {label}
  </button>
);

export const ListingsFilters = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentFilters = useMemo(
    () => parseListingFilters(searchParamsToRecord(searchParams)),
    [searchParams],
  );

  const [search, setSearch] = useState(currentFilters.search ?? "");
  const [brand, setBrand] = useState<string | null>(
    currentFilters.brand ?? null,
  );
  const [minPrice, setMinPrice] = useState(
    currentFilters.minPrice?.toString() ?? "",
  );
  const [maxPrice, setMaxPrice] = useState(
    currentFilters.maxPrice?.toString() ?? "",
  );
  const [minYear, setMinYear] = useState<string | null>(
    currentFilters.minYear?.toString() ?? null,
  );
  const [maxYear, setMaxYear] = useState<string | null>(
    currentFilters.maxYear?.toString() ?? null,
  );
  const [selectedFuelTypes, setSelectedFuelTypes] = useState<string[]>(
    currentFilters.fuelType?.map((value) => reverseFuelMap[value] ?? value) ??
      [],
  );
  const [selectedBodyTypes, setSelectedBodyTypes] = useState<string[]>(
    currentFilters.bodyType?.map((value) => reverseBodyMap[value] ?? value) ??
      [],
  );

  const activeFilterLabels = useMemo(() => {
    const labels: string[] = [];
    if (currentFilters.search) {
      labels.push(`Szukaj: ${currentFilters.search}`);
    }
    if (currentFilters.brand) {
      labels.push(`Marka: ${currentFilters.brand}`);
    }
    if (currentFilters.minPrice !== undefined) {
      labels.push(`Od ${currentFilters.minPrice} PLN`);
    }
    if (currentFilters.maxPrice !== undefined) {
      labels.push(`Do ${currentFilters.maxPrice} PLN`);
    }
    if (currentFilters.minYear !== undefined) {
      labels.push(`Rok od ${currentFilters.minYear}`);
    }
    if (currentFilters.maxYear !== undefined) {
      labels.push(`Rok do ${currentFilters.maxYear}`);
    }
    currentFilters.fuelType?.forEach((value) => {
      const uiValue = reverseFuelMap[value] ?? value;
      labels.push(FUEL_TYPE_LABELS[uiValue] ?? value);
    });
    currentFilters.bodyType?.forEach((value) => {
      const uiValue = reverseBodyMap[value] ?? value;
      labels.push(BODY_TYPE_LABELS[uiValue] ?? value);
    });
    return labels;
  }, [currentFilters]);

  const toggleFuelType = (id: string) => {
    setSelectedFuelTypes((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id],
    );
  };

  const toggleBodyType = (id: string) => {
    setSelectedBodyTypes((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id],
    );
  };

  const applyFilters = () => {
    const sort = searchParams.get("sort") ?? undefined;
    const params = buildListingSearchParams({
      search: search.trim() || undefined,
      brand: brand ?? undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      minYear: minYear ? Number(minYear) : undefined,
      maxYear: maxYear ? Number(maxYear) : undefined,
      fuelType: selectedFuelTypes.map((value) => FUEL_TYPE_MAP[value] ?? value),
      bodyType: selectedBodyTypes.map((value) => BODY_TYPE_MAP[value] ?? value),
      sort,
    });

    const query = params.toString();
    router.push(query ? `/?${query}` : "/");
  };

  const clearAllFilters = () => {
    setSearch("");
    setBrand(null);
    setMinPrice("");
    setMaxPrice("");
    setMinYear(null);
    setMaxYear(null);
    setSelectedFuelTypes([]);
    setSelectedBodyTypes([]);
    router.push("/");
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Filtry</h2>
          {activeFilterLabels.length > 0 && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Wyczyść
            </button>
          )}
        </div>

        <Input
          placeholder="Szukaj po tytule..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              applyFilters();
            }
          }}
        />

        {activeFilterLabels.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {activeFilterLabels.map((filter) => (
              <span
                key={filter}
                className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {filter}
              </span>
            ))}
          </div>
        )}

        <div className="space-y-4">
          <FilterSection title="Marka">
            <Select value={brand} onValueChange={setBrand}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Wszystkie marki" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={null}>Wszystkie marki</SelectItem>
                {carMakes.map((make) => (
                  <SelectItem key={make} value={make}>
                    {make}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FilterSection>

          <FilterSection title="Cena (PLN)">
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Od</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Do</Label>
                <Input
                  type="number"
                  placeholder="500 000"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                />
              </div>
            </div>
          </FilterSection>

          <FilterSection title="Rok produkcji">
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Od</Label>
                <Select value={minYear} onValueChange={setMinYear}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Od" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={null}>—</SelectItem>
                    {Array.from({ length: 30 }, (_, index) => 2025 - index).map(
                      (year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Do</Label>
                <Select value={maxYear} onValueChange={setMaxYear}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Do" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={null}>—</SelectItem>
                    {Array.from({ length: 30 }, (_, index) => 2025 - index).map(
                      (year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </FilterSection>

          <FilterSection title="Typ nadwozia">
            <div className="flex flex-wrap gap-1.5">
              {bodyTypes.map((type) => (
                <FilterChip
                  key={type.id}
                  label={type.label}
                  selected={selectedBodyTypes.includes(type.id)}
                  onClick={() => toggleBodyType(type.id)}
                />
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Rodzaj paliwa">
            <div className="flex flex-wrap gap-1.5">
              {fuelTypes.map((type) => (
                <FilterChip
                  key={type.id}
                  label={type.label}
                  selected={selectedFuelTypes.includes(type.id)}
                  onClick={() => toggleFuelType(type.id)}
                />
              ))}
            </div>
          </FilterSection>
        </div>
      </div>

      <div className="mt-4 shrink-0 space-y-2 border-t pt-4">
        <Button className="w-full" onClick={applyFilters}>
          Zastosuj filtry
        </Button>
      </div>
    </div>
  );
};
