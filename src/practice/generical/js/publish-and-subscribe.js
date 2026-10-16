// 手动实现发布订阅

class EventEmitter {
  handlers = {};

  // 订阅事件
  on(type, handler, once = false) {
    if (!this.handlers[type]) {
      this.handlers[type] = [];
    }

    if (!this.handlers[type].includes(handler)) {
      this.handlers[type].push(handler);
      handler.once = once;
    }
  }

  // 一次性订阅
  // 注册只执行一次的监听器的方法. 事件第一次触发时, 监听器执行, 然后自动被移除, 后续再触发同一事件不会再执行.
  once(type, handler) {
    this.on(type, handler, true);
  }

  // 取消订阅
  off(type, handler) {
    if (this.handlers[type]) {
      this.handlers[type] = this.handlers[type].filter((h) => {
        return h !== handler;
      });
    }
  }

  // 触发事件
  triger(type) {
    if (this.handlers[type]) {
      this.handlers[type].forEach((handler) => {
        // handler.call(this)
        handler();

        if (handler.once) {
          this.off(type, handler);
        }
      });
    }
  }
}

const ev = new EventEmitter();
function handler1() {
  console.log("handler1");
}
function handler2() {
  console.log("handler2");
}
function handler3() {
  console.log("handler3");
}
ev.on("test", handler1);
ev.on("test", handler2);
// ev.once("test", handler2)
ev.on("test", handler3);
ev.triger("test");
ev.triger("test");
