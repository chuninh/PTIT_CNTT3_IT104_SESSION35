
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleMode } from "../store/slices/PTIT_IT04_CNTT3_SS35_EX4";

function ViewToggle() {
  const dispatch = useAppDispatch();
  const { mode, data } = useAppSelector((state) => state.view);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button onClick={() => dispatch(toggleMode())}>
        {mode === "list" ? "List mode" : "Grid mode"}
      </button>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexDirection: mode === "list" ? "column" : "row",
          gap: "10px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {data.map((item) => (
          <div
            key={item}
            style={{
              backgroundColor: "red",
              color: "white",
              padding: "20px",
              width: mode === "list" ? "200px" : "60px",
              textAlign: "center",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewToggle;
