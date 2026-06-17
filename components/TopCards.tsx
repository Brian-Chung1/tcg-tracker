import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TCGCard } from "@/types/dashboard-data";

type TopCardsProps = {
  collection: TCGCard[];
};

export default function TopCards({ collection }: TopCardsProps) {
  const topCards = [...collection]
    .sort((a, b) => b.market_price - a.market_price)
    .slice(0, 5);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Top Cards</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {topCards.map((card, index) => (
            <div
              key={card.card_id}
              className="flex items-center justify-between"
            >
              <div>
                <p className="font-medium">
                  #{index + 1} {card.card_name}
                </p>

                <p className="text-sm text-muted-foreground">{card.card_id}</p>
              </div>

              <p className="font-semibold">
                ${card.market_price.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
