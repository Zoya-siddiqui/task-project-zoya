import { configureStore } from '@reduxjs/toolkit';
import user from '../redux/slices/user.slice'

export const store = configureStore({
  reducer: {
   userSlice : user
  
  },
});
