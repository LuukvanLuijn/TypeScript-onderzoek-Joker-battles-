// Suits for regular playing cards.
export type Suit = "clubs" | "diamond" | "heart" | "spade";

// Ranks for regular playing cards, from 3 to King(13)
export type Rank = 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;

// A regular card with a suit and a rank.
export type RegularCard = {
    type: "regular";
    suit: Suit;
    rank: Rank;
};

// A Joker without a suit or rank.
export type Joker = {
    type: "joker";
};

// Represents both regular cards and Jokers.
export type Card = RegularCard | Joker;