class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const expectedCharMap = {
            ']': '[',
            '}': '{',
            ')': '(',
        };

        const stack: string[] = [];
        for (const char of s) {
            if (char === '[' || char === '{' || char === '(') {
                stack.push(char);
            } else {
                const lastClosing = stack.pop();
                const expected = expectedCharMap[char];

                if (lastClosing !== expected) {
                    return false;
                }
            }
        }

        if (stack.length) return false;

        return true;
    }
}
