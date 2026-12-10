class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums)
        let longestConsecutiveSequence = 0
        for (let i = 0; i < nums.length; i++) {
            const currNum = nums[i]
            const isSeqStart = !set.has(currNum - 1)
            if (isSeqStart) {
                let j = 1
                while (set.has(currNum + j)) j++
                if (j > longestConsecutiveSequence) longestConsecutiveSequence = j
            }
        }
        return longestConsecutiveSequence
    }
}
