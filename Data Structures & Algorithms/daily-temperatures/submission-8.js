class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
    const result = new Array(temperatures.length).fill(0);
    const stack = [];
    for (let i = 0; i < temperatures.length; i++) {
        if (stack.length === 0) {
            stack.push(i);
            continue;
        }
        while (temperatures[stack[stack.length - 1]] < temperatures[i]) {
            const coldTempIdx = stack.pop();
            result[coldTempIdx] = i - coldTempIdx;
        }
        stack.push(i);
    }
    return result;
}
}
