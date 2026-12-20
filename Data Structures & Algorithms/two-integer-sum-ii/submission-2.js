class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let leftPointer = 0
        let rightPointer = numbers.length - 1
        while (leftPointer < rightPointer) {
            const currentSum = numbers[leftPointer] + numbers[rightPointer]
            if (currentSum > target) rightPointer--
            if (currentSum < target) leftPointer++
            if (currentSum === target) {
                // Return the indices (1-indexed) of two numbers
                return [leftPointer + 1, rightPointer + 1]
            }
        }
    }
}
