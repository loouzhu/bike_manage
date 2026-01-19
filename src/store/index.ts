import { configureStore } from '@reduxjs/toolkit';
import { bikeSlice } from '../features/slice/bikeSlice';

export default configureStore({
  reducer: {
    bike: bikeSlice.reducer,
  },
});