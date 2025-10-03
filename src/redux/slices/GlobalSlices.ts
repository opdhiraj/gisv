import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GlobalState {
  globalObject: any;
}

const initialState: GlobalState = {
  globalObject: null,
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    updateGlobalObject: (state, action: PayloadAction<any>) => {
      state.globalObject = action.payload;
    },
  },
});

export const { updateGlobalObject } = globalSlice.actions;

export default globalSlice.reducer;
