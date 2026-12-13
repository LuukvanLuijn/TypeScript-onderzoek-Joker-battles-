import { LitElement, html, css } from "lit";

// Displays a playing card and handles card selection.
export class PlayingCard extends LitElement {

    // Reactive properties used to update the playing card.
    static properties = {
        card: { attribute: false },
        revealed: { type: Boolean },
        selected: { type: Boolean, reflect: true },
        disabled: { type: Boolean },
        difficulty: { type: String },
        bossSelected: { type: Boolean, reflect: true },
        highlighted: { type: Boolean }
    };

    constructor() {
        super();

        this.card = undefined;
        this.revealed = false;
        this.selected = false;
        this.disabled = false;
        this.difficulty = "easy";
        this.bossSelected = false;
        this.highlighted = false;
    }

    static styles = css`
        :host {
            display: block;
            width: 120px;
            transition: transform 0.3s ease;
        }

        /* Moves the player's selected card down. */
        :host([selected]) {
            transform: translateY(80px);
        }

        /* Moves the boss's selected card up. */
        :host([bossselected]) {
            transform: translateY(-80px);
        }

        button {
            width: 100%;
            padding: 0;
            border: none;
            background: none;
            cursor: pointer;
            border-radius: 12px;
            transition: transform 0.2s ease, filter 0.2s ease;
        }

        button:disabled {
            cursor: default;
        }

        img {
            display: block;
            width: 100%;
            height: auto;
            border-radius: 12px;
        }

        /* Highlights the card during player or boss selection. */
        button:not(:disabled):hover,
        button.highlighted {
            transform: translateY(-15px);
            filter: drop-shadow(0 0 8px rgba(255, 215, 0, 1));
        }

        button:not(:disabled):active {
            transform: translateY(-5px);
        }
    `;

    // Returns the card back image based on the difficulty.
    getBackImage() {
        return new URL(
            `../../../assets/cards/${this.difficulty}.png`,
            import.meta.url
        ).href;
    }

    // Returns the correct image based on the card and its revealed state.
    getImagePath() {
        if (!this.card || !this.revealed) {
            return this.getBackImage();
        }

        if (this.card.type === "joker") {
            return new URL(
                "../../../assets/cards/card_joker.png",
                import.meta.url
            ).href;
        }

        return new URL(
            `../../../assets/cards/card_${this.card.suit}_${this.card.rank}.png`,
            import.meta.url
        ).href;
    }

    // Sends a card-selected event to the parent component.
    handleClick() {
        if (this.disabled || this.selected || !this.card) {
            return;
        }

        this.dispatchEvent(new CustomEvent("card-selected", {
            detail: this.card,
            bubbles: true,
            composed: true
        }));
    }

    render() {
        return html`
            <button
                    class=${this.highlighted ? "highlighted" : ""}
                    @click=${this.handleClick}
                    ?disabled=${this.disabled || this.selected}
            >
                <img src=${this.getImagePath()} alt="Playing card">
            </button>
        `;
    }
}

customElements.define("playing-card", PlayingCard);