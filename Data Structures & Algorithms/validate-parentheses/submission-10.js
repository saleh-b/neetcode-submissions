class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const closeToOpenChar = {
            ")": "(",
            "]": "[",
            "}": "{"
        }
        const stack = []
        for (const char of s) {
            const isOpening = Boolean(!closeToOpenChar[char])
            if (isOpening) {
                // push opening parantheses to the stack
                stack.push(char)
            } else {
                const stackTop = stack[stack.length-1]
                if (closeToOpenChar[char] === stackTop) {
                    stack.pop()
                } else {
                    // in this case the string of parantheses is not vaild 
                    return false
                }
            }
        }
        // if all the parantheses are closed the stack should be empty at the end
        return stack.length === 0
    }
}
