class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const result = []
        const sortedNums = nums.sort((a, b) => a - b)
        for (let i = 0; i < nums.length; i++) {
            const currentNum = sortedNums[i]
            // skip the iteration when a duplicate number is encountered
            if (i > 0 && currentNum === sortedNums[i - 1]) continue
            let rightIdx = sortedNums.length - 1
            let leftIdx = i + 1
            const remainingSum = 0 - currentNum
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
                    while (sortedNums[leftIdx] === sortedNums[leftIdx - 1]) leftIdx++
                    // move currSum closer to remainingSum by moving the pointers 
                } else if (currSum > remainingSum) {
                    rightIdx--
                } else if (currSum < remainingSum) {
                    leftIdx++
                }
            }
        }
        return result
    }
}
