import {
    INITIAL_BOARD,
    canSelect,
    toggleSelection,
    isValidLMove,
    isValidCoinMove,
    lMoveChanges,
    coinMoveChanges,
    legalMovePossible,
} from '../../src/models/gameBoard';
import type { Board, SquareChange } from '../../src/models/gameBoard';

// On the starting board, player_1's L is B1, C1, C2, C3.

const applyChanges = (board: Board, changes: SquareChange[]): Board => {
    const next = { ...board };
    for (const [square, piece] of changes) next[square] = piece;
    return next;
};

describe('canSelect', () => {
    test('l-move: own L and empty squares are selectable', () => {
        expect(canSelect(INITIAL_BOARD, 'B1', 'l-move', 'player_1')).toBe(true);
        expect(canSelect(INITIAL_BOARD, 'A2', 'l-move', 'player_1')).toBe(true);
    });

    test("l-move: coins and the opponent's L are not selectable", () => {
        expect(canSelect(INITIAL_BOARD, 'A1', 'l-move', 'player_1')).toBe(false);
        expect(canSelect(INITIAL_BOARD, 'B2', 'l-move', 'player_1')).toBe(false);
    });

    test('coin-move: coins and empty squares are selectable, L pieces are not', () => {
        expect(canSelect(INITIAL_BOARD, 'A1', 'coin-move', 'player_1')).toBe(true);
        expect(canSelect(INITIAL_BOARD, 'A2', 'coin-move', 'player_1')).toBe(true);
        expect(canSelect(INITIAL_BOARD, 'B1', 'coin-move', 'player_1')).toBe(false);
    });

    test('nothing is selectable in other phases', () => {
        expect(canSelect(INITIAL_BOARD, 'A2', 'game-end', 'player_1')).toBe(false);
    });
});

describe('toggleSelection', () => {
    test('adds an unselected square', () => {
        expect(toggleSelection(INITIAL_BOARD, ['A2'], 'A3', 'l-move')).toEqual(['A2', 'A3']);
    });

    test('removes an already selected square', () => {
        expect(toggleSelection(INITIAL_BOARD, ['A2', 'A3'], 'A2', 'l-move')).toEqual(['A3']);
    });

    test('coin-move: selecting a second coin replaces the first', () => {
        expect(toggleSelection(INITIAL_BOARD, ['A1'], 'D4', 'coin-move')).toEqual(['D4']);
    });

    test('coin-move: a coin and an empty square can be selected together', () => {
        expect(toggleSelection(INITIAL_BOARD, ['A1'], 'A2', 'coin-move')).toEqual(['A1', 'A2']);
    });
});

describe('isValidLMove', () => {
    test('accepts a new L shape', () => {
        expect(isValidLMove(INITIAL_BOARD, ['C1', 'D1', 'D2', 'D3'], 'player_1')).toBe(true);
    });

    test('rejects leaving the L where it already is', () => {
        expect(isValidLMove(INITIAL_BOARD, ['B1', 'C1', 'C2', 'C3'], 'player_1')).toBe(false);
    });

    test('rejects a T shape', () => {
        expect(isValidLMove(INITIAL_BOARD, ['C1', 'C2', 'C3', 'D2'], 'player_1')).toBe(false);
    });

    test('rejects a square shape', () => {
        expect(isValidLMove(INITIAL_BOARD, ['C1', 'D1', 'C2', 'D2'], 'player_1')).toBe(false);
    });

    test('rejects the wrong number of squares', () => {
        expect(isValidLMove(INITIAL_BOARD, ['D1', 'D2', 'D3'], 'player_1')).toBe(false);
    });
});

describe('isValidCoinMove', () => {
    test('accepts one coin and one empty square', () => {
        expect(isValidCoinMove(INITIAL_BOARD, ['A1', 'A2'])).toBe(true);
    });

    test('rejects two coins', () => {
        expect(isValidCoinMove(INITIAL_BOARD, ['A1', 'D4'])).toBe(false);
    });

    test('rejects a single square', () => {
        expect(isValidCoinMove(INITIAL_BOARD, ['A2'])).toBe(false);
    });
});

describe('lMoveChanges', () => {
    test('moves the L to the selected squares', () => {
        const board = applyChanges(INITIAL_BOARD, lMoveChanges(INITIAL_BOARD, ['C1', 'D1', 'D2', 'D3'], 'player_1'));

        for (const square of ['C1', 'D1', 'D2', 'D3'] as const) {
            expect(board[square]).toBe('player-1');
        }
        for (const square of ['B1', 'C2', 'C3'] as const) {
            expect(board[square]).toBe('empty');
        }
    });
});

describe('coinMoveChanges', () => {
    test('empties the coin square and puts the coin on the empty square', () => {
        expect(coinMoveChanges(INITIAL_BOARD, ['A1', 'A2'])).toEqual([['A1', 'empty'], ['A2', 'coin']]);
    });
});

describe('legalMovePossible', () => {
    test('the first player can move on the starting board', () => {
        expect(legalMovePossible(INITIAL_BOARD, 'player_1')).toBe(true);
    });

    test('returns false when the L is boxed in', () => {
        // every square except player_1's L is a coin, so the L has nowhere to go
        const blocked = Object.fromEntries(
            Object.entries(INITIAL_BOARD).map(([square, piece]) => [square, piece === 'player-1' ? piece : 'coin'])
        ) as Board;
        expect(legalMovePossible(blocked, 'player_1')).toBe(false);
    });
});
