class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const stack = []
        const result = new Array(temperatures.length).fill(0)
        for (let i = 0; i < temperatures.length; i++) {
            const currTemp = temperatures[i]
            while (stack.length && temperatures[stack[stack.length - 1]] < currTemp) {
              const waitingColdTempIdx = stack.pop()
               result[waitingColdTempIdx] = i - waitingColdTempIdx
            }
            stack.push(i)
        }
        return result
    }
}
