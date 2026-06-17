"use client";

import { Calendar, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@carvia/ui/card";
import { Button, buttonVariants } from "@carvia/ui/button";
import { Avatar, AvatarFallback } from "@carvia/ui/avatar";
import { Badge } from "@carvia/ui/badge";
import { useState } from "react";
import Link from "next/link";

interface SellerCardProps {
  name: string;
  phone: string;
}

export const SellerCard = ({ name, phone }: SellerCardProps) => {
  const [show, setShow] = useState(false);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Informacje o sprzedawcy</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarFallback className="bg-primary text-lg text-primary-foreground">
              {name.split(" ")[0]?.[0] || ""}
              {name.split(" ")[1]?.[0] || ""}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold">{name}</h3>
            <Badge variant="secondary" className="mt-1">
              Osoba prywatna
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Sprzedawca od 2023</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-green-600" />
          <span>Zweryfikowany użytkownik</span>
        </div>

        {/*<Separator />*/}

        {/*<div className="flex items-start gap-2">*/}
        {/*  <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />*/}
        {/*  <div>*/}
        {/*    <p className="font-medium">Warszawa, Mazowieckie</p>*/}
        {/*    <p className="text-sm text-muted-foreground">ul. Motorowa 15</p>*/}
        {/*  </div>*/}
        {/*</div>*/}

        <div className="space-y-2">
          {show ? (
            <Link
              href={`tel:${phone}`}
              className={buttonVariants({
                size: "lg",
                className: "w-full gap-2",
              })}
            >
              {phone}
            </Link>
          ) : (
            <Button
              className="w-full gap-2"
              size="lg"
              onClick={() => setShow((prev) => !prev)}
            >
              <Phone className="h-4 w-4" />
              Pokaż numer telefonu
            </Button>
          )}
          <Button variant="outline" className="w-full gap-2" size="lg">
            <MessageCircle className="h-4 w-4" />
            Napisz wiadomość
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
