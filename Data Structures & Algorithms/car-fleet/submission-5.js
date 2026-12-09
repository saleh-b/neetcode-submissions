class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const stack = [];
        //index 0 is the position
        const sortedPairs = position
            .map((p, i) => [p, speed[i]])
            .sort((a, b) => b[0] - a[0])
        for (let i = 0; i < sortedPairs.length; i++) {
            const [p, s] = sortedPairs[i];
            const currReachingTime = (target - p) / s;
            stack.push(currReachingTime);
            const carBehindReachTime = stack[stack.length - 1];
            const carAheadReachTime = stack[stack.length - 2];
            if (
                (stack.length >= 2) &&
                (carBehindReachTime <= carAheadReachTime)
            ) stack.pop();

        }
        return stack.length;
    }
}
