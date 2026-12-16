class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const stack = []
        // initially filll the result array with 0 becouse if a day does not have hotter day after it its position should hold 0 in the result array
        const result = new Array(temperatures.length).fill(0)
        for (let i = 0; i < temperatures.length; i++) {
            const currentTemp = temperatures[i]
            // ask if the current days temperature is hotter than the temperature of the waiting day in the top of the stack
            while (stack.length && temperatures[stack[stack.length - 1]] < currentTemp) {
                const waitingTempDayIndex = stack.pop()
                // substracting the waiting days index will give us the number of days the colder day had to wait for a hotter day
                result[waitingTempDayIndex] = i - waitingTempDayIndex
            }
            // the stack will keep the days that are waiting for a hotter day 
            // store the index of days in the stack, you can access the temperature itself from the array input
            stack.push(i)   
        }
        return result
    }
}
