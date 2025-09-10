import { useState } from "react";

function Counter_App() {
  // state
  const [count_value, set_count_value] = useState(0);

  // functions
  const increment_count = () => set_count_value(count_value + 1);
  const decrement_count = () => set_count_value(count_value - 1);
  const reset_count = () => set_count_value(0);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh"
    }}>
      <h1>Counter App</h1>
      <h2>{count_value}</h2>

      <div style={{ marginTop: "20px" }}>
        <button onClick={increment_count} style={{ margin: "5px", padding: "10px" }}>+</button>
        <button onClick={decrement_count} style={{ margin: "5px", padding: "10px" }}>-</button>
        <button onClick={reset_count} style={{ margin: "5px", padding: "10px" }}>Reset</button>
      </div>
    </div>
  );
}

export default Counter_App;
