"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@carvia/ui/card";
import { Button } from "@carvia/ui/button";

const equipmentCategories = [
  {
    name: "Audio i multimedia",
    items: [
      "Bluetooth",
      "Radio",
      "Nagłośnienie premium",
      "Nawigacja GPS",
      "USB",
    ],
  },
  {
    name: "Komfort",
    items: [
      "Klimatyzacja automatyczna",
      "Podgrzewane fotele",
      "Skórzana tapicerka",
      "Elektryczne szyby",
      "Elektryczne lusterka",
      "Podłokietnik",
      "Przyciemniane szyby",
    ],
  },
  {
    name: "Bezpieczeństwo",
    items: [
      "ABS",
      "ESP",
      "Poduszki powietrzne przednie",
      "Poduszki powietrzne boczne",
      "Czujniki parkowania",
      "Kamera cofania",
      "Alarm",
    ],
  },
  {
    name: "Systemy wspomagania",
    items: [
      "Tempomat",
      "Asystent pasa ruchu",
      "Wspomaganie kierownicy",
      "Start-stop",
    ],
  },
];

export function CarEquipment() {
  const [expanded, setExpanded] = useState(false);
  const visibleCategories = expanded
    ? equipmentCategories
    : equipmentCategories.slice(0, 2);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Wyposażenie</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {visibleCategories.map((category) => (
            <div key={category.name}>
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">
                {category.name}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-sm"
                  >
                    <Check className="h-3.5 w-3.5 text-green-600" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Button
          variant="ghost"
          className="mt-4 w-full"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (
            <>
              Pokaż mniej <ChevronUp className="ml-1 h-4 w-4" />
            </>
          ) : (
            <>
              Pokaż więcej <ChevronDown className="ml-1 h-4 w-4" />
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
