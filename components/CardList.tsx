"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TCGCard } from "@/types/dashboard-data";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

type CollectionProps = {
  collection: TCGCard[];
};

export default function CardList({ collection }: CollectionProps) {
  const router = useRouter();

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight">
          My Collection
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex gap-4 overflow-x-auto">
          {collection.map((card) => (
            <div
              key={card.card_id}
              className="flex h-[390px] w-[190px] shrink-0 flex-col rounded-lg border bg-background p-3"
            >
              <div className="overflow-hidden rounded-md border">
                <Image
                  src={card.card_image}
                  alt={card.card_name}
                  width={160}
                  height={224}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-1 flex-col justify-between">
                <h3 className="line-clamp-2 text-base font-bold leading-tight">
                  {card.card_name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {card.rarity} • {card.card_id}
                </p>
                <p className="text-lg font-bold">
                  ${card.market_price.toLocaleString()}
                </p>

                <p className="text-sm text-muted-foreground">
                  Qty: {card.quantity}
                </p>
              </div>
            </div>
          ))}
          <button
            className="
      flex
      h-[390px]
      w-[190px]
      shrink-0
      flex-col
      items-center
      justify-center
      rounded-lg
      border-2
      border-dashed
      text-muted-foreground
      transition-colors
      hover:border-primary
      hover:text-primary
    "
            onClick={() => router.push("/search")}
          >
            <Plus className="mb-2 h-10 w-10" />

            <span className="font-medium">Add Card</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
