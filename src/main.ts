import Phaser from "phaser";
import { EnvironmentTestScene } from "./game/scenes/environment-test-scene";
import "./ui/shell.css";

new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  width: 480,
  height: 270,
  backgroundColor: "#20242a",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [EnvironmentTestScene],
});
