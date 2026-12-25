class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        // true if:
        // open bracken is closed by same type 
        // open brackets are closed in order
        // every close has a corresponding open

        // [ {{[[  ]
        // ]
        //.pop() [

        // ....
        // {{[[ ]]}}

        const expectedCharMap = {
            ']': '[',
            '}': '{',
            ')': '(',
        }

        const stack: string[] = [];
        for (const char of s) {
            // console.log('curr: ', char);

            if (char === '[' || char === '{' || char === '(') {
                // console.log('adding to stack: ', char);
                stack.push(char);
            } else {
                // console.log('popping for: ', char);

                const lastClosing = stack.pop();
                // console.log('popped: ', lastClosing);
                const expected = expectedCharMap[char];
                // console.log('expected: ', expected);

                if (lastClosing !== expected) {
                    return false;
                }
            }
        }

        if (stack.length) return false;

        return true;
    }
}
