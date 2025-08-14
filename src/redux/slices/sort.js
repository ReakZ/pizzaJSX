import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  filterType: null,
  sortType: 'rating',
  orderType: 'asc',
  search:''
};

const SortSlice = createSlice({
  name:'sort',
  initialState,
  reducers:{
    setFilterType:(state,action)=>{
      state.filterType=action.payload
    },
    setSortType:(state,action)=>{
      state.sortType=action.payload
    },
    setOrderType:(state,action)=>{
      state.orderType=action.payload
    },
    setSearchType:(state,action)=>{
      state.search=action.payload
    },
    setAllFilters:(state,action)=>{
      state.filterType=action.payload.category?action.payload.category:'0'
      state.sortType=action.payload.sort
      state.orderType=action.payload.type?action.payload.type:'asc'
    }
  }
});


export const {setFilterType,setSortType,setOrderType,setSearchType,setAllFilters}=SortSlice.actions

export default SortSlice.reducer