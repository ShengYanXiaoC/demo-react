const getMax = (nums) => {
  let max = -Infinity;
  for (const i of nums) {
    if (i > max) {
      max = i;
    }
  }
  return max;
};

// (239)滑动窗口最大值
// custom - 超出时间限制
export const maxSlidingWindow = (nums, k) => {
  let max = [];
  let left = 0;
  let right = k;
  while (right <= nums.length) {
    const slidingWindow = nums.slice(left, right);
    max.push(getMax(slidingWindow));
    left++;
    right++;
  }
  return max;
};

// internet
// 每次窗口移动的时候，调用que.pop(滑动窗口中移除元素的数值)，que.push(滑动窗口添加元素的数值)，然后que.front()就返回我们要的最大值
// 队列没有必要维护窗口里的所有元素，只需要维护有可能成为窗口里最大值的元素就可以了，同时保证队列里的元素数值是由大到小的
// 设计单调队列的时候，pop，和push操作要保持如下规则：
// pop(value)：如果窗口移除的元素value等于单调队列的出口元素，那么队列弹出元素，否则不用任何操作
// push(value)：如果push的元素value大于入口元素的数值，那么就将队列入口的元素弹出，直到push元素的数值小于等于队列入口元素的数值为止
export const maxSlidingWindow1 = (nums, k) => {
  class MyQueue {
    queue;
    constructor() {
      this.queue = [];
    }
    // 如果push的数值大于入口元素的数值，那么就将队列后端的数值弹出，直到push的数值小于等于队列入口元素的数值为止。
    // 这样就保持了队列里的数值是单调从大到小的了
    enqueue(value) {
      let last = this.queue[this.queue.length - 1];
      while (last !== undefined && last < value) {
        this.queue.pop();
        last = this.queue[this.queue.length - 1];
      }
      this.queue.push(value);
    }
    // 每次弹出的时候，比较当前要弹出的数值是否等于队列出口元素的数值，如果相等则弹出。
    // 同时pop之前判断队列当前是否为空。
    dequeue(value) {
      let first = this.queue[0];
      if (first === value) {
        this.queue.shift();
      }
    }
    max() {
      return this.queue[0];
    }
  }

  let queue = new MyQueue();
  let i = 0;
  let j = 0;
  let maxValues = [];
  while (j < k) {
    // 先将前k的元素放进队列
    queue.enqueue(nums[j++]);
  }
  maxValues.push(queue.max()); // maxValues 记录前k的元素的最大值
  while (j < nums.length) {
    queue.dequeue(nums[i]); // 滑动窗口移除最前面元素
    queue.enqueue(nums[j]); // 滑动窗口前加入最后面的元素
    maxValues.push(queue.max()); // 记录对应的最大值
    i++;
    j++;
  }
  return maxValues;
};

// (347)前k个高频元素
// custom - error for case: [4,1,-1,2,-1,2,3]8
export const topKFrequent = (nums, k) => {
  let map = new Map();
  for (const num of nums) {
    if (map.has(num)) {
      map.set(num, map.get(num) + 1);
    } else {
      map.set(num, 1);
    }
  }

  const topK = [];
  for (const key of map.keys()) {
    if (!topK.length) {
      topK.push(key);
    } else if (topK.length < k) {
      let last = topK[topK.length - 1];
      if (map.get(last) < map.get(key)) {
        topK.pop();
        topK.push(key);
        topK.push(last);
      } else {
        topK.push(key);
      }
    } else {
      let last = topK[topK.length - 1];
      if (map.get(last) < map.get(key)) {
        topK.pop();
        topK.push(key);
      }
    }
  }
  return topK;
};

// internet
// 桶排序 - O(n), O(n)
export const topKFrequent1 = (nums, k) => {
  // 第一步：统计每个元素的出现次数
  const cnt = new Map();
  for (const x of nums) {
    cnt.set(x, (cnt.get(x) ?? 0) + 1);
  }
  const maxCnt = Math.max(...cnt.values());

  // 第二步：把出现次数相同的元素，放到同一个桶中
  const buckets = Array.from({ length: maxCnt + 1 }, () => []); // maxCnt + 1: 索引0的位置是没有元素的，所以要多开辟一个位置
  for (const [x, c] of cnt.entries()) {
    buckets[c].push(x); // buckets[c] 存储出现次数为 c 的元素
  }

  // 第三步：倒序遍历 buckets，把出现次数前 k 大的元素加入答案
  const ans = [];
  // 注意题目保证答案唯一，一定会出现某次 push 后 ans.length 恰好等于 k 的情况
  for (let i = maxCnt; i >= 0 && ans.length < k; i--) {
    ans.push(...buckets[i]);
  }
  return ans;
};

// 优先级队列
// js 没有堆 需要自己构造
class Heap {
  constructor(compareFn) {
    this.compareFn = compareFn;
    this.queue = [];
  }

  // 添加
  push(item) {
    // 推入元素
    this.queue.push(item);

    // 上浮
    let index = this.size() - 1; // 记录推入元素下标
    let parent = Math.floor((index - 1) / 2); // 记录父节点下标

    while (parent >= 0 && this.compare(parent, index) > 0) {
      // 注意compare参数顺序
      [this.queue[index], this.queue[parent]] = [
        this.queue[parent],
        this.queue[index],
      ];

      // 更新下标
      index = parent;
      parent = Math.floor((index - 1) / 2);
    }
  }

  // 获取堆顶元素并移除
  pop() {
    // 边界情况，只有一个元素或没有元素应直接弹出
    if (this.size() <= 1) {
      return this.queue.pop();
    }

    // 堆顶元素
    const out = this.queue[0];

    // 移除堆顶元素 填入最后一个元素
    this.queue[0] = this.queue.pop();

    // 下沉
    let index = 0; // 记录下沉元素下标
    let left = 1; // left 是左子节点下标 left + 1 则是右子节点下标
    let searchChild = this.compare(left, left + 1) > 0 ? left + 1 : left;

    while (this.compare(index, searchChild) > 0) {
      // 注意compare参数顺序
      [this.queue[index], this.queue[searchChild]] = [
        this.queue[searchChild],
        this.queue[index],
      ];

      // 更新下标
      index = searchChild;
      left = 2 * index + 1;
      searchChild = this.compare(left, left + 1) > 0 ? left + 1 : left;
    }

    return out;
  }

  size() {
    return this.queue.length;
  }

  // 使用传入的 compareFn 比较两个位置的元素
  compare(index1, index2) {
    // 处理下标越界问题
    if (this.queue[index1] === undefined) return 1;
    if (this.queue[index2] === undefined) return -1;

    return this.compareFn(this.queue[index1], this.queue[index2]);
  }
}

export const topKFrequent3 = function (nums, k) {
  const map = new Map();

  for (const num of nums) {
    map.set(num, (map.get(num) || 0) + 1);
  }

  // 创建小顶堆
  const heap = new Heap((a, b) => a[1] - b[1]);

  // entry 是一个长度为2的数组，0位置存储key，1位置存储value
  for (const entry of map.entries()) {
    heap.push(entry);

    if (heap.size() > k) {
      heap.pop();
    }
  }

  // return heap.queue.map(e => e[0]);

  const res = [];

  for (let i = heap.size() - 1; i >= 0; i--) {
    res[i] = heap.pop()[0];
  }

  return res;
};
