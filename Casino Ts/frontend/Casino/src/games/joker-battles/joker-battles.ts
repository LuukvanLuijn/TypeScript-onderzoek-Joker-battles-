import { LitElement, html, css } from "lit";
import { customElement, state } from "lit/decorators.js";
import { CatBoss } from "./components/cat-boss.ts";
import catPaw from "../../assets/boss-cat-paw.png";
import "./components/playing-card";
import "./components/health-meter";
import { generateRound, getDamage } from "./services/card-service";
import type { Difficulty } from "./types/difficulty";
import type { Card } from "./types/card";

// Main component that manages the game and its rounds.
@customElement("joker-battles")
export class JokerBattles extends LitElement {

    // Game settings and boss instance.
    private difficulty: Difficulty = "easy";
    private readonly boss = new CatBoss();
    private readonly maxHealth = 25;

    // Current health of the player and boss.
    @state()
    private playerHealth = this.maxHealth;

    @state()
    private bossHealth = this.maxHealth;

    // Cards available in the current round.
    @state()
    private cards: Card[] = generateRound(this.difficulty);

    // Selected card indices of the player and boss.
    @state()
    private selectedIndex: number | null = null;

    @state()
    private bossSelectedIndex: number | null = null;

    // Determines whether the cards are revealed.
    @state()
    private roundRevealed = false;

    // Currently highlighted card during the boss's turn.
    @state()
    private highlightedIndex: number | null = null;

    static styles = css`
        .battlefield {
            display: grid;
            grid-template-columns: 150px minmax(0, 1fr) 150px;
            align-items: center;
            gap: 30px;
        }

        .player-panel,
        .boss-panel {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 15px;
        }

        .cards {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin: 1.5rem 0;
            padding: 80px 0;
        }

        .card-slot {
            position: relative;
            flex: 1;
            max-width: 350px;
            min-width: 0;
        }

        playing-card {
            display: block;
            width: 100%;
        }

        .cat-paw {
            position: absolute;
            width: 120px;
            height: auto;
            bottom: 85%;
            left: 50%;
            transform: translate(-50%, -100px) rotate(180deg);
            opacity: 0;
            pointer-events: none;
            z-index: 10;
            transition: transform 0.3s ease, opacity 0.2s ease;
        }

        .cat-paw.visible {
            opacity: 1;
            transform: translate(-50%, 0) rotate(180deg);
        }

        .game-result {
            text-align: center;
            margin-top: 20px;
            animation: fade-in 0.5s ease;
        }

        .game-result h2 {
            font-size: 2rem;
            color: gold;
        }

        @keyframes fade-in {
            from {
                opacity: 0;
                transform: scale(0.9);
            }

            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        .difficulty-selector {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            margin-top: 20px;
        }

        select {
            padding: 8px 16px;
            border: 1px solid #555;
            border-radius: 6px;
            background: #222;
            color: white;
            font-size: 1rem;
            cursor: pointer;
        }

        select:disabled {
            opacity: 0.5;
            cursor: default;
        }

        h1 {
            font-size: 3.5rem;
            font-weight: 900;
            text-align: center;
            text-transform: uppercase;
            letter-spacing: 6px;
            color: #ffd700;
            text-shadow:
                    0 3px 0 #8b6508,
                    0 0 20px rgba(255, 215, 0, 0.3);
            margin: 20px 0;
        }

        button {
            padding: 14px 40px;
            font-size: 1.2rem;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 2px;

            color: #222;
            background: linear-gradient(135deg, #ffe680, #d4a017);
            border: 2px solid #ffd700;
            border-radius: 10px;

            cursor: pointer;
            box-shadow: 0 4px 0 #8b6508;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        button:hover {
            transform: translateY(-3px);
            box-shadow: 0 7px 0 #8b6508;
        }

        button:active {
            transform: translateY(4px);
            box-shadow: none;
        }
    `;

// Handles the player's card selection and starts the boss's turn.
    private handleCardSelection(index: number): void {
        if (this.selectedIndex !== null) {
            return;
        }

        this.selectedIndex = index;
        this.bossTurn();
    }

// Handles the boss's turn and finishes the current round.
    private async bossTurn(): Promise<void> {

        // Excludes the card already selected by the player.
        const availableIndices = this.cards
            .map((_, index) => index)
            .filter(index => index !== this.selectedIndex);

        this.bossSelectedIndex = await this.boss.chooseCard(
            availableIndices,
            index => this.highlightedIndex = index
        );

        // Waits for the card selection animation.
        await this.delay(800);

        this.roundRevealed = true;

        if (this.selectedIndex !== null) {

            // Calculates the damage of both selected cards.
            const playerDamage = getDamage(
                this.cards[this.selectedIndex]
            );

            const bossDamage = getDamage(
                this.cards[this.bossSelectedIndex]
            );

            // Updates both health values without going below zero.
            this.playerHealth = Math.max(
                0, this.playerHealth - playerDamage
            );

            this.bossHealth = Math.max(
                0, this.bossHealth - bossDamage
            );
        }
    }

// Waits for the given number of milliseconds.
    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

// Changes the difficulty and generates new cards.
    private handleDifficultyChange(event: Event): void {
        const select = event.target as HTMLSelectElement;
        const value = select.value;

        if (value === "easy" || value === "medium" || value === "hard") {
            this.difficulty = value;
            this.cards = generateRound(this.difficulty);
        }
    }

// Generates new cards and resets the round state.
    private startNextRound(): void {
        this.cards = generateRound(this.difficulty);
        this.selectedIndex = null;
        this.bossSelectedIndex = null;
        this.highlightedIndex = null;
        this.roundRevealed = false;
    }

// Returns the game result or null if the game is still ongoing.
    private getGameResult(): string | null {
        if (this.playerHealth <= 0 && this.bossHealth <= 0) {
            return "Draw!";
        }

        if (this.bossHealth <= 0) {
            return "Victory! You defeated Boss Cat!";
        }

        if (this.playerHealth <= 0) {
            return "Defeat! Boss Cat wins!";
        }

        return null;
    }

    render() {
        return html`
            <h1>Joker Battles: Ts Edition</h1>

            <div class="battlefield">

                <div class="player-panel">
                    <health-meter
                            .label=${"Player"}
                            .health=${this.playerHealth}
                            .maxHealth=${this.maxHealth}
                    ></health-meter>

                    <div class="difficulty-selector">
                        <label for="difficulty">Difficulty:</label>

                        <select
                                id="difficulty"
                                .value=${this.difficulty}
                                ?disabled=${this.playerHealth !== this.maxHealth ||
                                this.bossHealth !== this.maxHealth ||
                                this.selectedIndex !== null}
                                @change=${this.handleDifficultyChange}
                        >
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                        </select>
                    </div>
                </div>

                <div class="cards">
                    ${this.cards.map((card, index) => html`
                        <div class="card-slot">
                            <img
                                    src=${catPaw}
                                    alt=""
                                    class="cat-paw ${
                                            !this.roundRevealed &&
                                            (this.highlightedIndex === index ||
                                                    this.bossSelectedIndex === index)
                                                    ? "visible"
                                                    : ""
                                    }"
                            />

                            <playing-card
                                    .card=${card}
                                    .revealed=${this.roundRevealed}
                                    .selected=${this.selectedIndex === index && !this.roundRevealed}
                                    .bossSelected=${this.bossSelectedIndex === index && !this.roundRevealed}
                                    .highlighted=${this.highlightedIndex === index}
                                    .disabled=${this.selectedIndex !== null}
                                    .difficulty=${this.difficulty}
                                    @card-selected=${() => this.handleCardSelection(index)}
                            ></playing-card>
                        </div>
                    `)}
                </div>

                <div class="boss-panel">
                    <health-meter
                            .label=${"Boss Cat"}
                            .health=${this.bossHealth}
                            .maxHealth=${this.maxHealth}
                    ></health-meter>
                </div>

            </div>

            ${this.roundRevealed && this.playerHealth > 0 && this.bossHealth > 0
                    ? html`
                        <button @click=${this.startNextRound}>
                            Next round
                        </button>
                    `
                    : ""}

            ${this.roundRevealed && this.getGameResult()
                    ? html`
                        <div class="game-result">
                            <h2>${this.getGameResult()}</h2>
                            <p>Press F5 to play again.</p>
                        </div>
                    `
                    : ""}
        `;
    }
}