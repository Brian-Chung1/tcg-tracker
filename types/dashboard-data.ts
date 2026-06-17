// example response from optcg API (https://www.optcgapi.com/api/sets/filtered/?card_name=doflamingo)
// "inventory_price": 0.2,
//  "market_price": 0.59,
//  "card_name": "Donquixote Doflamingo (073)",
//  "set_name": "Romance Dawn",
//  "card_text": "[Blocker] (After your opponent declares an attack, you may rest this card to make it the new target of the attack.) [On Play] Look at 5 cards from the top of your deck and place them at the top or bottom of the deck in any order.",
//  "set_id": "OP-01",
//  "rarity": "R",
//  "card_set_id": "OP01-073",
//  "card_color": "Blue",
//  "card_type": "Character",
//  "life": null,
//  "card_cost": "3",
//  "card_power": "4000",
//  "sub_types": "Donquixote Pirates The Seven Warlords of the Sea",
//  "counter_amount": 1000,
//  "attribute": "Special",
//  "date_scraped": "2026-06-16",
//  "card_image_id": "OP01-073",
//  "card_image": "https://www.optcgapi.com/media/static/Card_Images/OP01-073.jpg"

// type for card data
export type TCGCard = {
  card_name: string;
  set_id: string;
  card_id: string;
  rarity: string;
  market_price: number;
  card_image: string;
  quantity: number;
};

// type for price chart
export type PricePoint = {
  date: string;
  price: number;
};

// type for data in a single round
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

export type UserData = {
  priceHistory: PricePoint[];
  collection: TCGCard[];
  tournaments: Tournaments[];
};
