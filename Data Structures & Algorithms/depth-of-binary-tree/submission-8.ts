/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

type NodeLike = {
    val: Number;
    left: NodeLike;
    right: NodeLike;
}

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root: NodeLike | null): number {
        let maxDepth = 0;

        function dfs(node: NodeLike | null, currentDepth: number) {
            if (!node) {
                return;
            }

            currentDepth++;
            maxDepth = Math.max(maxDepth, currentDepth);

            dfs(node.left, currentDepth);
            dfs(node.right, currentDepth);
        }

        dfs(root, 0);

        return maxDepth;
    }
}
