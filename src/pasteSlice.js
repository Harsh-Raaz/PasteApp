import { createSlice } from "@reduxjs/toolkit";
const pasteSlice = createSlice({
    name:"paste",
    initialState:{list:[]},
    reducers:{
        additem:(state,action)=>{state.list.push(action.payload)},
        deleteitem:(state,action)=>{state.list=state.list.filter((el)=>el.id!==action.payload)},
        copyitem:(state,action)=>{{navigator.clipboard.writeText(action.payload);alert("copied")}},
        updateitem:(state,action)=>{
            const {id,title,content}=action.payload
            const item = state.list.find((el)=>el.id===id)
            if(item){
                item.title = title
                item.content = content
            }
        }
    }

})
export const {additem,deleteitem,copyitem,updateitem} = pasteSlice.actions
export default pasteSlice.reducer