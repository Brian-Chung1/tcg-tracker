// lib/dashboard-data.ts

import type { UserData } from "@/types/dashboard-data";

export const EMPTY_USERDATA = {
  priceHistory: [
    {
      date: new Date().toISOString().split("T")[0],
      price: 0,
    },
  ],
  collection: [],
  tournaments: [],
};

export async function getUserData(): Promise<UserData> {
  // if user is not logged in, check for data in local storage
  const data = localStorage.getItem("TCGTracker_userData");

  return data ? JSON.parse(data) : EMPTY_USERDATA;
}

export function getMockUserData(): UserData {
  return {
    priceHistory: [
      { date: "2026-03-20", price: 18.5 },
      { date: "2026-04-01", price: 18.75 },
      { date: "2026-04-13", price: 19.0 },
      { date: "2026-04-29", price: 300 },
      { date: "2026-05-19", price: 150 },
      { date: "2026-06-17", price: 166 },
    ],
    collection: [
      {
        card_name: "Tony Tony.Chopper",
        set_id: "OP-01",
        card_id: "OP01-015",
        rarity: "UC",
        market_price: 0.36,
        card_image:
          "https://www.optcgapi.com/media/static/Card_Images/OP01-015.jpg",
        quantity: 2,
      },
      {
        card_name: "Yamato (Parallel)",
        set_id: "OP-01",
        card_id: "OP01-121",
        rarity: "SEC",
        market_price: 95.05,
        card_image:
          "https://www.optcgapi.com/media/static/Card_Images/OP01-121_p1.jpg",
        quantity: 1,
      },
      {
        card_name: "Trafalgar Law (069) (Alternate Art) (Manga)",
        set_id: "OP-05",
        card_id: "OP05-069",
        rarity: "SR",
        market_price: 1003.19,
        card_image:
          "https://www.optcgapi.com/media/static/Card_Images/OP05-069_p2.jpg",
        quantity: 1,
      },
    ],
    tournaments: [
      {
        date: "2026-03-25",
        total_rounds: 3,
        record: "2-1",
        rounds: [
          {
            opponent: "BY Nami",
            dice_roll: false,
            turn_order: 2,
            result: false,
            notes:
              "lost dice roll so curve was off and was not able to get tempo",
          },
          {
            opponent: "BY Teach",
            dice_roll: true,
            turn_order: 2,
            result: true,
            notes: "drew well and took 2nd away from opponent",
          },
          {
            opponent: "PY Rosi",
            dice_roll: false,
            turn_order: 2,
            result: true,
            notes: "drew well",
          },
        ],
      },
    ],
  };
}

export type Round = {
  opponent: string;
  dice_roll: boolean;
  turn_order: number;
  result: boolean;
  notes: string;
};

// type for tournament data
export type Tournaments = {
  date: string;
  total_rounds: number;
  record: string;
  rounds: Round[];
};
