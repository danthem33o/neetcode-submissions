class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        const map: Map<number, number[]> = new Map();
        const indegree = new Array(numCourses).fill(0);
        
        for (const [courseA, courseB] of prerequisites) {
            indegree[courseA]++;
            
            const mappedValue = map.get(courseB)
            if (mappedValue) {
                map.set(courseB, [...mappedValue, courseA]);
            } else {
                map.set(courseB, [courseA]);
            }
        }

        // Add all courses that don't have any indegrees to the queue. 
        // These will be processed in order and decrement the indegrees of courses that 
        // require them. 
        // Once a course gets an indegree of 0, then it can be added to the queue. 
        const queue: number[] = [];
        for (let i = 0; i < numCourses; i++) {
            if (indegree[i] === 0) {
                queue.push(i);
            }
        }


        // If queue is still empty, then return false. We should have at least 1 course. If it's empty
        // then this hints at a cycle of no courses in the prerequisites. 
        if (queue.length === 0) return false;

        // Start processing the queue. We do FIFO, taking the courses in the order in which they are added.
        // const order: number[] = [];
        const tracked = [];
        while (queue.length > 0) {
            const index = queue.shift();
            tracked.push(index);

            const test = map.get(index) || [];
            for (const u of test) {
                indegree[u]--;
                if (indegree[u] === 0) {
                    queue.push(u);
                }
            }
        }

        return tracked.length === numCourses;
    }
}
