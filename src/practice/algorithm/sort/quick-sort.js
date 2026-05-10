// 快速排序是一种分治算法：

// 1.从数组中选择一个元素作为基准（pivot）。
// 2.将数组分成两个子数组：小于基准的元素放在左边，大于基准的放在右边。
// 3.递归地对左右子数组进行同样的操作。
// 4.合并结果得到有序数组。

// 时间复杂度：平均 O(n log n)，最坏 O(n²)（当基准总选到最大或最小时）。
// 空间复杂度：原地排序 O(log n)（递归栈），非原地 O(n)。

function quickSort(arr, left = 0, right = arr.length - 1) {}

function partition(arr, left, right) {
  // 选择最右边的元素作为基准
  const pivot = arr[right];
  let i = 0;

  for (let j = left; j < right; j++) {
    if (arr[j] < pivot) {
    }
  }
}

// 归并
// 计数
