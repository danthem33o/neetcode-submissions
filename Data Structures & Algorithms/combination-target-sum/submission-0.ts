class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums: number[], target: number): number[][] {
        const combosFor = new Map<number, number[][]>();

        for (let amount = 1; amount <= target; amount++) {
            const combos: number[][] = [];

            for (const num of nums) {
                const needed = amount - num;
                if (needed < 0) continue;

                if (needed === 0) {
                    combos.push([num]);
                    continue;
                }

                for (const combo of combosFor.get(needed)!) {
                    if (num >= combo[combo.length - 1]) {   // keeps each combo in order
                        combos.push([...combo, num]);         // a new array every time
                    }
                }
            }

            combosFor.set(amount, combos);
        }

        return combosFor.get(target) ?? [];
    }
}
