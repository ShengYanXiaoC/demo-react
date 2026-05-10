import { useReducer } from "react";

enum ActionType {
  SET,
  RESET,
}

interface State {
  username: string;
  age: string;
  phone: string;
}

interface SetAction {
  type: ActionType.SET;
  field: string;
  value: string;
}

interface ResetAction {
  type: ActionType.RESET;
}

type Action = SetAction | ResetAction;

const initialState = { username: "", age: "", phone: "" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case ActionType.SET:
      return { ...state, [action.field]: action.value };
    case ActionType.RESET:
      return initialState;
    default:
      return state;
  }
}

function UserProfile() {
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const name = e.target.name;
    const value = e.target.value;
    dispatch({
      type: ActionType.SET,
      field: name,
      value,
    });
  }

  return (
    <>
      <h1>Example: useReducer</h1>
      <h2>Profile</h2>
      <div className="content">
        <input
          name="username"
          value={state.username}
          placeholder="username"
          onChange={handleInputChange}
        />
        <input
          name="age"
          value={state.age}
          placeholder="age"
          onChange={handleInputChange}
        />
        <input
          name="phone"
          value={state.phone}
          placeholder="phone"
          onChange={handleInputChange}
        />

        <p>{`User name: ${state.username}, age: ${state.age}, phone: ${state.phone}`}</p>
      </div>
      <button onClick={() => dispatch({ type: ActionType.RESET })}>
        Reset
      </button>
    </>
  );
}

export default UserProfile;
