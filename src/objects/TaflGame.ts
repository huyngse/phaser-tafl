import { CONFIG } from "../configs/gameConfig";

class TaflGame {
    private board: Piece[][];
    private kingPosition: Position;
    private currentPlayer: Player;

    constructor() {
        this.board = Array.from({ length: CONFIG.boardSize }, () => Array(CONFIG.boardSize).fill(null));
        this.currentPlayer = "attackers";
        this.kingPosition = { row: Math.floor(CONFIG.boardSize / 2), col: Math.floor(CONFIG.boardSize / 2) };
        this.board[this.kingPosition.row][this.kingPosition.col] = "king";
        this.placeDefenders();
        this.placeAttackers();
    }

    private placeDefenders() {
        const mid = Math.floor(CONFIG.boardSize / 2);
        const positions: Position[] = [
            { row: mid - 1, col: mid },
            { row: mid - 2, col: mid },
            { row: mid + 1, col: mid },
            { row: mid + 2, col: mid },
            { row: mid, col: mid - 1 },
            { row: mid, col: mid - 2 },
            { row: mid, col: mid + 1 },
            { row: mid, col: mid + 2 },
            { row: mid - 1, col: mid - 1 },
            { row: mid - 1, col: mid + 1 },
            { row: mid + 1, col: mid - 1 },
            { row: mid + 1, col: mid + 1 }
        ];
        for (const pos of positions) {
            this.board[pos.row][pos.col] = "defender";
        }
    }

    private placeAttackers() {
        const mid = Math.floor(CONFIG.boardSize / 2);
        const last = CONFIG.boardSize - 1;
        const positions: Position[] = [
            // Top row
            { row: 0, col: 3 }, { row: 0, col: 4 }, { row: 0, col: 5 }, { row: 0, col: 6 }, { row: 0, col: 7 }, { row: 1, col: mid },
            // Bottom row
            { row: last, col: 3 }, { row: last, col: 4 }, { row: last, col: 5 }, { row: last, col: 6 }, { row: last, col: 7 }, { row: last - 1, col: mid },
            // Left column
            { row: 3, col: 0 }, { row: 4, col: 0 }, { row: 5, col: 0 }, { row: 6, col: 0 }, { row: 7, col: 0 }, { row: mid, col: 1 },
            // Right column
            { row: 3, col: last }, { row: 4, col: last }, { row: 5, col: last }, { row: 6, col: last }, { row: 7, col: last }, { row: mid, col: last - 1 }
        ]
        for (const pos of positions) {
            this.board[pos.row][pos.col] = "attacker";
        }
    }
}

export default TaflGame;