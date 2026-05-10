import {
  memo,
  Suspense,
  use,
  useDeferredValue,
  useEffect,
  useState,
  useTransition,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CounterContainer from "../counter/views/container";

function DashboardComponent() {
  const location = useLocation();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [result, setResults] = useState<Array<number>>([]);
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const isStale = search !== deferredSearch;

  useEffect(() => {
    console.log("dashboard location state is ", location.state);

    return () => {
      console.log("dashboard, will unmount");
    };
  }, []);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     用户快速打字时，输入框立刻显示新字符，界面保持流畅。
    // 搜索结果的更新会被推迟到“空闲时间”执行，如果用户继续打字，前一次未完成的搜索结果渲染会被中断，避免浪费 CPU
    const val = e.target.value;
    setQuery(val); // 紧急更新: 立即显示输入内容
    console.log("onInputChange: setQuery...", val);

    // 在 startTransition 函数内部使用 await 时，await 之后的状态更新不会被标记为 Transition 更新。你必须将每个 await 之后的状态更新再次包裹在 startTransition 调用中
    startTransition(async () => {
      console.log("onInputChange: startTransition...");
      // 过渡更新: 昂贵的搜索操作, 可以被新的输入打断
      const filtered: Array<number> = await new Promise((resolve) => {
        setTimeout(() => {
          const resp = Math.random();
          console.log("onInputChange: resolve...", resp);
          resolve(new Array(10).fill(resp));
        }, 5000);
      });
      startTransition(() => {
        console.log("onInputChange: setResults...");
        setResults(filtered);
      });
    });
  };

  console.log("onInputChange rendering ... dashboard");
  return (
    <>
      {/* <CounterContainer /> */}
      <button
        onClick={() => {
          navigate("account", { state: { num: "123" } });
        }}
      >
        Go to Accounts
      </button>

      <p>Test useTransition: </p>
      <input value={query} onChange={onInputChange}></input>
      {isPending ? (
        <p>Query...</p>
      ) : (
        result.map((val, key) => {
          return <p key={key}>{val}</p>;
        })
      )}

      <p>Test useDeferredValue: </p>
      <label>
        Search albums:
        <input value={search} onChange={(e) => setSearch(e.target.value)} />
      </label>
      <Suspense fallback={<h2>Loading...</h2>}>
        <div
          style={{
            opacity: isStale ? 0.5 : 1,
            transition: isStale
              ? "opacity 0.2s 0.2s linear"
              : "opacity 0s 0s linear",
          }}
        >
          <SearchResults query={deferredSearch} />
        </div>
      </Suspense>
    </>
  );
}

export default DashboardComponent;

type Album = { id: string; title: string; year: string };

function SearchResults({ query }: { query: string }) {
  if (query === "") {
    return null;
  }

  // const albums = use(
  //   new Promise<Album[]>(resolve => {
  const albums: Album[] = [];
  for (let i = 0; i < 10; i++) {
    albums.push({
      id: `album: ${i}`,
      title: `title: ${Math.random()}`,
      year: `year: ${Math.random()}`,
    });
  }
  //     let startTime = performance.now();
  //     while (performance.now() - startTime < 2000) {
  //       // Do nothing for 1 ms per item to emulate extremely slow code
  //     }
  //     // setTimeout(() => {
  //     resolve(albums);
  //     // }, 2000);

  //   })
  // ) as Album[];

  if (albums.length === 0) {
    return (
      <p>
        No matches for <i>{query}</i>
      </p>
    );
  }

  return (
    <ul>
      {albums.map((album) => (
        <li key={album.id}>
          {album.title} ({album.year})
        </li>
      ))}
    </ul>
  );
}
