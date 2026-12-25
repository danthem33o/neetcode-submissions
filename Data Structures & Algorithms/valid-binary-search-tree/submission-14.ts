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
    val: number;
    left: NodeLike | null;
    right: NodeLike | null;
}

type LowValue = number;
type HighValue = number;

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isValidBST(root: NodeLike | null): boolean {
        // BFS because we want to find out if the binary tree is or isn't valid. 
        // Both ensure that each node is evaluated, but DFS will traverse the entirety of one side 
        // of the tree before another. It is likely quicker doing BFS than DFS.

      
        function bfs(node: NodeLike, low: number, high: number) {
            // If the left subtree's val is < the node's current, then we can add to the heap
            // for further bfs. If it's not, then we can return early and set the 

            if (node.val <= low || node.val >= high) {
                isValid = false;
                return;
            }

            if (node.left !== null) {
                if (node.val <= node.left.val || node.val <= low) {
                    isValid = false;
                }

                heap.push([node.left, low, node.val]);
            }

            if (node.right !== null) {
                if (node.val >= node.right.val || node.val >= high) {
                    isValid = false;
                }

                heap.push([node.right, node.val, high]);
            }
        }

        if (!root) return false;

        // Because we're doing BFS, we need to track nodes to process on a heap.
        const heap: [NodeLike, LowValue, HighValue][] = [];
        heap.push([root, -Infinity, Infinity]);

        let isValid = true;

        while (isValid === true && heap.length) {
            const [node, low, high] = heap.pop();
            bfs(node, low, high);
        }

        return isValid;
    }
}
