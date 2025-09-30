import "./App.css";
import Viewer from "./components/Viewer";
import Controller from "./components/Controller";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const onClickButton = (value) => {
    setCount(count + value);
  }

  // 초기화 로직
  const handleReset = () => {
    setCount(0);
  };

  const getCountColor = () => {
    if (count > 300) {
      return 'red';
    } else if (count < -300) {
      return 'blue';
    } else {
      return 'black';
    }
  };

  const countColor = getCountColor();

  return (
    <div className="App">
      <h1>Simple Counter</h1>
      <section>
        <Viewer count={count} countColor={countColor} />
      </section>
      <section>
        <Controller 
          onClickButton={onClickButton}
          handleReset={handleReset}
        />
      </section>
    </div>
  );
}

export default App;
