import { useReducer } from "react";

function reducer(state, action) {
  if (action.type === "INCREASE") {
    return state + 1;
  }

  if (action.type === "DECREASE") {
    return state - 1;
  }

  if (action.type === "RESET") {
    return 0;
  }

  if (action.type === "INCREASE_BY_TEN") {
    return state + 10;
  }

  if (action.type === "ADD") {
    return state + action.payload;
  }

  if (action.type === "Multiply") {
    return state * action.payload;
  }

  return state;
}

function ReducerDemo() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <h2>useReducer Practice</h2>

      <p>Count: {count}</p>

      <button onClick={() => dispatch({ type: "INCREASE" })}>Increase</button>

      <button onClick={() => dispatch({ type: "DECREASE" })}>Decrease</button>

      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>

      <button onClick={() => dispatch({ type: "INCREASE_BY_TEN" })}>
        Increse by 10
      </button>

      <button onClick={() => dispatch({ type: "ADD", payload: 5 })}>
        Add 5
      </button>

      <button onClick={() => dispatch({ type: "ADD", payload: 10 })}>
        Add 10
      </button>

      <button onClick={() => dispatch({ type: "ADD", payload: 20 })}>
        Add 20
      </button>

      <button onClick={() => dispatch({ type: "Multiply", payload: 3 })}>
        Multiply by 3
      </button>
    </div>
  );
}

export default ReducerDemo;
