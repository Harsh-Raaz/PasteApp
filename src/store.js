import { configureStore } from "@reduxjs/toolkit";
import pasteReducer from "./pasteSlice.js"
const store = configureStore({
    reducer:{
        paste:pasteReducer,
    },
})
export default store;