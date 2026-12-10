class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = [];
        const operators = {
            '+': (a, b) => a + b,
            '-': (a, b) => a - b,
            '*': (a, b) => a * b,
            '/': (a, b) => Math.trunc(a / b),
        };
        for (let i = 0; i < tokens.length; i++) {
            const currChar = tokens[i];
            const operator = operators[currChar];
            // push to the stack if not an operator
            if (!Boolean(operator)) {
                stack.push(Number(currChar));
            } else if (stack.length >= 2) {
                const firstVal = stack.pop();
                const secondVal = stack.pop();
                const opsResult = operator(secondVal, firstVal);
                stack.push(Number(opsResult));
            }
        }
        return stack.pop();
    }
}
