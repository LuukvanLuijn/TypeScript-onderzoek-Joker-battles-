# Joker Battles - JavaScript Edition

## About

Joker Battles is a turn-based card game where the player
competes against Boss Cat.

This project was created for a school research assignment
to compare the use of TypeScript and JavaScript when
developing Lit components.

## Game rules

- The player and Boss Cat both start with 25 health.
- Each round contains two regular cards and one Joker.
- The player chooses a card first.
- Boss Cat randomly chooses one of the remaining cards.
- All cards are revealed after both have chosen.
- Each player takes damage based on their own selected card.
- A Joker deals 1 damage.
- A regular card deals damage equal to its rank.
- The first player to reach 0 health loses.
- If both reach 0 health in the same round it's a draw.
- Press F5 to restart the game.

## Difficulty levels

| Difficulty | Card ranks |
|------------|------------|
| Easy       | 3-7        |
| Medium     | 3-10       |
| Hard       | 3-13       |

Higher difficulties increase the possible damage per round.

## Technologies

- JavaScript
- Lit
- Vite
- HTML
- CSS

## Installation

Navigate to the project folder:

```powershell
cd '.\Casino Js\frontend\Casino\'
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
``` 

Open the localhost URL in the terminal.

## Project structure

- `components/` - Playing cards, health meters and boss logic.
- `services/` - Card generation, shuffling and damage calculations.
- `joker-battles.js` - Main component that manages the game.
- `assets/` - Images used in the game.

## Research

This version uses plain JavaScript without additional
static type checking.

Lit components use static properties to declare reactive
properties and customElements.define() to register components.

A TypeScript version of the same game was developed to
compare both languages while keeping the game logic and
functionality the same.

## Credits

- Playing card assets: [Card Games Graphics Pack by CI](https://ci.itch.io/card-games-graphics-pack?download).
- Cat paw image: Generated using ChatGPT
- 
## Prompt
Generate a realistic extended skinny cat foreleg with the hairy part facing upwards and the pads not showing make it a vertical image viewed from the top and a transparent background.
