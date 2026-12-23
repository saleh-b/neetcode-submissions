class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
           const stack = [];
        // Reverse sorted order by position (index 0)
        // We are sorting the positions in a Reversed order 
        // becouse the car behind can never pass the car ahead
        const sortedPairs = position
            .map((p, i) => [p, speed[i]])
            .sort((a, b) => b[0] - a[0])

            for (let i = 0; i < sortedPairs.length; i++) {
                const [position, speed] = sortedPairs[i]
                const reachingTime = (target - position) / speed
                stack.push(reachingTime)

//  get the reaching time of the top
                const carAhead = stack[stack.length - 2]
                const carBehind = stack[stack.length - 1]
                if (stack.length >= 2 && carBehind <= carAhead) stack.pop()
            }
            return stack.length
    }
}
