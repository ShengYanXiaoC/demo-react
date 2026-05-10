// (226)翻转二叉树
// 层序遍历
export const invertTree = (root) => {
  if (!root) {
    return root;
  }

  let queue = [root];
  while (queue.length) {
    let len = queue.length;
    let cur = null;
    while (len--) {
      cur = queue.shift();
      if (cur) {
        [cur.right, cur.left] = [cur.left, cur.right];
      }
      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
  }

  return root;
};

// 前序遍历(递归)
export const invertTree1 = (root) => {
  if (!root) {
    return root;
  }

  [root.right, root.left] = [root.left, root.right];
  invertTree1(root.left);
  invertTree1(root.right);

  return root;
};

// (101)对称二叉树
// 对称二叉树要比较的是根节点的左子树与右子树是不是相互翻转的
// (后序遍历)遍历两棵树, 比较内侧和外侧节点

// 确定递归函数的参数和返回值
const compare = function (leftNode, rightNode) {
  // 确定终止条件
  if (!leftNode && !rightNode) {
    return true;
  }

  if (
    (!leftNode && rightNode) ||
    (leftNode && !rightNode) ||
    leftNode.val !== rightNode.val
  ) {
    return false;
  }

  // 确定单层递归的逻辑
  // 此时就是：左右节点都不为空，且数值相同的情况
  // 此时才做递归，做下一层的判断
  let outside = compare(leftNode.left, rightNode.right);
  let inside = compare(leftNode.right, rightNode.left);

  return outside && inside;
};

// 递归遍历
export const isSymmetric = (root) => {
  return compare(root.left, root.right);
};

// 迭代遍历
// 栈(对称匹配)
export const isSymmetric1 = (root) => {
  if (!root) {
    return true;
  }

  let stack = [root.left, root.right];
  while (stack.length) {
    // 栈结构, 先弹出的是“右节点”
    let right = stack.pop();
    let left = stack.pop();
    if (!left && !right) {
      continue;
    }

    if (!left || !right || left.val !== right.val) {
      return false;
    }

    stack.push(left.left);
    stack.push(right.right);
    stack.push(left.right);
    stack.push(right.left);
  }

  return true;
};

// (104)二叉树的最大深度
// 深度: 任意一个节点到根节点的距离; 高度: 任意一个节点到叶子节点的距离
// 叶子节点: 没有子节点的节点
// 根节点的高度就是二叉树的最大深度
// 后序遍历
export const maxDepth = (root) => {
  if (!root) {
    return 0;
  }

  let leftH = maxDepth(root.left); // 左
  let rightH = maxDepth(root.right); // 右

  return 1 + Math.max(leftH, rightH); // 中
};

// (559)N 叉树的最大深度
// 递归遍历
export const maxDepthN = (root) => {
  if (!root) {
    return 0;
  }

  let depth = 0;
  for (const child of root.children) {
    depth = Math.max(depth, maxDepthN(child));
  }
  return depth + 1;
};

// 层序遍历
export const maxDepthN1 = (root) => {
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
      for (let child of cur.children) {
        child && queue.push(child);
      }
    }
  }
  return max;
};

/// (111)二叉树的最小深度
// 求二叉树的最小深度和求二叉树的最大深度的差别主要在于处理左右孩子不为空的逻辑
// 后序遍历
export const minDepth = (root) => {
  if (!root) {
    return 0;
  }

  let leftH = minDepth(root.left);
  let rightH = minDepth(root.right);

  // 题目中说的是：最小深度是从根节点到最近叶子节点的最短路径上的节点数量。注意是叶子节点。
  // 什么是叶子节点，左右孩子都为空的节点才是叶子节点！
  // 当一个左子树为空，右不为空，这时并不是最低点
  if (!root.left && root.right) {
    return 1 + rightH;
  }
  // 当一个右子树为空，左不为空，这时并不是最低点
  if (root.left && !root.right) {
    return 1 + leftH;
  }
  return 1 + Math.min(leftH, rightH);
};

// (222)完全二叉树的节点个数
// custom - 前序遍历 (O(n))
var countNodes = function (root) {
  if (!root) {
    return 0;
  }

  let stack = [root];
  let count = 0;
  while (stack.length) {
    count++;
    let cur = stack.pop();
    cur.left && stack.push(cur.left);
    cur.right && stack.push(cur.right);
  }

  return count;
};

// 利用完全二叉树的特点 - O(logn)
var countNodes = function (root) {
  if (!root) {
    return 0;
  }

  let left = root.left;
  let right = root.right;
  let leftDepth = 0;
  let rightDepth = 0;
  while (left) {
    // 求左子树深度
    left = left.left;
    leftDepth++;
  }
  while (right) {
    // 求右子树深度
    right = right.right;
    rightDepth++;
  }
  if (leftDepth === rightDepth) {
    return Math.pow(2, leftDepth + 1) - 1;
  }

  return countNodes(root.left) + countNodes(root.right) + 1;
};

// (110)平衡二叉树 - 给定一个二叉树，判断它是否是 平衡二叉树
// 一棵高度平衡二叉树定义为：一个二叉树每个节点 的左右两个子树的高度差的绝对值不超过1
var isBalanced = function (root) {
  // 1.明确递归函数的参数和返回值
  // -1 表示已经不是平衡二叉树了，否则返回值是以该节点为根节点树的高度
  const getHeight = function (node) {
    // 2.明确终止条件
    if (!node) {
      return 0;
    }

    // 3.明确单层递归的逻辑
    // 分别求出其左右子树的高度，然后如果差值小于等于1，则返回当前二叉树的高度，否则返回-1，表示已经不是二叉平衡树了
    // 左
    let leftH = getHeight(node.left);
    if (leftH === -1) {
      return -1;
    }

    // 右
    let rightH = getHeight(node.right);
    if (rightH === -1) {
      return -1;
    }

    // 中
    if (Math.abs(leftH - rightH) > 1) {
      return -1;
    }

    return 1 + Math.max(leftH, rightH); // 以当前节点为根节点的树的最大高度
  };

  return getHeight(root) !== -1;
};

// (257)二叉树的所有路径
var binaryTreePaths = function (root) {
  if (!root) {
    return [];
  }

  let paths = [];
  const getPath = function (node, path) {
    if (!node) {
      return "";
    }

    path += node.val;
    if (!node.left && !node.right) {
      // 当前节点是叶子节点
      paths.push(path); // 把路径加入到答案中
    } else {
      path += "->"; // 当前节点不是叶子节点，继续递归遍历
      getPath(node.left, path);
      getPath(node.right, path);
    }
  };

  getPath(root, "");
  return paths;
};

// (404)左叶子之和
// custom
var sumOfLeftLeaves = function (root) {
  let sum = 0;
  const getSum = function (node, isLeft) {
    if (!node) {
      return sum;
    }

    if (isLeft && !node.left && !node.right) {
      // 叶子节点 && 左叶子
      return (sum += node.val);
    }

    node.left && getSum(node.left, true);
    node.right && getSum(node.right, false);
  };

  getSum(root, false);
  return sum;
};

// 通过节点的父节点来判断其左孩子是不是左叶子
var sumOfLeftLeaves = function (root) {
  //采用后序遍历 递归遍历
  // 1. 确定递归函数参数
  const nodesSum = function (node) {
    // 2. 确定终止条件
    if (node === null) {
      return 0;
    }
    let leftValue = nodesSum(node.left);
    let rightValue = nodesSum(node.right);
    // 3. 单层递归逻辑
    let midValue = 0;
    if (node.left && node.left.left === null && node.left.right === null) {
      midValue = node.left.val;
    }
    let sum = midValue + leftValue + rightValue;
    return sum;
  };
  return nodesSum(root);
};

// (513)找树左下角的值 - 二叉树的 最底层 最左边 节点的值
var findBottomLeftValue = function (root) {
  if (!root) {
    return root.val;
  }

  let queue = [root];
  let leftVal = root.val;
  while (queue.length) {
    let len = queue.length;
    let cur = null;
    let curLeft = null;
    while (len--) {
      cur = queue.shift();

      if (curLeft === null) {
        if (cur.left) {
          curLeft = cur.left.val;
        } else if (!cur.left && cur.right) {
          curLeft = cur.right.val;
        }
      }

      if (!len && curLeft !== null) {
        leftVal = curLeft;
      }

      cur.left && queue.push(cur.left);
      cur.right && queue.push(cur.right);
    }
  }

  return leftVal;
};

// (题解)从右到左层序遍历
var findBottomLeftValue = function (root) {
  if (!root) {
    return root.val;
  }

  let queue = [root];
  let leftVal = root.val;
  while (queue.length) {
    const cur = queue.shift();
    cur.right && queue.push(cur.right);
    cur.left && queue.push(cur.left);

    leftVal = cur.val;
  }

  return leftVal;
};

// 递归遍历 前序遍历 找到最大深度的叶子节点即可
var findBottomLeftValue = function (root) {
  if (!root) {
    return root.val;
  }

  let maxDepth = 1; // 记录最大深度
  let leftVal = root.val; // 最大深度最左节点的数值
  const getLeftValue = function (node, depth) {
    if (!node.left && !node.right && depth > maxDepth) {
      maxDepth = depth;
      leftVal = node.val;
      return leftVal;
    }

    node.left && getLeftValue(node.left, depth + 1); // 隐藏着回溯
    node.right && getLeftValue(node.right, depth + 1); // 隐藏着回溯
  };
  getLeftValue(root, 1);

  return leftVal;
};

// (112)路径总和
// custom
var hasPathSum = function (root, targetSum) {
  if (!root) {
    return false;
  }

  let hasTarget = false;
  const getPathSum = function (node, sum) {
    if (!node) {
      return false;
    }

    sum += node.val;
    if (!node.left && !node.right && sum === targetSum) {
      hasTarget = true;
    } else {
      node.left && getPathSum(node.left, sum);
      node.right && getPathSum(node.right, sum);
    }
  };

  getPathSum(root, 0);
  return hasTarget;
};

// 题解
// 从 targetSum 开始，不断地减去路径上的节点值，如果走到叶子节点发现 targetSum=0，就说明我们找到了一条符合题目要求的路径
// 这样「倒着减小」可以让我们直接递归调用 hasPathSum
var hasPathSum = function (root, targetSum) {
  if (!root) {
    return false;
  }

  targetSum -= root.val;
  if (!root.left && !root.right) {
    return targetSum === 0;
  }

  return hasPathSum(root.left, targetSum) || hasPathSum(root.right, targetSum);
};

// 递归函数什么时候需要返回值？什么时候不需要返回值？这里总结如下三点：
// 如果需要搜索整棵二叉树且不用处理递归返回值，递归函数就不要返回值。（这种情况就是本文下半部分介绍的113.路径总和ii）
// 如果需要搜索整棵二叉树且需要处理递归返回值，递归函数就需要返回值。 （这种情况我们在236. 二叉树的最近公共祖先 (opens new window)中介绍）
// 如果要搜索其中一条符合条件的路径，那么递归一定需要返回值，因为遇到符合条件的路径了就要及时返回。（112.路径总和 的情况）

// (113)路径之和II
// (题解)在递归的同时，额外维护从根到当前节点的元素和 s。此外，在递归函数外部维护一个 path 列表，记录从根到当前节点路径上的所有节点。
// 递归逻辑：
// 如果当前节点是空节点，直接返回。
// 把当前节点加入 path，同时把 s 增加当前节点值。
// 如果当前节点是叶子节点且 s=targetSum，那么把路径 path 加入答案。也可以在一开始递归的时候传入 left=targetSum，在递归过程中不断地把 left 减去节点值。递归到叶节点的时候，如果发现 left=0，那么把路径 path 加入答案。
// 否则，继续递归左右子树。
// 在递归返回之前，把我们在递归开头加入的节点，也就是当前 path 的最后一个节点，从 path 中去掉（恢复现场）。为什么要写这行代码？当我们递归完左子树，要递归右子树之前，path 中还保留着左子树的节点。如果不及时去掉，会导致最终加到答案中的 path，既包含左子树的节点，又包含右子树的节点，这连「路径」都算不上。
// 答疑
// 问：为什么加入答案之前，要把 path 复制一份？
// 答：不复制的话 ans 保存的是同一个 path 的引用，修改 path 也会修改 ans 中的列表。
// 问：为什么递归参数 left 不需要「恢复现场」？
// 答：对于 int 这种基本类型的参数，在函数调用的时候会复制一份往下传递，left -= node.val 修改的仅仅是当前递归函数中的 left 参数，并不会影响到其他递归函数中的 left。但是，如果把 left 放在递归函数外，执行 left -= node.val 就会影响全局了，这种情况下是需要恢复现场的。
var pathSum = function (root, targetSum) {
  if (!root) {
    return [];
  }

  let paths = [];
  let path = [];
  const getPathSum = function (node, sum) {
    path.push(node.val);
    sum -= node.val;
    if (!node.left && !node.right && sum === 0) {
      paths.push([...path]);
    } else {
      node.left && getPathSum(node.left, sum);
      node.right && getPathSum(node.right, sum);
    }
    path.pop();
  };

  getPathSum(root, targetSum);
  return paths;
};
