class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const sorted = nums.sort((a, b) => a - b)
        const result = []
        for (let i = 0; i < sorted.length; i++) {
            if (i > 0 && sorted[i] === sorted[i - 1]) continue // skip repeated first number

            const currentNum = sorted[i]
            const remainingSum = 0 - currentNum
            let rightIdx = sorted.length - 1
            let leftIdx = i + 1 
            while (leftIdx < rightIdx) {
                const currSum = sorted[leftIdx] + sorted[rightIdx]
                if (currSum > remainingSum) {
                    rightIdx--
                } else if (currSum < remainingSum) {
                    leftIdx++
                } else {
                    result.push([currentNum, sorted[leftIdx], sorted[rightIdx]]) 
                    leftIdx++ 
                    rightIdx-- // NEW
                    // skip repeated second number
                    while (leftIdx < rightIdx && sorted[leftIdx] === sorted[leftIdx - 1]) leftIdx++
                }
            }
        }
        return result
    }
}