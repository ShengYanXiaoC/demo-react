import { invertTree } from "./binary-tree/ binaryTree";
import {
  averageOfLevels,
  inorderTraversal,
  inorderTraversal1,
  largestValues,
  levelOrder,
  levelOrderBottom,
  maxDepth,
  minDepth,
  nLevelOrder,
  postorderTraversal,
  postorderTraversal1,
  preorderTraversal,
  preorderTraversal1,
  rightSideView,
  TreeNNode,
  TreeNode,
} from "./binary-tree/traverse";
import {
  maxSlidingWindow,
  maxSlidingWindow1,
  topKFrequent,
  topKFrequent1,
} from "./stack-and-queue/queue";
import {
  evalRPN,
  isValid,
  isValid1,
  removeDuplicates,
  removeDuplicates1,
} from "./stack-and-queue/stack";
import {
  repeatedSubstringPattern,
  repeatedSubstringPattern2,
  repeatedSubstringPattern3,
  repeatedSubstringPattern5,
} from "./string/repeatSubString";
import { reverseStr, reverseWords, reverseWords2 } from "./string/reverseStr";

function Test() {
  return (
    <>
      <div>
        <h5>String</h5>
        <button
          key="reverseStr"
          onClick={() => {
            const result = reverseStr("abcdefg", 2);
            console.log("reverseStr result: ", result);
          }}
        >
          Reverse String: abcdefg
        </button>

        <button
          key="reverseWords"
          onClick={() => {
            const result = reverseWords("  hello world  ");
            console.log("reverseWords result: ", result);
          }}
        >
          Reverse Words in String: hello world{" "}
        </button>

        <button
          key="reverseWords2"
          onClick={() => {
            const result = reverseWords2("  hello world  ");
            console.log("reverseWords result: ", result);
          }}
        >
          Reverse Words in String 2: hello world{" "}
        </button>

        <button
          key="repeat sub-string"
          onClick={() => {
            const result = repeatedSubstringPattern("abcabc");
            console.log("Repeat sub-string: ", result);
          }}
        >
          Repeat sub-string: abcabc
        </button>

        <button
          key="repeat sub-string2"
          onClick={() => {
            const result = repeatedSubstringPattern2("acd");
            console.log("Repeat sub-string2: ", result);
          }}
        >
          Repeat sub-string2: acd
        </button>

        <button
          key="repeat sub-string3"
          onClick={() => {
            const result = repeatedSubstringPattern3("ababab");
            console.log("Repeat sub-string2: ", result);
          }}
        >
          Repeat sub-string3: ababab
        </button>

        <button
          key="repeat sub-string5"
          onClick={() => {
            const result = repeatedSubstringPattern5("abababab");
            console.log("Repeat sub-string5: ", result);
          }}
        >
          Repeat sub-string5: abababab
        </button>
      </div>

      <div>
        <h5>Stack and Queue</h5>
        <button
          key="validParentheses"
          onClick={() => {
            const result = isValid("([])"); // special case: "([)]" "([]){"
            console.log("validParentheses result: ", result);
          }}
        >
          ValidParentheses: ([])
        </button>

        <button
          key="validParentheses1"
          onClick={() => {
            const result = isValid1("([])"); // special case: "([)]" "([]){"
            console.log("validParentheses1 result: ", result);
          }}
        >
          ValidParentheses1: ([])
        </button>

        <button
          key="removeDuplicates"
          onClick={() => {
            const result = removeDuplicates("abbaca");
            console.log("removeDuplicates result: ", result);
          }}
        >
          removeDuplicates: abbaca
        </button>

        <button
          key="removeDuplicates1"
          onClick={() => {
            const result = removeDuplicates1("abbaca");
            console.log("removeDuplicates1 result: ", result);
          }}
        >
          removeDuplicates1: abbaca
        </button>

        <button
          key="evalRPN"
          onClick={() => {
            const result = evalRPN(["2", "1", "+", "3", "*"]);
            console.log("evalRPN result: ", result);
          }}
        >
          evalRPN: ["2","1","+","3","*"]
        </button>

        <button
          key="maxSlidingWindow"
          onClick={() => {
            const result = maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3);
            console.log("maxSlidingWindow result: ", result);
          }}
        >
          maxSlidingWindow: [1,3,-1,-3,5,3,6,7]
        </button>

        <button
          key="maxSlidingWindow1"
          onClick={() => {
            const result = maxSlidingWindow1([1, 3, 1, 2, 0, 5], 3);
            console.log("maxSlidingWindow1 result: ", result);
          }}
        >
          maxSlidingWindow1: [1,3,1,2,0,5]
        </button>

        <button
          key="topKFrequent"
          onClick={() => {
            const result = topKFrequent1([4, 1, -1, 2, -1, 2, 3], 2);
            console.log("topKFrequent result: ", result);
          }}
        >
          topKFrequent: [4,1,-1,2,-1,2,3]
        </button>
      </div>

      <div>
        <h5>Binary Tree</h5>
        <button
          key="preorderTraversal"
          onClick={() => {
            //     1
            //    / \
            //   2   3
            //  / \ / \
            // 4  5 6  7
            // 输入：root = [1,2,3,4,5,null,8,null,null,6,7,9]
            const root = new TreeNode(1);
            root.left = new TreeNode(
              2,
              new TreeNode(4),
              new TreeNode(5, new TreeNode(6), new TreeNode(7)),
            );
            root.right = new TreeNode(
              3,
              null,
              new TreeNode(8, new TreeNode(9), null),
            );
            console.log("preorderTraversal result: ", preorderTraversal(root));
          }}
        >
          preorderTraversal: [1,2,3,4,5,null,8,null,null,6,7,9]
        </button>
        <button
          key="preorderTraversal1"
          onClick={() => {
            // 输入：root = [1,2,3,4,5,null,8,null,null,6,7,9]
            const root = new TreeNode(1);
            root.left = new TreeNode(
              2,
              new TreeNode(4),
              new TreeNode(5, new TreeNode(6), new TreeNode(7)),
            );
            root.right = new TreeNode(
              3,
              null,
              new TreeNode(8, new TreeNode(9), null),
            );
            console.log(
              "preorderTraversal1 result: ",
              preorderTraversal1(root),
            );
          }}
        >
          preorderTraversal1: [1,2,3,4,5,null,8,null,null,6,7,9]
        </button>

        <button
          key="postorderTraversal"
          onClick={() => {
            // 输入：root = [1,2,3,4,5,null,8,null,null,6,7,9]
            const root = new TreeNode(1);
            root.left = new TreeNode(
              2,
              new TreeNode(4),
              new TreeNode(5, new TreeNode(6), new TreeNode(7)),
            );
            root.right = new TreeNode(
              3,
              null,
              new TreeNode(8, new TreeNode(9), null),
            );
            console.log(
              "postorderTraversal result: ",
              postorderTraversal(root),
            );
          }}
        >
          postorderTraversal: [1,2,3,4,5,null,8,null,null,6,7,9]
        </button>
        <button
          key="postorderTraversal1"
          onClick={() => {
            // 输入：root = [1,2,3,4,5,null,8,null,null,6,7,9]
            const root = new TreeNode(1);
            root.left = new TreeNode(
              2,
              new TreeNode(4),
              new TreeNode(5, new TreeNode(6), new TreeNode(7)),
            );
            root.right = new TreeNode(
              3,
              null,
              new TreeNode(8, new TreeNode(9), null),
            );
            console.log(
              "postorderTraversal1 result: ",
              postorderTraversal1(root),
            );
          }}
        >
          postorderTraversal1: [1,2,3,4,5,null,8,null,null,6,7,9]
        </button>

        <button
          key="inorderTraversal"
          onClick={() => {
            const root = new TreeNode(1);
            root.left = new TreeNode(
              2,
              new TreeNode(4),
              new TreeNode(5, new TreeNode(6), new TreeNode(7)),
            );
            root.right = new TreeNode(
              3,
              null,
              new TreeNode(8, new TreeNode(9), null),
            );
            console.log("inorderTraversal result: ", inorderTraversal(root));
          }}
        >
          inorderTraversal: [1,2,3,4,5,null,8,null,null,6,7,9]
        </button>
        <button
          key="inorderTraversal1"
          onClick={() => {
            const root = new TreeNode(1);
            root.left = new TreeNode(
              2,
              new TreeNode(4),
              new TreeNode(5, new TreeNode(6), new TreeNode(7)),
            );
            root.right = new TreeNode(
              3,
              null,
              new TreeNode(8, new TreeNode(9), null),
            );
            console.log("inorderTraversal1 result: ", inorderTraversal1(root));
          }}
        >
          inorderTraversal1: [1,2,3,4,5,null,8,null,null,6,7,9]
        </button>

        <button
          key="levelOrder"
          onClick={() => {
            // [3,9,20,null,null,15,7]
            const root = new TreeNode(3);
            root.left = new TreeNode(9);
            root.right = new TreeNode(20, new TreeNode(15), new TreeNode(7));
            console.log("levelOrder result: ", levelOrder(root));
          }}
        >
          levelOrder: [3,9,20,null,null,15,7]
        </button>
        <button
          key="levelOrderBottom"
          onClick={() => {
            // [3,9,20,null,null,15,7]
            const root = new TreeNode(3);
            root.left = new TreeNode(9);
            root.right = new TreeNode(20, new TreeNode(15), new TreeNode(7));
            console.log("levelOrderBottom result: ", levelOrderBottom(root));
          }}
        >
          levelOrderBottom: [3,9,20,null,null,15,7]
        </button>
        <button
          key="rightSideView"
          onClick={() => {
            // [1,2,3,4,null,null,null,5]
            const root = new TreeNode(1);
            root.left = new TreeNode(2, new TreeNode(4, new TreeNode(5)));
            root.right = new TreeNode(3);
            console.log("rightSideView result: ", rightSideView(root));
          }}
        >
          rightSideView: [1,2,3,4,null,null,null,5]
        </button>
        <button
          key="averageOfLevels"
          onClick={() => {
            // [3,9,20,null,null,15,7]
            const root = new TreeNode(3);
            root.left = new TreeNode(9);
            root.right = new TreeNode(20, new TreeNode(15), new TreeNode(7));
            console.log("averageOfLevels result: ", averageOfLevels(root));
          }}
        >
          averageOfLevels: [3,9,20,null,null,15,7]
        </button>
        <button
          key="nLevelOrder"
          onClick={() => {
            // 树的序列化输入是用层序遍历，每组子节点都由 null 值分隔
            // [1,null,3,2,4,null,5,6]
            const root = new TreeNNode(1);
            root.children = [
              new TreeNNode(3, [new TreeNNode(5), new TreeNNode(6)]),
              new TreeNNode(2),
              new TreeNNode(4),
            ];
            console.log("nLevelOrder result: ", nLevelOrder(root));
          }}
        >
          nLevelOrder: [1,null,3,2,4,null,5,6]
        </button>
        <button
          key="largestValues"
          onClick={() => {
            // [3,9,20,null,null,15,7]
            const root = new TreeNode(3);
            root.left = new TreeNode(9);
            root.right = new TreeNode(20, new TreeNode(15), new TreeNode(7));
            console.log("largestValues result: ", largestValues(root));
          }}
        >
          largestValues: [3,9,20,null,null,15,7]
        </button>
        <button
          key="maxDepth"
          onClick={() => {
            // [3,9,20,null,null,15,7]
            const root = new TreeNode(3);
            root.left = new TreeNode(9);
            root.right = new TreeNode(20, new TreeNode(15), new TreeNode(7));
            console.log("maxDepth result: ", maxDepth(root));
          }}
        >
          maxDepth: [3,9,20,null,null,15,7]
        </button>
        <button
          key="minDepth"
          onClick={() => {
            // [3,9,20,null,null,15,7]
            const root = new TreeNode(3);
            root.left = new TreeNode(9);
            root.right = new TreeNode(20, new TreeNode(15), new TreeNode(7));
            console.log("minDepth result: ", minDepth(root));
          }}
        >
          minDepth: [3,9,20,null,null,15,7]
        </button>

        <button
          key="invertTree"
          onClick={() => {
            // [3,9,20,null,null,15,7]
            const root = new TreeNode(2, new TreeNode(1), new TreeNode(3));
            console.log("invertTree result: ", invertTree(root));
          }}
        >
          invertTree: [2, 1, 3]
        </button>
      </div>
    </>
  );
}

export default Test;
