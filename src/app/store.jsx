import { configureStore } from "@reduxjs/toolkit";
import { dataReducer } from "../features/dataslice";

const store = configureStore({
  reducer: {
    data: dataReducer, 
  },
});

export default store;
