export function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? 0 : left;
  this.right = right === undefined ? 0 : right;
}

export function TreeNNode(val, children) {
  this.val = val;
  this.children = children;
}

// (144)前序遍历
// 递归遍历
export const preorderTraversal = (root) => {
  if (!root) {
    return [];
  }

  console.log(root.val);
  return [
    root.val,
    ...preorderTraversal(root.left),
    ...preorderTraversal(root.right),
  ];
};

// 迭代遍历
export const preorderTraversal1 = (root) => {
  if (!root) {
    return [];
  }

  let stack = [root];
  let result = [];
  let cur = null;
  while (stack.length) {
    cur = stack.pop();
    result.push(cur.val); // 中
    // 由于栈是先进后出,需要先push右节点, 再push左节点,才能先将左节点的值放入result数组中
    cur.right && stack.push(cur.right); // 右(空节点不入栈)
    cur.left && stack.push(cur.left); // 左(空节点不入栈)
  }

  return result;
};

// (145)后序遍历
// 递归遍历
export const postorderTraversal = (root) => {
  if (!root) {
    return [];
  }

  return [
    ...postorderTraversal(root.left),
    ...postorderTraversal(root.right),
    root.val,
  ];
};

// 迭代遍历
export const postorderTraversal1 = (root) => {
  if (!root) {
    return [];
  }

  // 前序: 中左右 -> 中右左 -> reverse -> 左右中(后序)
  let stack = [root];
  let result = [];
  let cur = null;
  while (stack.length) {
    cur = stack.pop();
    result.push(cur.val); // 中
    // 相对于前序遍历, 这更改一下入栈顺序
    cur.left && stack.push(cur.left); // 左(空节点不入栈)
    cur.right && stack.push(cur.right); // 右(空节点不入栈)
  }

  return result.reverse();
};

// (94)中序遍历
// 递归遍历
export const inorderTraversal = (root) => {
  if (!root) {
    return [];
  }

  return [
    ...inorderTraversal(root.left),
    root.val,
    ...inorderTraversal(root.right),
  ];
};

// 迭代遍历
export const inorderTraversal1 = (root) => {
  if (!root) {
    return [];
  }

  let stack = [];
  let result = [];
  let cur = root;
  while (stack.length || cur) {
    if (cur) {
      //指针来访问节点, 访问到最底层
      stack.push(cur); // 将访问过的节点放入栈
      // 左
      cur = cur.left;
    } else {
      // 弹出 中
      // 从栈里弹出的数据，就是要处理的数据（放进result数组里的数据）
      cur = stack.pop();
      result.push(cur.val);
      // 右
      cur = cur.right;
    }
  }

  return result;
};

// 层序遍历
// (102)二叉树的层序遍历: 给你二叉树的根节点 root ，返回其节点值的 层序遍历
export const levelOrder = (root) => {
  if (!root) {
    return [];
  }

  let queue = [root];
  let result = [];
  while (queue.length) {
    let len = queue.length; // 记录当前层级节点数 -> 控制队列里弹出的节点数量
    let curResult = []; // 存放每一层的节点
    let cur = null;
    // 这里一定要使用固定大小length, 不要使用queue.length, 因为queue.length是不断变化的
    while (len--) {
      cur = queue.shift();
      curResult.push(cur.val);
      // 存放当前层下一层的节点
      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
    // 把每一层的结果放到result数组里
    result.push(curResult);
  }

  return result;
};

// (107)二叉树的层序遍历 II: 给你二叉树的根节点 root ，返回其节点值 自底向上的层序遍历
export const levelOrderBottom = (root) => {
  // return levelOrder(root).reverse()
  if (!root) {
    return [];
  }

  let queue = [root];
  let result = [];
  while (queue.length) {
    let len = queue.length; // 记录当前层级节点数 -> 控制队列里弹出的节点数量
    let curResult = []; // 存放每一层的节点
    let cur = null;
    // 这里一定要使用固定大小length, 不要使用queue.length, 因为queue.length是不断变化的
    while (len--) {
      cur = queue.shift();
      curResult.push(cur.val);
      // 存放当前层下一层的节点
      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
    // !!!从数组前头插入值, 避免最后反转数组, 减少运算时间
    result.unshift(curResult);
  }

  return result;
};

// (199)二叉树的右视图: 按照从顶部到底部的顺序，返回从右侧所能看到的节点值
export const rightSideView = (root) => {
  if (!root) {
    return [];
  }

  let queue = [root];
  let result = [];
  while (queue.length) {
    let len = queue.length; // 记录当前层级节点数 -> 控制队列里弹出的节点数量
    let cur = null;
    while (len--) {
      cur = queue.shift();
      // !!! length长度为 0 时表明到了层级最后一个元素
      if (!len) {
        result.push(cur.val);
      }
      // 存放当前层下一层的节点
      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
  }

  return result;
};

// (637) 二叉树的层平均值: 以数组的形式返回每一层节点的平均值
export const averageOfLevels = (root) => {
  if (!root) {
    return [];
  }

  let queue = [root];
  let result = [];
  while (queue.length) {
    // 每一层节点个数
    let len = queue.length;
    let lenLevel = queue.length;
    let curSum = 0; // 记录每一层的和
    let cur = null;
    while (lenLevel--) {
      cur = queue.shift();
      curSum += cur.val;
      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
    result.push(curSum / len); // 求平均值
  }

  return result;
};

// (429)N 叉树的层序遍历: 给定一个 N 叉树，返回其节点值的层序遍历
// 模版题, 只不过一个节点有多个孩子
export const nLevelOrder = (root) => {
  if (!root) {
    return [];
  }

  let queue = [root];
  let result = [];
  while (queue.length) {
    let len = queue.length;
    let curResult = [];
    let cur = null;
    while (len--) {
      cur = queue.shift();
      curResult.push(cur.val);
      if (cur.children && cur.children.length) {
        for (let child of cur.children) {
          queue.push(child);
        }
      }
    }
    result.push(curResult);
  }

  return result;
};

// (515)在每个树行中找最大值: 找出该二叉树中每一层的最大值
// 层序遍历, 取每一层的最大值
export const largestValues = (root) => {
  if (!root) {
    return [];
  }

  let queue = [root];
  let result = [];
  while (queue.length) {
    let len = queue.length;
    let maxVal = -Infinity;
    let cur = null;
    while (len--) {
      cur = queue.shift();
      maxVal = Math.max(maxVal, cur.val); // 在当前层中找到最大值
      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
    result.push(maxVal);
  }

  return result;
};

// (116)填充每个节点的下一个右侧节点指针
// 给定一个 完美二叉树 ，其所有叶子节点都在同一层，每个父节点都有两个子节点。二叉树定义如下：
// struct Node {
//   int val;
//   Node *left;
//   Node *right;
//   Node *next;
// }
// 填充它的每个 next 指针，让这个指针指向其下一个右侧节点。如果找不到下一个右侧节点，则将 next 指针设置为 NULL
// 初始状态下，所有 next 指针都被设置为 NULL
export const connect = (root) => {
  if (!root) {
    return root;
  }

  let queue = [root];
  while (queue.length) {
    let len = queue.length;
    for (let i = 0; i < len; i++) {
      let cur = queue.shift();
      // !!!
      if (i < len - 1) {
        cur.next = queue[0];
      }
      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
  }
  return root;
};
// 层序遍历，只不过在单层遍历的时候记录一下本层的头部节点，然后在遍历的时候让前一个节点指向本节点

// (117)填充每个节点的下一个右侧节点指针 II: 填充它的每个 next 指针，让这个指针指向其下一个右侧节点。如果找不到下一个右侧节点，则将 next 指针设置为 NULL
// 初始状态下，所有 next 指针都被设置为 NULL
export const connect1 = (root) => {
  return connect(root);
};

// (104)二叉树的最大深度
// 二叉树的 最大深度 是指从根节点到最远叶子节点(没有子节点的节点)的最长路径上的节点数
// 二叉树的最大深度就是二叉树的层数
export const maxDepth = (root) => {
  if (!root) {
    return 0;
  }

  let queue = [root];
  let max = 0;
  while (queue.length) {
    max++;
    let len = queue.length;
    let cur = null;
    while (len--) {
      cur = queue.shift();
      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
  }

  return max;
};

// (111)二叉树的最小深度
// 最小深度是从根节点到最近叶子节点的最短路径上的节点数量。
// 需要注意的是，只有当左右孩子都为空的时候，才说明遍历的最低点了. 如果其中一个孩子为空则不是最低点
export const minDepth = (root) => {
  if (!root) {
    return 0;
  }

  let queue = [root];
  let min = 0;
  while (queue.length) {
    min++;
    let len = queue.length;
    let cur = null;
    while (len--) {
      cur = queue.shift();
      /// !!!
      if (!cur.left && !cur.right) {
        return min;
      }

      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
  }

  return min;
};
