import {createSlice} from '@reduxjs/toolkit';

const LoginSlice = createSlice({
  name: 'user',
  initialState: {
    user: undefined,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
  },
});
export const {setUser} = LoginSlice.actions;
export default LoginSlice.reducer;