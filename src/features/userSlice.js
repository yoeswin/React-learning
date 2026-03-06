import { createSlice } from "@reduxjs/toolkit";

const loadUsers = () => {
    const data = localStorage.getItem("users");
    return data ? JSON.parse(data) : [];
};

const initialState = {
    users: loadUsers()
};

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {

        addUser: (state, action) => {
            state.users.push(action.payload);
            localStorage.setItem("users", JSON.stringify(state.users));
        },

        updateUser: (state, action) => {
            const index = state.users.findIndex(
                user => user.id === action.payload.id
            );
            state.users[index] = action.payload;
            localStorage.setItem("users", JSON.stringify(state.users));
        },

        deleteUser: (state, action) => {
            console.log(action.payload);
            state.users = state.users.filter(user => user.id !== action.payload.id);
            localStorage.setItem("users", JSON.stringify(state.users));

        },

        setUsers: (state, action) => {
            state.users = action.payload;
            localStorage.setItem("users", JSON.stringify(state.users));
        }

    }
});

export const { addUser, updateUser, deleteUser, setUsers } = userSlice.actions;
export default userSlice.reducer;