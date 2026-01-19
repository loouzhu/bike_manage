import {createSlice} from '@reduxjs/toolkit';

export const bikeSlice = createSlice({
  name:'bike',
  initialState:{
    bikes:[],
  },
  reducers:{}
})

export default bikeSlice.reducer;