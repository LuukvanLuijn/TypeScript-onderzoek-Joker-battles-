// Available suits and ranks for regular cards.
const SUITS = ["clubs", "diamond", "heart", "spade"];
const RANKS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

// Maximum card rank for each difficulty level.
const MAX_RANK = {
    easy: 7,
    medium: 10,
    hard: 13
};

// A Joker deals 1 damage, while a regular card deals damage equal to its rank.
export function getDamage(card) {
    if (card.type === "joker") {
        return 1;
    }

    return card.rank;
}

// Generates a random regular card based on the difficulty.
export function generateCard(difficulty) {
    const ranks = RANKS.filter(rank => rank <= MAX_RANK[difficulty]);

    const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
    const rank = ranks[Math.floor(Math.random() * ranks.length)];

    return { type: "regular", suit, rank };
}

// Shuffles the cards without changing the original array.
export function shuffleCards(cards) {
    const shuffled = [...cards];

    for (let currentIndex = shuffled.length - 1; currentIndex > 0; currentIndex--) {
        const randomIndex = Math.floor(Math.random() * (currentIndex + 1));

        [shuffled[currentIndex], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[currentIndex]];
    }

    return shuffled;
}

// Generates and shuffles two regular cards and one Joker for a new round.
export function generateRound(difficulty) {
    const cards = [
        generateCard(difficulty),
        generateCard(difficulty),
        { type: "joker" },
    ];

    return shuffleCards(cards);
}