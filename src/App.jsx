import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddUser from "./pages/AddUser";
import UserList from "./pages/UserList";
import EditUser from "./pages/EditUser";
import Navbar from "./Navbar";
import Profile from "./pages/Profile";
import SortableUserList from "./SortableUserList";

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/users" element={<AddUser />} />
        <Route path="/edit/:id" element={<EditUser />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/sortable" element={<SortableUserList />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;