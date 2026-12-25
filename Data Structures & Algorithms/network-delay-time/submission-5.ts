type NodeId = number;
type Time = number;

class MinHeap {
    constructor(private heap: [NodeId, Time][] = []) {}

    public push(item: [NodeId, Time], ) {
        this.heap.push(item)
        this.heap.sort((a, b) => {
            const [_, aTime] = a;
            const [__, bTime] = b;

            return aTime - bTime;
        });
    }

    public pop(): number[] {
        return this.heap.shift();
    }

    public length() { return this.heap.length; }
}

class Solution {
    
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number} The min time it takes for all the nodes to receive the signal. -1 
     * if it's impossible for all nodes to receive a signal. 
     */
    networkDelayTime(times: number[][], n: number, k: NodeId): number {
        let minTimeTaken = 0;

        // We keep track of all the nodes and the time taken to reach from root.
        // We initialise with ininity to begin with and then update as we traverse the array.
        const timeNodeMap = new Map<NodeId, Time>();
        for (let i = 1; i < n + 1; i++) {
            if (i === 0) {
                timeNodeMap.set(i, 0);
            } else {
                timeNodeMap.set(i, Infinity);
            }
        }

        // We also keep track of all the nodes that have been visited. This is the settled list
        // and keeps track of the nodes which have the best time found.
        const visited = new Set<NodeId>();

        // Min heap is utilised for the in-progress nodes. These are the nodes which have been 
        // seen but not yet have a best time settled, and therefor cannot be added to the 
        // visited list. We also initialise min heap with the starter node and mark the time
        // as 0.
        const minHeap = new MinHeap();
        minHeap.push([k, 0]);

        while (minHeap.length()) {
            const [nodeId, time] = minHeap.pop();

            // If we've visited this node then we can continue - the shortest length has already
            // been settled.
            if (visited.has(nodeId)) continue;

            // Record the new min time. If we've reached here then it means that we're guaranteed
            // that the current node has found the cheapest path. If it's the final node, then
            // it will ensure that the min time is correct.
            minTimeTaken = time;

            // We add this node to the visited list. That's because we only add a node to the heap
            // if it's ready to be settled. It's shortest value will automatically be added to the
            // top, so popping the heap guarantees the shortest path.
            visited.add(nodeId);

            // We now need to process this node's neighbors. We add the neighbor to the min heap
            // for it to be processed. It will process the smaller of the two costs when we pop
            // it from the heap. The highest of the costs will be dropped by the visited check
            // above.
            // for (const [node, neighbor, cost] of times) {
            for (let i = 0; i < times.length; i++) {
                const [node, neighbor, cost] = times[i];

                if (node !== nodeId) {
                    continue;
                }

                // The cost of the neighbor is the node being processed + the cost of this node to
                // the neighbor. We must factor in the cost from the root, which this node knows
                // from the cost to get to itself. 
                const totalTime = time + cost;

                // We check our current tracked times per node. If we've got a shorter time
                // than the current tracked, we update the push to the heap for processing. 
                // Times start with Infinity, so first pass should always be added.
                if (totalTime < timeNodeMap.get(neighbor )) {
                    timeNodeMap.set(neighbor, totalTime);
                    minHeap.push([neighbor, totalTime]);
                }
            }
        }

        return visited.size === n ? minTimeTaken : -1;
    }
}
