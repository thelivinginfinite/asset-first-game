import Phaser from "phaser";

const READY_MESSAGE = "Phaser environment ready";

export class EnvironmentTestScene extends Phaser.Scene {
  create(): void {
    const { width, height } = this.scale.gameSize;

    this.add
      .text(width / 2, height / 2, READY_MESSAGE, {
        fontFamily: "system-ui, sans-serif",
        fontSize: "22px",
        color: "#ffffff",
      })
      .setOrigin(0.5);

    this.game.canvas.setAttribute("role", "img");
    this.game.canvas.setAttribute("aria-label", READY_MESSAGE);
  }
}
