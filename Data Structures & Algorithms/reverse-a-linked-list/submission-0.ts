type Node = ListNode | null
class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */


    reverseList(head: Node): Node {
        // The part already reversed. Empty at the start, and it
        // becomes the `next` of the old head (the new tail).
        let prevPointer: Node = null

        // The node we are working on right now.
        let currPointer: Node = head

        // Visit every node once.
        while (currPointer !== null) {
            // 1. Save the next node, or we lose the rest of the list
            //    when we overwrite `next`.
            const orgNext: Node = currPointer.next

            // 2. Flip the arrow to point backwards.
            currPointer.next = prevPointer

            // 3. The current node is now the front of the reversed part.
            prevPointer = currPointer

            // 4. Move on to the saved next node.
            currPointer = orgNext
        }

        // `currPointer` ran off the end, so `prevPointer` is the last
        // node visited: the head of the reversed list.
        return prevPointer
    }
}