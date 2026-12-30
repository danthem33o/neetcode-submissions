/**
 * Definition of Interval:
 * class Interval  {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class MinHeap {
  private items: Interval[] = [];

  get size(): number { return this.items.length; }
  peek(): Interval { return this.items[0]; }

  push(value: Interval): void {
    this.items.push(value);
    let i = this.items.length - 1;
    while (i > 0) {                                   // bubble up
      const parent = Math.floor((i - 1) / 2);
      if (this.items[parent].end <= this.items[i].end) break;
      [this.items[parent], this.items[i]] = [this.items[i], this.items[parent]];
      i = parent;
    }
  }

  pop(): Interval {
    const top = this.items[0];
    const last = this.items.pop()!;
    if (this.items.length === 0) return top;
    this.items[0] = last;
    let i = 0;
    while (true) {                                    // sink down
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;
      if (left < this.items.length && this.items[left].end < this.items[smallest].end) smallest = left;
      if (right < this.items.length && this.items[right].end < this.items[smallest].end) smallest = right;
      if (smallest === i) break;
      [this.items[smallest], this.items[i]] = [this.items[i], this.items[smallest]];
      i = smallest;
    }
    return top;
  }
}

class Solution {
    /**
     * @param {Interval[]} intervals
     * @return {number}
     */
    minMeetingRooms(intervals: Interval[]): number {
        intervals.sort((a, b) => a.start - b.start)


        const queue = new MinHeap();
        let count = 0;
        for (const interval of intervals) {
            // Am I still overlapping? If not, the other room is free now
            while (queue.size > 0 && interval.start >= queue.peek().end) {
                queue.pop();
            }

            queue.push(interval);
            
            count = Math.max(count, queue.size);
        }

        return count;
    }
}
