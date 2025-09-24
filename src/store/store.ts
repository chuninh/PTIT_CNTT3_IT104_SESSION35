import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slices/PTIT_IT04_CNTT3_SS35_EX1";
import userReducer from "./slices/userSlice";
import randomReducer from "./slices/PTIT_IT04_CNTT3_SS35_EX2";
import themeReducer from "./slices/PTIT_IT04_CNTT3_SS35_EX3";
import viewReducer from "./slices/PTIT_IT04_CNTT3_SS35_EX4";
import menuReducer from "./slices/PTIT_IT04_CNTT3_SS35_EX5";
import languageReducer from "./slices/PTIT_IT04_CNTT3_SS35_EX6";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    user: userReducer,
    random: randomReducer, 
    theme:themeReducer,
    view: viewReducer,
    menu: menuReducer,
    language: languageReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
