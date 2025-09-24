import { useAppDispatch, useAppSelector } from "../store/hooks";
import { generateRandom } from "../store/slices/PTIT_IT04_CNTT3_SS35_EX2";

function RandomNumber() {
  const numbers = useAppSelector((state) => state.random.numbers);
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(generateRandom());
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>List number: [{numbers.join(", ")}]</h2>
      <button onClick={handleClick}>Random number</button>
    </div>
  );
}

export default RandomNumber;
