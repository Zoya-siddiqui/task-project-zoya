import { instance } from "../../axiosinstance";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


const initialState = {

    users: [],
};

export const getAllUser = createAsyncThunk('/get-user',async () => {
    try {
        const response = await instance.get('/users');
        console.log('inside slice' , response)
        return response?.data
    } catch (error) {
        console.log(error)
    }
})


const userSlice = createSlice({
    name: 'user',
    initialState,
   reducers:{}
})


export default userSlice.reducer