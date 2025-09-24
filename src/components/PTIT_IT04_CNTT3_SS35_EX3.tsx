
import { toggleTheme } from "../store/slices/PTIT_IT04_CNTT3_SS35_EX3";
import { useAppDispatch, useAppSelector } from "../store/hooks";

function ThemeToggle() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);

  return (
    <div
      style={{
        height: "200px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: mode === "light" ? "#fff" : "#333",
        color: mode === "light" ? "#000" : "#fff",
        transition: "all 0.3s ease",
      }}
    >
      <button onClick={() => dispatch(toggleTheme())}>
        {mode === "light" ? "Light" : "Dark"}
      </button>
    </div>
  );
}

export default ThemeToggle;
