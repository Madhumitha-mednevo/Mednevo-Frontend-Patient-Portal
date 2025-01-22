import { createSlice } from "@reduxjs/toolkit";

interface ViewState {
  isMobileView: boolean;
}

const initialState: ViewState = {
  isMobileView: false, // Default to desktop view
};

const viewSlice = createSlice({
  name: "view",
  initialState,
  reducers: {
    setMobileView: (state, action) => {
      state.isMobileView = action.payload;
    },
  },
});

export const { setMobileView } = viewSlice.actions;
export default viewSlice.reducer;
