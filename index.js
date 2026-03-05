'use strict';
import * as fs from 'node:fs';

/**
 * This function will return the number of times a word appears in a puzzle format like a word search
 * the word is counted in the cardinal directions and also diagonally.
 *
 * It can be assumed that the puzzle will be of format n x n to make a square.
 *
 * @param {string} word     Look up word in the puzzle
 * @param {string} filePath The location of a the text file of the puzzle
 *
 * @returns {number} the number of times the word appears in the puzzle
 */
function SearchWords(word, filePath = "./adventDay4Input.txt") {
    let puzzle = fs.readFileSync(filePath, "utf8")
    let count = 0;
    if(puzzle) {
        puzzle = puzzle.split("\r\n");
        for(let i = 0; i < puzzle.length; i++) {
            puzzle[i] = puzzle[i].split("")
        }

        const arr = Array.from({length: puzzle.length}, () => new Array(puzzle.length));
        for(let i = 0; i < arr.length; i ++) {
            for(let j = 0; j < arr.length; j++) {
                if(word[0] === puzzle[i][j]) {
                    arr[i][j] =
                        CheckUp(word, puzzle, i, j ) +
                        CheckDown(word, puzzle, i, j ) +
                        CheckLeft(word, puzzle, i, j ) +
                        CheckRight(word, puzzle, i, j ) +
                        CheckDiagonalUpLeft(word, puzzle, i, j ) +
                        CheckDiagonalUpRight(word, puzzle, i, j) +
                        CheckDiagonalDownLeft(word, puzzle, i, j ) +
                        CheckDiagonalDownRight(word, puzzle, i, j )
                } else {
                    arr[i][j] = 0;
                }

                count += arr[i][j];
            }
        }
    }

    return count;
}

function CheckUp(word, wordBank, rowIndex, colIndex) {
    for(let i = 1; i < word.length; i++) {
        if(
            (rowIndex - i) < 0 ||
            word[i] != wordBank[rowIndex - i][colIndex]
        ) {
            return 0;
        }
    }

    return 1;
}

function CheckDown(word, wordBank, rowIndex, colIndex) {
    for(let i = 1; i < word.length; i++) {
        if(
            (rowIndex + i) >= wordBank.length ||
            word[i] != wordBank[rowIndex + i][colIndex]
        ) {
            return 0
        }
    }

    return 1;
}

function CheckLeft(word, wordBank, rowIndex, colIndex) {
    for(let i = 1; i < word.length; i++) {
        if(
            (colIndex - i) < 0 ||
            word[i] != wordBank[rowIndex][colIndex - i]
        ) {
            return 0
        }
    }

    return 1;
}

function CheckRight(word, wordBank, rowIndex, colIndex) {
    for(let i = 1; i < word.length; i++) {
        if(
            (colIndex + i) > wordBank.length ||
            word[i] != wordBank[rowIndex][colIndex + i]
        ) {
            return 0
        }
    }

    return 1;
}

function CheckDiagonalUpLeft(word, wordBank, rowIndex, colIndex) {
    for(let i = 1; i < word.length; i++) {
        if(
            (rowIndex - i) < 0 ||
            (colIndex - i) < 0 ||
            word[i] != wordBank[rowIndex - i][colIndex - i]
        ) {
            return 0
        }
    }

    return 1;
}

function CheckDiagonalDownLeft(word, wordBank, rowIndex, colIndex) {
    for(let i = 1; i < word.length; i++) {
        if(
            (rowIndex + i) >= wordBank.length ||
            (colIndex - i) < 0 ||
            word[i] != wordBank[rowIndex + i][colIndex - i]
        ) {
            return 0
        }
    }

    return 1;
}

function CheckDiagonalUpRight(word, wordBank, rowIndex, colIndex) {
    for(let i = 1; i < word.length; i++) {
        if(
            (rowIndex - i) < 0 ||
            (colIndex + i) >= wordBank.length ||
            word[i] != wordBank[rowIndex - i][colIndex + i]
        ) {
            return 0
        }
    }

    return 1;
}

function CheckDiagonalDownRight(word, wordBank, rowIndex, colIndex) {
    for(let i = 1; i < word.length; i++) {
        if(
            (rowIndex + i) >= wordBank.length ||
            (colIndex + i) >= wordBank.length ||
            word[i] != wordBank[rowIndex + i][colIndex + i]
        ) {
            return 0
        }
    }

    return 1;
}

console.log(SearchWords("XMAS"))