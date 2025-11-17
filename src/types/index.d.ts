declare type Player = 'attackers' | 'defenders';
declare type Piece = 'king' | 'attacker' | 'defender' | null;

declare interface Position {
    row: number;
    col: number;
}