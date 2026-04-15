"use client";

import { Grid3X3, List, SlidersHorizontal } from "lucide-react";
import { Button } from "@carvia/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@carvia/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@carvia/ui/sheet";
import { ListingsFilters } from "@/components/listings/car-listings-filters";

interface ListingsHeaderProps {
  totalResults: number;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

const sorts = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: ascending" },
  { value: "price-desc", label: "Price: descending" },
  { value: "mileage-asc", label: "Mileage: ascending" },
  { value: "year-desc", label: "Year: newest" },
];

export const ListingsHeader = ({
  totalResults,
  viewMode,
  onViewModeChange,
}: ListingsHeaderProps) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold">Cars</h1>
        <p className="text-muted-foreground">
          {totalResults.toLocaleString("pl-PL")} ogłoszeń
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="outline" size="sm" className="lg:hidden">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filters
              </Button>
            }
          />
          <SheetContent side="left" className="w-80 overflow-y-auto p-4">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <ListingsFilters />
            </div>
          </SheetContent>
        </Sheet>
        <Select defaultValue="newest" items={sorts}>
          <SelectTrigger className="w-45">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {sorts.map((sort) => (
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
