import { LitElement, html, css } from "lit";

// Displays the current health of the player or boss.
export class HealthMeter extends LitElement {

    // Reactive properties used to update the health meter.
    static properties = {
        health: { type: Number },
        maxHealth: { type: Number },
        label: { type: String }
    };

    constructor() {
        super();

        this.health = 50;
        this.maxHealth = 50;
        this.label = "Player";
    }

    static styles = css`
        .bar {
            width: 40px;
            height: 300px;
            background: #333;
            border: 2px solid #666;
            border-radius: 8px;
            overflow: hidden;

            display: flex;
            align-items: flex-end;
        }

        .fill {
            width: 100%;
            background: linear-gradient(to top, #15803d, #4ade80);
            transition: height 0.3s ease;
        }

        :host {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
        }
    `;

    // Calculates the remaining health as a percentage.
    getHealthPercentage() {
        // Prevents division by zero or a negative maximum health.
        if (this.maxHealth <= 0) {
            return 0;
        }

        const percentage = (this.health / this.maxHealth) * 100;

        // Keeps the percentage between 0 and 100.
        return Math.min(100, Math.max(0, percentage));
    }

    render() {
        return html`
            <div>${this.label}</div>
            <div>${this.health} / ${this.maxHealth}</div>

            <div class="bar">
                <div
                        class="fill"
                        style="height: ${this.getHealthPercentage()}%"
                ></div>
            </div>
        `;
    }
}

customElements.define("health-meter", HealthMeter);