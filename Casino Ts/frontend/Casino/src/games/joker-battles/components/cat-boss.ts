// Handles the card selection of Boss Cat.
export class CatBoss {

    // Highlights the available cards before randomly choosing one.
    public async chooseCard(
        availableIndices: number[],
        onHighlight: (index: number | null) => void
    ): Promise<number> {

        await this.delay(400);

        // Cycles through the available cards four times to make it look like he's hesitating.
        for (let i = 0; i < 4; i++) {
            onHighlight(
                availableIndices[i % availableIndices.length]
            );

            // Increases the delay to slow down the animation.
            await this.delay(500 + i * 200);
        }

        // Randomly selects one of the available cards.
        const randomIndex = Math.floor(
            Math.random() * availableIndices.length
        );

        // Removes the highlight and returns the selected card index.
        onHighlight(null);
        return availableIndices[randomIndex];
    }

    // Waits for the given time.
    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}