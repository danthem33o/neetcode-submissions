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
        // check for cycles
        let maxDepth = 0;

        const seen = new Set<Number>();

        function dfs(node: NodeLike | null, currentDepth: number) {
            if (!node) {
                console.log('skipping: ', node?.val);

                return;
            }

            console.log('processing: ', node.val);
            console.log('currentDepth: ', currentDepth);

            seen.add(node.val);
            currentDepth++;
            maxDepth = Math.max(maxDepth, currentDepth);
            console.log('max: ', maxDepth, currentDepth);


            dfs(node.left, currentDepth);
            dfs(node.right, currentDepth);
        }

        if (root) {
            // dfs(root.left, 1);
            // dfs(root.right, 1);
            dfs(root, 0);
        }

        return maxDepth;
    }
}
