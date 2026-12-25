class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        const map: Map<number, number[]> = new Map();

        // [0, 1], [0, 2], [1, 3]
        // 0 -> 1
        // 0 -> 2
        // 2 -> x // no indegree
        // 1 -> 3
        // 3 -> x // no indegree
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

        console.log('map: ', map);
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

        // [0, 1], [0, 2], [1, 3]

        // Start processing the queue. We do FIFO, taking the courses in the order in which they are added.
        // const order: number[] = [];
        while (queue.length > 0) {
            const index = queue.shift();
            // console.log(index);

            // console.log(map);
            // console.log(map[index]);
            // console.log(Array.isArray( map.get(index)));
            // console.log( map.get(index));

            const test =  map.get(index);
            // console.log(test?.length);

            for (let i = 0; i < test?.length; i++) {
                indegree[test[i]]--;
                if (indegree[test[i]] === 0) {
                    queue.push(test[i]);
                }
            }

            // for (const u of test) {
            //     indegree[u]--;
            //     if (indegree[u] === 0) {
            //         queue.push(u);
            //     }
            // }

            // // get from prereq 
            // const test = prerequisites.find(s => s[1] === index)?.shift();
            // console.log(test);

            // // Find the course, if it exsists, decrement the indegree.
            // // If the new count === 0, add to queue for processing
            // if (test !== null) {
            //     console.log('dec');

            //     indegree[test]--

                
            //     if (indegree[test] === 0) {
            //         console.log('adding');

            //         queue.push(test);
            //     }
            // }
        }

        // console.log('over: ', indegree);

        // return false;

        // If quueue is empty then we have done all courses
        return !indegree.find(s => s !== 0);
    }
}
