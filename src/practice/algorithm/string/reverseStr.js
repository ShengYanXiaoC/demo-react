const reverse = (s, start, end) => {
  // for (let left = start, right = end; left < right; left++, right--) {
  // let temp = s[left]
  // s[left] = s[right]
  // s[right] = temp
  // }

  // return s

  let left = start;
  let right = end;
  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }
};

export const reverseStr = (s, k) => {
  const sArr = [...s];
  for (let i = 0; i < sArr.length; i += 2 * k) {
    if (i + k <= sArr.length) {
      reverse(sArr, i, i + k - 1);
      continue;
    }

    reverse(sArr, i, sArr.length - 1);
  }

  return sArr.join("");
};

// custom
// 时间复杂度: O(n)
// 空间复杂度: O(n)
export const reverseWords = (words) => {
  let wordArr = words.split(" ");
  let left = 0;
  let right = wordArr.length - 1;
  while (left < right) {
    let leftWord = wordArr[left];
    let rightWord = wordArr[right];
    if (leftWord === "" || rightWord === "") {
      leftWord === "" ? left++ : right--;
    } else {
      let temp = leftWord;
      wordArr[left] = rightWord;
      wordArr[right] = temp;
      left++;
      right--;
    }
  }

  let reversedWords = "";
  for (let i = 0; i < wordArr.length; i++) {
    if (wordArr[i] !== "") {
      if (reversedWords === "") {
        reversedWords = wordArr[i];
      } else {
        reversedWords = reversedWords + " " + wordArr[i];
      }
    }
  }

  return reversedWords;
};

// fast指针: 获取符合题目要求的字母(非空元素)
// slow指针: 获取到字母后更新的位置
// 删除多余空格
const removeExtraSpaces = (words) => {
  let slow = 0;
  let fast = 0;
  while (fast < words.length) {
    // 移除开始位置和重复的空格
    if (words[fast] === " " && (fast === 0 || words[fast - 1] === " ")) {
      fast++;
    } else {
      words[slow++] = words[fast++];
    }
  }
  // 移除末尾空格
  words.length = words[slow - 1] === " " ? slow - 1 : slow; // 新数组的长度应该等于slow指针的index
};

// internet
// 时间复杂度: O(n)
// 空间复杂度: O(1)
// 原字符串进行一个整体的反转, 之后再对每一个单词反转
// 关键点是移除多余空格
export const reverseWords2 = (words) => {
  let wordArr = [...words];
  removeExtraSpaces(wordArr);
  reverse(wordArr, 0, wordArr.length - 1);

  let start = 0;
  for (let i = 0; i <= wordArr.length; i++) {
    if (wordArr[i] === " " || i === wordArr.length) {
      // 翻转单词
      reverse(wordArr, start, i - 1);
      start = i + 1;
    }
  }

  return wordArr.join("");
};
