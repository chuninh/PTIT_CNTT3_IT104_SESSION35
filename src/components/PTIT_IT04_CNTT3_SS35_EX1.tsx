import { useAppDispatch, useAppSelector } from "../store/hooks";
import { increase, decrease, reset } from "../store/slices/PTIT_IT04_CNTT3_SS35_EX1";

function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  const handleIncrease = () => {
    dispatch(increase());
  };

  const handleDecrease = () => {
    dispatch(decrease());
  };

  const handleReset = () => {
    dispatch(reset());
  };


  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Count: {count}</h2>
      <button onClick={handleIncrease}>Increase</button>
      <button onClick={handleDecrease} style={{ margin: "0 10px" }}>
        Decrease
      </button>
      <button onClick={handleReset}>Reset</button>
     
    </div>
  );
}

export default Counter;
