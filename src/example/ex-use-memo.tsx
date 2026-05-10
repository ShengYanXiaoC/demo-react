// 模拟一个比较耗时的计算, 比如写个函数循环多次或者处理一个大数组, 然后在组件里调用它, 用useMemo把这个调用包起来, 将输入作为依赖项
// 在耗时计算函数里加console.log, 然后改变组件的其他状态, 不改变useMemo依赖项的值, 看看会不会重复打印log

import { memo, useCallback, useMemo, useState } from "react";

function filterTodos(todos: Array<{ [key: string]: any }>, type: SelectedType) {
  console.log("filter todos ...");

  let startTime = performance.now();
  while (performance.now() - startTime < 500) {
    // 在 500 毫秒内不执行任何操作以模拟极慢的代码
  }

  return todos.filter((val) => {
    if (type === SelectedType.ALL) {
      return true;
    }

    if (type === SelectedType.ACTIVE) {
      return !val.completed;
    }

    if (type === SelectedType.COMPLETED) {
      return val.completed;
    }
  });
}

interface ListProps {
  todos: Array<{ [key: string]: any }>;
  type: SelectedType;
  theme: Theme;
  onSelect: (text: string) => void;
}

// memo 允许你的组件在 props 没有改变的情况下跳过重新渲染
const TodoList = memo(function TodoList(props: ListProps) {
  const { todos, type, theme, onSelect } = props;

  // useMemo核心目的是性能优化, 通过缓存记忆化计算结果来实现, 它的工作方式是根据依赖项数组是否变化来决定返回缓存值还是重新执行计算函数, 它本身不直接触发渲染, 而是在渲染过程中决定如何返回值
  const visibleTodos = useMemo(() => filterTodos(todos, type), [todos, type]);
  // const visibleTodos = filterTodos(todos, type)

  console.log("TodoList rendering ... ");
  return (
    <div style={{ backgroundColor: theme === Theme.DARK ? "black" : "white" }}>
      <ul style={{ color: theme === Theme.DARK ? "white" : "black" }}>
        {visibleTodos.map((val) => {
          return (
            <li key={val.id} onClick={() => onSelect(val.text)}>
              {val.completed ? <s>{val.text}</s> : val.text}
            </li>
          );
        })}
      </ul>
    </div>
  );
});

// -----------------------------------

function createTodos() {
  const todos = [];
  for (let i = 0; i < 50; i++) {
    todos.push({
      id: i,
      text: "Todo " + (i + 1),
      completed: Math.random() > 0.5,
    });
  }
  return todos;
}

enum SelectedType {
  ALL,
  ACTIVE,
  COMPLETED,
}

enum Theme {
  LIGHT,
  DARK,
}

const todos = createTodos();

function EXUseMemo() {
  const [type, setType] = useState(SelectedType.ALL);
  const [isDark, setIsDark] = useState(false);

  const [comment, setComment] = useState("");

  const _onItemSelect = useCallback((text: string) => {
    console.log("Select item is ", text);
  }, []);

  return (
    <>
      <h1>Example: useMemo</h1>
      <button onClick={() => setType(SelectedType.ALL)}>All</button>
      <button onClick={() => setType(SelectedType.ACTIVE)}>Active</button>
      <button onClick={() => setType(SelectedType.COMPLETED)}>Completed</button>
      <input
        type="checkbox"
        checked={isDark}
        onChange={(e) => setIsDark(e.target.checked)}
      />

      <br />
      <input
        placeholder="Comment"
        onChange={(e) => setComment(e.target.value)}
      />
      <span>{comment}</span>

      <TodoList
        todos={todos}
        type={type}
        theme={isDark ? Theme.DARK : Theme.LIGHT}
        onSelect={_onItemSelect}
      />
    </>
  );
}

export default EXUseMemo;
