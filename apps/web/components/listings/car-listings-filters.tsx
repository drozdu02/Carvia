"use client";

import {useState} from "react";
import {ChevronDown, Search, X} from "lucide-react";
import {Button} from "@carvia/ui/button";
import {Input} from "@carvia/ui/input";
import {Label} from "@carvia/ui/label";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@carvia/ui/select";
import {Collapsible, CollapsibleContent, CollapsibleTrigger,} from "@carvia/ui/collapsible";
import {Checkbox} from "@carvia/ui/checkbox";
import {Separator} from "@carvia/ui/separator";
import {Badge} from "@carvia/ui/badge";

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

const bodyTypes = [
  { id: "sedan", label: "Sedan" },
  { id: "suv", label: "SUV" },
  { id: "hatchback", label: "Hatchback" },
  { id: "kombi", label: "Kombi" },
  { id: "coupe", label: "Coupe" },
  { id: "cabrio", label: "Kabriolet" },
];

const fuelTypes = [
  { id: "petrol", label: "Benzyna" },
  { id: "diesel", label: "Diesel" },
  { id: "hybrid", label: "Hybryda" },
  { id: "electric", label: "Elektryczny" },
  { id: "lpg", label: "LPG" },
];

export const ListingsFilters = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [openSections, setOpenSections] = useState({
    make: true,
    price: true,
    year: true,
    body: false,
    fuel: false,
  });

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter],
    );
  };

  const clearAllFilters = () => {
    setActiveFilters([]);
  };

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Szukaj..." className="pl-9" />
      </div>

      {activeFilters.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Aktywne filtry</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="h-auto px-2 py-1 text-xs"
            >
              Wyczyść wszystkie
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeFilters.map((filter) => (
              <Badge key={filter} variant="secondary" className="gap-1">
                {filter}
                <X
                  className="h-3 w-3 cursor-pointer"
                  onClick={() => toggleFilter(filter)}
                />
              </Badge>
            ))}
          </div>
        </div>
      )}

      <Separator />

      <Collapsible
        open={openSections.make}
        onOpenChange={(open) =>
          setOpenSections({ ...openSections, make: open })
        }
      >
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium">
          Marka
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.make ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-2">
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Wybierz markę" />
            </SelectTrigger>
            <SelectContent>
              {carMakes.map((make) => (
                <SelectItem key={make} value={make.toLowerCase()}>
                  {make}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Wybierz model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Wszystkie modele</SelectItem>
            </SelectContent>
          </Select>
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      <Collapsible
        open={openSections.price}
        onOpenChange={(open) =>
          setOpenSections({ ...openSections, price: open })
        }
      >
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium">
          Cena
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.price ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-2">
          <div className="flex gap-2">
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">Od</Label>
              <Input type="number" placeholder="Min" />
            </div>
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">Do</Label>
              <Input type="number" placeholder="Max" />
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      <Collapsible
        open={openSections.year}
        onOpenChange={(open) =>
          setOpenSections({ ...openSections, year: open })
        }
      >
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium">
          Rok produkcji
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.year ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-2">
          <div className="flex gap-2">
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">Od</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Min" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 30 }, (_, i) => 2025 - i).map(
                    (year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground">Do</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Max" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 30 }, (_, i) => 2025 - i).map(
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
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      <Collapsible
        open={openSections.body}
        onOpenChange={(open) =>
          setOpenSections({ ...openSections, body: open })
        }
      >
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium">
          Typ nadwozia
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.body ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 pt-2">
          {bodyTypes.map((type) => (
            <div key={type.id} className="flex items-center space-x-2">
              <Checkbox
                id={type.id}
                checked={activeFilters.includes(type.label)}
                onCheckedChange={() => toggleFilter(type.label)}
              />
              <Label
                htmlFor={type.id}
                className="text-sm font-normal cursor-pointer"
              >
                {type.label}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      <Collapsible
        open={openSections.fuel}
        onOpenChange={(open) =>
          setOpenSections({ ...openSections, fuel: open })
        }
      >
        <CollapsibleTrigger className="flex w-full items-center justify-between py-2 font-medium">
          Rodzaj paliwa
          <ChevronDown
            className={`h-4 w-4 transition-transform ${openSections.fuel ? "rotate-180" : ""}`}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2 pt-2">
          {fuelTypes.map((type) => (
            <div key={type.id} className="flex items-center space-x-2">
              <Checkbox
                id={type.id}
                checked={activeFilters.includes(type.label)}
                onCheckedChange={() => toggleFilter(type.label)}
              />
              <Label
                htmlFor={type.id}
                className="text-sm font-normal cursor-pointer"
              >
                {type.label}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Separator />

      <Button className="w-full">Szukaj</Button>
    </div>
  );
};
