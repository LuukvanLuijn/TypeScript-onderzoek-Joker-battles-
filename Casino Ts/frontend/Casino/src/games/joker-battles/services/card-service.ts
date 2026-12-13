import type { Card, RegularCard, Suit, Rank } from "../types/card.ts";
import type { Difficulty } from "../types/difficulty.ts";

// Available suits and ranks for regular cards.
const SUITS: Suit[] = ["clubs", "diamond", "heart", "spade"];
const RANKS: Rank[] = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

// Maximum card rank for each difficulty level.
const MAX_RANK: Record<Difficulty, Rank> = {
    easy: 7,
    medium: 10,
    hard: 13
};

// A Joker deals 1 damage and a regular card deals the damage of its rank.
export function getDamage(card: Card): number {
    if (card.type === "joker") {
        return 1;
    }

    return card.rank;
}

// Generates a random regular card based on the difficulty.
export function generateCard(difficulty: Difficulty): RegularCard {
    const ranks = RANKS.filter(rank => rank <= MAX_RANK[difficulty]);

    const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
    const rank = ranks[Math.floor(Math.random() * ranks.length)];

    return { type: "regular", suit, rank };
}

// Shuffles the cards without changing them.
export function shuffleCards(cards: Card[]): Card[] {
    const shuffled = [...cards];

    for (let currentIndex = shuffled.length - 1; currentIndex > 0; currentIndex--) {
        const randomIndex = Math.floor(Math.random() * (currentIndex + 1));

        [shuffled[currentIndex], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[currentIndex]];
    }

    return shuffled;
}

// Generates a round with 2 regular cards and a joker.
export function generateRound(difficulty: Difficulty): Card[] {
    const cards: Card[] = [
        generateCard(difficulty),
        generateCard(difficulty),
        { type: "joker" },
    ];

    return shuffleCards(cards);
}