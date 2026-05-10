import { act, useRef, useSyncExternalStore } from "react";

class CounterStore {
  count: number;
  listerers: (() => void)[];
  constructor() {
    this.count = 0;
    this.listerers = [];
  }

  subscribe = (l: () => void): (() => void) => {
    return () => {
      this.listerers.push(l);
    };
  };

  dispatch = (action: "INCREASE" | "DECREASE") => {
    if (action == "INCREASE") {
      this.count++;
    } else if (action === "DECREASE") {
      this.count--;
    }
    this.notify();
  };

  private notify() {
    this.listerers.forEach((l) => l());
  }

  getStore = () => {
    return this.count;
  };
}

const store = new CounterStore();

function useSelector(selector: (st: any) => any) {
  const state = useSyncExternalStore(store.subscribe, store.getStore);
  return selector(state);
}

function ProfileComponent() {
  const xxx = useSelector((state) => state);

  return (
    <>
      <div onClick={() => store.dispatch("INCREASE")}>Increment</div>
      <div onClick={() => store.dispatch("DECREASE")}>Decrement</div>
      <p>{`Count is : ${xxx}`}</p>
    </>
  );
}

export default ProfileComponent;
