class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    // Time complexity O(n log n) + O(n * n) = O(n^2)
    // Memory complexity O(n) depending on the sorting implementation
    threeSum(nums) {
        const sortedNums = nums.sort((a, b) => a - b)
        const result = []
        for (let i = 0; i < sortedNums.length; i++) {
            // skip the duplicates
            const currentNum = sortedNums[i]
            if (i > 0 && currentNum === sortedNums[i - 1]) continue
            const remainingSum = 0 - currentNum
            let rightIdx = sortedNums.length - 1
            let leftIdx = i + 1
            while (leftIdx < rightIdx) {
                const currSum = sortedNums[leftIdx] + sortedNums[rightIdx]
                if (currSum === remainingSum) {
                    result.push([
                        sortedNums[rightIdx],
                        sortedNums[leftIdx],
                        currentNum
                    ])
                    leftIdx++   
                    rightIdx--  
                    // Skip duplicate second elements
                    while (leftIdx < rightIdx && sortedNums[leftIdx] === sortedNums[leftIdx - 1]) {
                        leftIdx++
                    }
                } else if (currSum < remainingSum) {
                    leftIdx++
                } else if (currSum > remainingSum) {
                    rightIdx--
                }
            }
        }
        return result
    }
}