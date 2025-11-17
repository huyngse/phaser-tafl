import Phaser from "phaser";
import TaflGame from "../objects/TaflGame";
import { CONFIG } from "../configs/gameConfig";

export default class GameScene extends Phaser.Scene {
    private gameLogic!: TaflGame;
    private boardContainer!: Phaser.GameObjects.Container;

    constructor() {
        super("GameScene");
    }

    preload() {
    }

    create() {
        this.gameLogic = new TaflGame();
        this.boardContainer = this.add.container(0, 0);
        const boardSize = CONFIG.boardSize * CONFIG.cellSize;

        for (let row = 0; row < CONFIG.boardSize; row++) {
            for (let col = 0; col < CONFIG.boardSize; col++) {
                const piece = this.gameLogic['board'][row][col];
                const x = col * CONFIG.cellSize + CONFIG.cellSize / 2;
                const y = row * CONFIG.cellSize + CONFIG.cellSize / 2;

                const rect = this.add.rectangle(x, y, CONFIG.cellSize - 2, CONFIG.cellSize - 2, 0xcccccc);
                rect.setStrokeStyle(2, 0x000000);
                this.boardContainer.add(rect);

                if (piece) {
                    let color = 0x000000;
                    switch (piece) {
                        case "king":
                            color = 0xffd700;
                            break;
                        case "defender":
                            color = 0x1e90ff;
                            break;
                        case "attacker":
                            color = 0xff4500;
                            break;
                    }
                    const circle = this.add.circle(x, y, CONFIG.cellSize / 2 - 5, color);
                    this.boardContainer.add(circle);
                }
            }
        }
        this.boardContainer.x = this.cameras.main.centerX - boardSize / 2;
        this.boardContainer.y = this.cameras.main.centerY - boardSize / 2;
    }
}