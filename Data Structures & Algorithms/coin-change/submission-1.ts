class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins: number[], target: number): number {
        /*
            Each index in the list represents the amount of coins it takes
            to get to i. If i cannot be summed to with the available coins
            we mark it as unreachable, by setting it to infinity.

            Notice that we need to + 1 to the amount. This is to take into
            account the 0 index, which always ensures that 0 is 0.
        */
        const minCoins = new Array(target + 1).fill(Infinity);
        minCoins[0] = 0;

        /*
            We now need to loop through every value up until amount. We will
            work out the total amount of coins it takes to get to each.
            E.g. Coins = [1, 5 10]
            i = 1, amount = 1; i = 7, amount = 3 (5 + 1 + 1)
        */
        for (let amount = 1; amount <= target; amount++) {
            /* 
                For each amount, we need to see if it's possible to sum up
                to it using the coins available to us. If it's impossible, 
                then the value remains infinity. If it is possible, then we
                can use the previous calculated values to find the lowest.
                E.g.
                Coins [1 5 10]; amount = 7; 7 - coin = remainder; 

                Use the remainder value and see if we've figured out the min
                coins it takes to get to it. We can use that then to reach
                our amount. We continue until we get to target.
            */
            for (const coin of coins) {
                // If coin goes past the amount, then we know this coin 
                // cannot be used, and we move onto the next.
                if (coin > amount) continue;

                // Figure out what the remainder is and see if we can use
                // previous memoised results to give use the lowest count
                // here.
                const stillOwed = amount - coin;
                const coinsIfIUseThisCoin = 1 + minCoins[stillOwed];

                // Next we update the memoised results for this amount, so
                // we might use it later.
                minCoins[amount] = Math.min(
                    minCoins[amount], 
                    coinsIfIUseThisCoin);
            }
        }

        return minCoins[target] === Infinity ? -1 : minCoins[target];
    }
}
