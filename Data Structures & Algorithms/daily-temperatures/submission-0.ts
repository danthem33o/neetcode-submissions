class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        // [30,38,30,36,35,40,28]
        // [1,4,1,2,1,0,0]

        //  0.   1.  5
        // [30, 38, 40]

        //. 1. 4. 1. 2. 1. 0  0
        // [30,38,30,36,35,40,28]
        // 

        //.    4.    2.    1
        //. 1. 4. 1. 2. 1. 0. 0
        //                     x
        // [30,38,30,36,35,40,28]
        const results = new Array(temperatures.length).fill(0);

        const stack: number[] = [];

        for (let i = 0; i < temperatures.length; i++) {
            while (
                stack.length && 
                temperatures[i] > temperatures[stack[stack.length - 1]]
            ) {
                const waitingDay = stack.pop();
                results[waitingDay] = i - waitingDay;
            }

            stack.push(i);
        }

        return results;
    }
}
