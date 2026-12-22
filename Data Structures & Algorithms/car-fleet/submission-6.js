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
        // becouse the car behind can never pas the car ahead
        const sortedPairs = position
            .map((p, i) => [p, speed[i]])
            .sort((a, b) => b[0] - a[0])

        for (let i = 0; i < sortedPairs.length; i++) {
            const [position, speed] = sortedPairs[i]
            const reachTime = (target - position) / speed
            stack.push(reachTime);
            // stack.length - 1 is the car behind becouse
            // we sorted the positions in reversed order
            const carAheadReachTime = stack[stack.length - 2];
            const carBehindReachTime = stack[stack.length - 1];
            // we are using <= becouse 
            // if the cars reach the destination at the same time it is also a car fleet
            // and we should have at least 2 elements in the stack before starting popping
            if (stack.length >= 2 && carBehindReachTime <= carAheadReachTime) stack.pop()
        }
            // what is left in the stack will represent the count of the car fleets
            return stack.length
    }
}
