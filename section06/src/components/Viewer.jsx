const Viewer = ({count, countColor}) => {
  return (  
    <div>
      <div>현재 카운트: </div>
      <h1 style={{ color: countColor }}>{count}</h1>
    </div>
  );
};

export default Viewer;