"use client";

import Image from "next/image";
import { Plus, Search } from "lucide-react";
import { useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const mockResults = [
  {
    card_name: "Tony Tony.Chopper",
    set_id: "OP-01",
    card_id: "OP01-015",
    rarity: "Common",
    market_price: 0.36,
    card_image:
      "https://www.optcgapi.com/media/static/Card_Images/OP01-015.jpg",
  },
  {
    card_name: "Yamato (Parallel)",
    set_id: "OP-01",
    card_id: "OP01-121",
    rarity: "Secret Rare",
    market_price: 95.05,
    card_image:
      "https://www.optcgapi.com/media/static/Card_Images/OP01-121_p1.jpg",
  },
  {
    card_name: "Trafalgar Law Manga",
    set_id: "OP-05",
    card_id: "OP05-069",
    rarity: "Manga Rare",
    market_price: 1003.19,
    card_image:
      "https://www.optcgapi.com/media/static/Card_Images/OP05-069_p2.jpg",
  },
];

export type CardAPIData = {
  card_name: string;
  set_id: string;
  card_set_id: string;
  rarity: string;
  market_price: number;
  card_image: string;
  quantity: number;
};

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<CardAPIData[]>([]);

  // const results = mockResults.filter((card) =>
  //   card.card_name.toLowerCase().includes(query.toLowerCase()),
  // );

  async function handleSearch() {
    setIsLoading(true);

    // example api url: https://www.optcgapi.com/api/sets/filtered/?card_name=Zoro

    try {
      const res = await fetch(
        `https://www.optcgapi.com/api/sets/filtered?card_name=${encodeURIComponent(query)}`,
      );

      if (!res.ok) {
        throw new Error("Failed to search cards");
      }

      const data: CardAPIData[] = await res.json();

      setResults(data);
    } catch (error) {
      console.error(error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-5">
          <h1 className="mb-4 text-2xl font-bold">Find a Card</h1>

          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search One Piece cards..."
                className="pl-9"
              />
            </div>

            <Button onClick={handleSearch} disabled={isLoading}>
              {isLoading ? "Searching..." : "Search"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {results.map((card) => (
          <Card key={card.card_set_id} className="overflow-hidden">
            <CardContent className="flex h-full flex-col p-3">
              <div className="overflow-hidden rounded-md border">
                <Image
                  src={card.card_image}
                  alt={card.card_name}
                  width={240}
                  height={336}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-1 flex-col justify-between">
                <div>
                  <h2 className="line-clamp-2 text-lg font-bold leading-tight">
                    {card.card_name}
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {card.set_id} • {card.card_set_id}
                  </p>

                  <p className="text-sm text-muted-foreground">{card.rarity}</p>
                </div>

                <div className="mt-4 flex items-end justify-between">
                  <p className="text-xl font-bold">
                    ${card.market_price.toLocaleString()}
                  </p>

                  <Button
                    size="icon"
                    variant="outline"
                    className="rounded-full"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
