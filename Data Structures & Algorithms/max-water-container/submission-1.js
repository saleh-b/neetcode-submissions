class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    // Optimal solution with O(n) time and O(1) space
    maxArea(heights) {
        let mostWatherAmount = 0
        let i = 0
        let j = heights.length - 1
        while (i < j) {
            const heightGap = j - i
            const currentHeight = Math.min(heights[i], heights[j])
            const currentAmount = heightGap * currentHeight
            mostWatherAmount = Math.max(mostWatherAmount, currentAmount)
            if (heights[i] < heights[j]) {
                i++
            } else {
                j--
            }
        }
            return mostWatherAmount
    }
}
