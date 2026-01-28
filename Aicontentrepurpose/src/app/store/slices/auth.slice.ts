import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type AuthState = {
  isAuthed: boolean;
  userEmail?: string;
};

const initialState: AuthState = {
  isAuthed: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<{ email: string }>) {
      state.isAuthed = true;
      state.userEmail = action.payload.email;
    },
    clearSession(state) {
      state.isAuthed = false;
      state.userEmail = undefined;
    },
  },
});

export const { setSession, clearSession } = authSlice.actions;
export default authSlice.reducer;
