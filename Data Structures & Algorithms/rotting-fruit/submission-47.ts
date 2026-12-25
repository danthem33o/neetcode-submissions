const EMPTY = 0;
const FRESH = 1;
const ROTTEN = 2;

const DIRECTIONS = [
    // above
    [-1, 0],
    // right
    [0, +1],
    // bottom
    [+1, 0],
    // left
    [0, -1],
];

class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        let queue: { row: number; col: number }[] = [];
        let fresh = 0;

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {
                const fruit = grid[row][col];
                console.log(fruit)
                console.log(fresh)
                switch (fruit) {
                    case EMPTY: console.log('empty'); continue;
                    case FRESH: console.log('fresh'); fresh++; break;
                    case ROTTEN: console.log('rot'); queue.push({ row, col }); break;
                }
            }
        }

        console.log(fresh)
        console.log(queue)

        let minutes = 0;

        while (fresh > 0 && queue.length > 0) {
            const lengthSnapshot = queue.length;
            for (let i = 0; i < lengthSnapshot; i ++) {
                const { row, col } = queue.shift();

                for (const [rowDirection, colDirection] of DIRECTIONS) {
                    const targetRow = row + rowDirection;
                    const targetCol = col + colDirection;

                    if (
                        targetRow >= 0 &&
                        targetRow < grid.length &&
                        targetCol >= 0 &&
                        targetCol < grid[0].length &&
                        grid[targetRow][targetCol] === 1
                    ) {
                        console.log('updating')
                        grid[targetRow][targetCol] = 2;
                        queue.push({ row: targetRow, col: targetCol });
                        fresh--;
                    }
                }
            }

            console.log('queue: ', queue);
            console.log('updating minutes');
            minutes++;
            console.log('mins: ', minutes);

        }

        return fresh === 0 ? minutes : -1;
    }
}




// let minutes = -1;
        // while (queue.length > 0) {
        //     const batch = [];
        //     console.log('processing queue');
        //     console.log(queue);
        //     console.log('minutes: ', minutes);


        //     for (const { row, col } of queue) {
        //         console.log('current row & col: ', row, col);

        //         const above = row > 0 && grid[row - 1][col];
        //         if (above === 1) {
        //             console.log('setting above: ', row - 1, col);
        //             grid[row - 1][col] = ROTTEN;
        //             batch.push({ row: row - 1, col });
        //         }
        //         // if (above === 1) console.log('test');

        //         // console.log(grid[row])
        //         // console.log(col)

        //         const right = col < grid[row].length - 1 && grid[row][col + 1];
        //         if (right === 1) {
        //             console.log('setting right: ', row, col + 1);
        //             grid[row][col + 1] = ROTTEN;
        //             batch.push({ row, col: col + 1 });
        //         }
        //         // if (right === 1) console.log('test 2');

        //         const bottom = row < grid.length - 1 && grid[row + 1][col];
        //         if (bottom === 1) {
        //             console.log('setting bottom: ', row + 1, col);
        //             grid[row + 1][col] = ROTTEN;
        //             batch.push({ row: row + 1, col });
        //         }

        //         const left = col > 0 && grid[row][col - 1];
        //         // console.log('left: ', col > 0, grid[row][col - 1])

        //         if (left === 1 ) {
        //             console.log('setting left: ', row, col - 1);
        //             grid[row][col - 1] = ROTTEN;
        //             batch.push({ row, col: col - 1 });
        //         }
        //     }

        //     console.log('batch: ', batch);
        //     console.log('setting new queue');

        //     queue = batch;

        //     minutes++;
        // }
        



        // const above = row > 0 && grid[row - 1][col];
                // if (above === 1) {
                //     console.log('setting above: ', row - 1, col);
                //     queue.push({ row: row - 1, col });
                //     fresh--;
                // }

                // const right = col < grid[row].length - 1 && grid[row][col + 1];
                // if (right === 1) {
                //     console.log('setting right: ', row, col + 1);
                //     queue.push({ row, col: col + 1 });
                //     fresh--;
                // }

                // const bottom = row < grid.length - 1 && grid[row + 1][col];
                // if (bottom === 1) {
                //     console.log('setting bottom: ', row + 1, col);
                //     queue.push({ row: row + 1, col });
                //     fresh--;
                // }

                // const left = col > 0 && grid[row][col - 1];
                // if (left === 1 ) {
                //     console.log('setting left: ', row, col - 1);
                //     queue.push({ row, col: col - 1 });
                //     fresh--;
                // }