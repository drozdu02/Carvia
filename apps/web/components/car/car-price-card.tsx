"use client";

import { Info } from "lucide-react";
import { Card, CardContent } from "@carvia/ui/card";
import { Separator } from "@carvia/ui/separator";

interface PriceCardProps {
  price: number;
}

export const PriceCard = ({ price }: PriceCardProps) => {
  return (
    <Card className="border-2 border-primary/20 bg-card">
      <CardContent className="p-6">
        <div className="mb-1 text-sm text-muted-foreground">Price</div>
        <div className="mb-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold">{price}</span>
          <span className="text-xl font-semibold">PLN</span>
        </div>

        {/*<div className="mb-4 flex items-center gap-2 rounded-lg bg-secondary p-3">*/}
        {/*  <CreditCard className="h-5 w-5 text-primary" />*/}
        {/*  <div>*/}
        {/*    <p className="text-sm font-medium">Rata od 830 PLN/mies.</p>*/}
        {/*    <p className="text-xs text-muted-foreground">*/}
        {/*      Sprawdź finansowanie*/}
        {/*    </p>*/}
        {/*  </div>*/}
        {/*</div>*/}

        <Separator className="my-4" />

        {/*<div className="space-y-3">*/}
        {/*  <Button className="w-full" size="lg">*/}
        {/*    Kup teraz*/}
        {/*  </Button>*/}
        {/*  /!*<Button variant="outline" className="w-full gap-2" size="lg">*!/*/}
        {/*  /!*  <Calculator className="h-4 w-4" />*!/*/}
        {/*  /!*  Zaproponuj cenę*!/*/}
        {/*  /!*</Button>*!/*/}
        {/*</div>*/}

        <div className="mt-4 flex items-start gap-2 rounded-lg bg-muted p-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">
            Remember to carefully check the vehicle&#39;s technical condition and
            service history before purchasing.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
