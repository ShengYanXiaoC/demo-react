// 用队列实现栈

// 使用数组（push, shift）模拟队列
// 使用一个队列实现
var MyStack = function () {
  this.queue = [];
};

/**
 * @param {number} x
 * @return {void}
 */
MyStack.prototype.push = function (x) {
  this.queue.push(x);
};

/**
 * Removes the element on the top of the stack and returns that element
 * @return {number}
 */
MyStack.prototype.pop = function () {
  if (!this.queue.length) {
    return undefined;
  }

  let size = this.queue.length;
  while (size-- > 1) {
    let val = this.queue.shift();
    this.queue.push(val);
  }

  return this.queue.shift();
};

/**
 * @return {number}
 */
MyStack.prototype.top = function () {
  let result = this.pop();
  this.queue.push(result);
  return result;
};

/**
 * @return {boolean}
 */
MyStack.prototype.empty = function () {
  return !this.queue.length;
};

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */

// 使用数组（push, shift）模拟队列
// 使用两个队列实现
var MyStack = function () {
  this.queue1 = [];
  this.queue2 = [];
};

/**
 * @param {number} x
 * @return {void}
 */
MyStack.prototype.push = function (x) {
  this.queue1.push(x);
};

/**
 * Removes the element on the top of the stack and returns that element
 * @return {number}
 */
MyStack.prototype.pop = function () {
  // 减少两个队列交换的次数, 只有当queue为空时, 交换两个队列
  if (!this.queue1.length) {
    [this.queue1, this.queue2] = [this.queue2, this.queue1];
  }

  while (this.queue1.length > 1) {
    this.queue2.push(this.queue1.shift());
  }

  return this.queue1.shift();
};

/**
 * @return {number}
 */
MyStack.prototype.top = function () {
  let result = this.pop();
  this.queue1.push(result);
  return result;
};

/**
 * @return {boolean}
 */
MyStack.prototype.empty = function () {
  return !this.queue1.length && !this.queue2.length;
};

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
