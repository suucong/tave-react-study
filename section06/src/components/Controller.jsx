const Controller = ({onClickButton, handleReset}) => {
  return (
    <div>
      <button
        onClick={() => {
          onClickButton(-1);
        }}
      >-1</button>
      <button
        onClick={() => {
          onClickButton(-10);
        }}
      >-10</button>
      <button
        onClick={() => {
          onClickButton(-100);
        }}
      >-100</button>
      <button
        onClick={() => {
          onClickButton(100);
        }}
      >+100</button>
      <button
        onClick={() => {
          onClickButton(10);
        }}
      >+10</button>
      <button
        onClick={() => {
          onClickButton(1);
        }}
      >+1</button>
      <hr />
      <button onClick={handleReset}>
        Reset (0으로 초기화)
      </button>
    </div>
  )
};

export default Controller;