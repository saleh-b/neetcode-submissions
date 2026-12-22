// A value that is either a list node or nothing (end of list).
type MaybeNode = ListNode | null

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: MaybeNode): MaybeNode {
        // Base case: stop recursing.
        // `head === null`      -> the list is empty.
        // `head.next === null` -> there is only one node.
        // In both cases the list is already reversed, so return it as is.
        // The empty check must come first, because `null.next` would crash.
        if (head === null || head.next === null) return head

        // Recursive step: reverse everything AFTER the current node.
        // This line pauses the current call until the deeper calls finish.
        // `newHead` is the original last node, and every call passes
        // that same node back up unchanged.
        const newHead = this.reverseList(head.next)

        // `head.next` still points to the node after us, which is now
        // the TAIL of the reversed part. Make that node point back to us.
        head.next.next = head

        // We are now the new tail, so cut our old forward pointer.
        // Without this, the last two nodes would point at each other (a cycle).
        head.next = null

        // Return the head of the reversed list to the caller.
        return newHead
    }
}