import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:"user",
    initialState:{
        users:[
            {
                id:1,
                name:"chu ninh"
            },
            {
                id:2,
                name:"minh ngoc"
            }
        ]
    },
    reducers:{
        addUser:(state,action)=>{
            state.users.push(action.payload)
        },
        deleteUser:()=>{

        }
    }
})

export const {addUser,deleteUser}=userSlice.actions

export default userSlice.reducer;