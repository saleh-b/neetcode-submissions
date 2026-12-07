class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const n = temperatures.length
        const result = new Array(n).fill(0) // everyone starts with 0
        const stack = [] // indexeds of days still waiting for a warmer day
      for (let i = 0; i < n; i++) {
            const currTemp = temperatures[i]
            const stackTop = stack[stack.length - 1]
            // is today warmer than the newest waiting day (stack top)? Answer it, repeat.
            while (
                stack.length &&
                currTemp > temperatures[stack[stack.length - 1]]
            ) {
                const prevIndex = stack.pop()
                result[prevIndex] = i - prevIndex
            }
            // today now waits for its own warmer day
            stack.push(i)
        }
        return result
    }
}
