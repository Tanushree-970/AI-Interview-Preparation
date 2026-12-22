import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
    name: "user",
    initialState: {
        userData: null
    },
    reducers: {   // ⚠️ must be "reducers", not "reducer"
        setUserData: (state, action) => {
            state.userData = action.payload;
        }
    }
});

export const { setUserData } = userSlice.actions;
export default userSlice.reducer;