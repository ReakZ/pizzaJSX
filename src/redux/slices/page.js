import { createSlice } from "@reduxjs/toolkit";

const initialState ={
  page:1
}

const PageSlice= createSlice({
  name:'page',
  initialState,
  reducers:{
    setPage:(state,action)=>{
      state.page=action.payload
    }
  }
})

export default PageSlice.reducer
export const {setPage} =PageSlice.actions