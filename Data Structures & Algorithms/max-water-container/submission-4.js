class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let maxAmount = 0
        let i = 0
        let j = heights.length - 1
        while (i < j) {
            const containerWidth = j - i
            const currentHeight = Math.min(heights[i], heights[j])
            const curentAmount = containerWidth * currentHeight
            maxAmount = Math.max(curentAmount, maxAmount)
            // always move the pointer with smaller height
            if (heights[i] > heights[j]) {
                j--
            } else {
                i++
            }
        }
        return maxAmount
    }
}
