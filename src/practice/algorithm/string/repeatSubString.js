// 枚举
export const repeatedSubstringPattern = (s) => {
  let n = s.length;
  for (let i = 1; i * 2 <= n; ++i) {
    // i 子串结束位置 (只需要遍历到中间位置，因为子串结束位置大于中间位置的话，一定不能重复组成字符串)
    if (n % i == 0) {
      let match = true;
      for (let j = i; j < n; j++) {
        // 比较子串和主串
        if (s[j] !== s[j - i]) {
          match = false;
          break;
        }
      }
      if (match) {
        return true;
      }
    }
  }

  return false;
};

// 正则匹配
export const repeatedSubstringPattern2 = (s) => {
  let reg = /^(\w+)\1+$/;
  return reg.test(s);
};

// 包含自身
// 为了避免这种无用的环绕，可以创建一个新的字符串str,它等于原来的字符串S再加上S自身，这样其实就包含了所有移动的字符串。
// 比如字符串：S = acd，那么str = S + S = acdacd
// acd移动的可能：dac、cda。其实都包含在了str中了。就像一个滑动窗口
// 一开始acd (acd) ，移动一次ac(dac)d,移动两次a(cda)cd。循环结束
// 所以可以直接判断str中去除首尾元素之后，是否包含自身元素。如果包含。则表明存在重复子串
export const repeatedSubstringPattern3 = (s) => {
  let s1 = (s + s).slice(1, -1);
  return s1.indexOf(s) !== -1;
};

// 移动匹配(和包含自身差不多)
// 如果 s 是由重复子串组成的, s的前后一定是相等的 (abcabc)
// 既然前面有相同的子串，后面有相同的子串，用 s + s，这样组成的字符串中，后面的子串做前串，前面的子串做后串，就一定还能组成一个s
// 在判断 s + s 拼接的字符串里是否出现一个s的的时候，要刨除 s + s 的首字符和尾字符，这样避免在s+s中搜索出原来的s，我们要搜索的是中间拼接出来的s
export const repeatedSubstringPattern4 = (s) => {
  let s1 = s + s;
  return s1.substring(1, s1.length - 1).includes(s); // 掐头去尾: 如果不掐头去尾, 一定会包含s, 没有判断的意义
};

// KMP算法: 高效的字符串匹配算法，能够在文本中快速查找模式串的出现位置，时间复杂度为 O(n + m)
// KMP 算法的核心思想是利用已经匹配的信息来减少不必要的比较，从而避免暴力算法中的回溯。具体来说，当在匹配过程中发现某个字符不匹配时，KMP 算法不会回退主串的指针，而是通过一个称为 next 数组 的辅助数组来决定模式串应该移动多少位，从而继续匹配。这种方法显著提高了匹配效率，尤其是在处理长文本时，能够将时间复杂度降低到 O(n + m)，其中 n 是文本串的长度，m 是模式串的长度
export const repeatedSubstringPattern5 = (s) => {
  if (s.length === 0) {
    return false;
  }

  const getNext = (s) => {
    let next = [];
    let j = 0;
    next.push(j);

    for (let i = 1; i < s.length; ++i) {
      while (j > 0 && s[i] !== s[j]) {
        j = next[j - 1];
      }

      if (s[i] === s[j]) {
        j++;
      }
      next.push(j);
    }

    return next;
  };

  let next = getNext(s);
  if (
    next[next.length - 1] !== 0 &&
    s.length % (s.length - next[next.length - 1]) === 0
  ) {
    return true;
  }
  return false;
};
