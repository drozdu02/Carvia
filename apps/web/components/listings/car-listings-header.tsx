"use client";

import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Grid3X3, List, SlidersHorizontal } from "lucide-react";
import { Button } from "@carvia/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@carvia/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@carvia/ui/sheet";
import { ListingsFilters } from "@/components/listings/car-listings-filters";

interface ListingsHeaderProps {
  totalResults: number;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

const sorts = [
  { value: "newest", label: "Najnowsze" },
  { value: "price-asc", label: "Cena: rosnąco" },
  { value: "price-desc", label: "Cena: malejąco" },
  { value: "mileage-asc", label: "Przebieg: rosnąco" },
  { value: "year-desc", label: "Rok: najnowsze" },
];

export const ListingsHeader = ({
  totalResults,
  viewMode,
  onViewModeChange,
}: ListingsHeaderProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") ?? "newest";

  const sortItems = useMemo(() => sorts, []);

  const handleSortChange = (value: string | null) => {
    if (!value) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold">Samochody</h1>
        <p className="text-muted-foreground">
          {totalResults.toLocaleString("pl-PL")} ogłoszeń
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="outline" size="sm" className="lg:hidden">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filtry
              </Button>
            }
          />
          <SheetContent
            side="left"
            className="flex w-[min(100vw-2rem,18rem)] flex-col p-4"
          >
            <SheetHeader className="mb-4 shrink-0">
              <SheetTitle>Filtry</SheetTitle>
            </SheetHeader>
            <div className="min-h-0 flex-1">
              <Suspense
                fallback={
                  <div className="space-y-3 animate-pulse">
                    <div className="h-6 rounded bg-muted" />
                    <div className="h-9 rounded bg-muted" />
                    <div className="h-full rounded bg-muted" />
                  </div>
                }
              >
                <ListingsFilters />
              </Suspense>
            </div>
          </SheetContent>
        </Sheet>
        <Select
          value={currentSort}
          onValueChange={handleSortChange}
          items={sortItems}
        >
          <SelectTrigger className="w-45">
            <SelectValue placeholder="Sortuj" />
          </SelectTrigger>
          <SelectContent>
            {sortItems.map((sort) => (
              <SelectItem key={sort.value} value={sort.value}>
                {sort.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="hidden items-center gap-1 rounded-lg border p-1 sm:flex">
          <Button
            variant={viewMode === "list" ? "secondary" : "ghost"}
            size="icon"
            className="h-8 w-8"
            onClick={() => onViewModeChange("list")}
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "grid" ? "secondary" : "ghost"}
            size="icon"
            className="h-8 w-8"
            onClick={() => onViewModeChange("grid")}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
