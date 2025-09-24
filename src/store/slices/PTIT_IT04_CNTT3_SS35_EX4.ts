
import { createSlice } from "@reduxjs/toolkit";

export interface ViewState {
  mode: "list" | "grid";
  data: number[];
}

const initialState: ViewState = {
  mode: "list",
  data: [1, 2, 3, 4],
};

const viewSlice = createSlice({
  name: "view",
  initialState,
  reducers: {
    toggleMode: (state) => {
      state.mode = state.mode === "list" ? "grid" : "list";
    },
  },
});

export const { toggleMode } = viewSlice.actions;
export default viewSlice.reducer;
