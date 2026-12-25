class Solution {
    /**
     * calculate the result of the expression.
     * 
     * operands may be integers or results of other operations.
     * 
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        // any time we see a notation, it applies to the previous 2 values.
        // if there are no previous 2 values, then it is invalid.
        const stack: string[] = [];

        for (const token of tokens) {
            // Process the previous 2. 
            if (
                token === '/' ||
                token === '*' ||
                token === '+' ||
                token === '-'
            ) {
                if (stack.length >= 2) {
                    const num1 = Number.parseInt(stack.pop());
                    const num2 = Number.parseInt(stack.pop());

                    let result = 0;
                    switch (token) {
                        case '*': 
                            result = (num2 * num1)
                            break;
                        case '/':
                            result = Math.trunc(num2 / num1)
                            break;
                        case '+':
                            result = (num2 + num1)
                            break;
                        case '-':
                            result = (num2 - num1)
                            break;
                    }

                    stack.push(result + '');
                }
            } else {
                stack.push(token);
            }
        }

        return Number.parseInt(stack.pop());;
    }
}
