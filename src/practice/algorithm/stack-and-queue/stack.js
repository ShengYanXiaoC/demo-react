// (20)有效的括号
// custom
export const isValid = (s) => {
  let stack = [];
  let isValid = false;
  for (let i = 0; i < s.length; i++) {
    const currentChar = s[i];
    if (currentChar === "(" || currentChar === "{" || currentChar === "[") {
      stack.push(currentChar);
    } else {
      let lastChar = stack.pop();
      if (
        (currentChar === ")" && lastChar === "(") ||
        (currentChar === "}" && lastChar === "{") ||
        (currentChar === "]" && lastChar === "[")
      ) {
        isValid = true;
      } else {
        isValid = false;
        break; // break for case "([)]"
      }
    }
  }

  return isValid && !stack.length; // !stack.length for case "([]){"
};

// internet
export const isValid1 = (s) => {
  if (s.length % 2 !== 0) {
    return false;
  }

  let stack = [];
  for (let i = 0; i < s.length; i++) {
    const currentChar = s[i];
    if (currentChar === "(") {
      stack.push(")"); // 为了方便和栈顶元素进行比较
    } else if (currentChar === "[") {
      stack.push("]");
    } else if (currentChar === "{") {
      stack.push("}");
    } else if (!stack.length || stack.pop() !== currentChar) {
      return false;
    }
  }

  return !stack.length;
};

// (1047)删除字符串中的所有相邻重复项
// custom
export const removeDuplicates = (s) => {
  let stack = [];
  for (let i = 0; i < s.length; i++) {
    const ele = s[i];
    if (stack.length && stack[stack.length - 1] === ele) {
      stack.pop();
    } else {
      stack.push(ele);
    }
  }

  return stack.join("");
};

// internet
export const removeDuplicates1 = (s) => {
  let stack = [];
  for (const ele of s) {
    if (stack.length && stack[stack.length - 1] === ele) {
      stack.pop();
    } else {
      stack.push(ele);
    }
  }

  return stack.join("");
};

// (150)逆波兰表达式求值
// 逆波兰表达式是一种后缀表达式(后缀表达式方便计算机计算)，所谓后缀就是指算符写在后面。
// 平常使用的算式则是一种中缀表达式，如 ( 1 + 2 ) * ( 3 + 4 ) 。
// 该算式的逆波兰表达式写法为 ( ( 1 2 + ) ( 3 4 + ) * ) 。
// 逆波兰表达式主要有以下两个优点：
// 去掉括号后表达式无歧义，上式即便写成 1 2 + 3 4 + * 也可以依据次序计算出正确结果。
// 适合用栈操作运算：遇到数字则入栈；遇到算符则取出栈顶两个数字进行计算，并将结果压入栈中
export const evalRPN = (tokens) => {
  const stack = [];
  for (const ele of tokens) {
    // if (ele === "+" || ele === "-" || ele === "*" || ele === "/" ) {
    if (isNaN(Number(ele))) {
      // 非数字
      if (stack.length < 2) continue;

      const num1 = stack.pop();
      const num2 = stack.pop();
      switch (ele) {
        case "+":
          stack.push(num2 + num1);
          break;
        case "-":
          stack.push(num2 - num1);
          break;
        case "*":
          stack.push(num2 * num1);
          break;
        default:
          stack.push(Math.trunc(num2 / num1));
          break;
      }
    } else {
      stack.push(Number(ele));
    }
  }

  return stack.length && stack.pop();
};
