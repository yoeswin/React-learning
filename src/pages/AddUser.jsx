import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../features/userSlice";
import { useNavigate } from "react-router-dom";

function AddUser() {

    const [user, setUser] = useState({
        name: "",
        email: "",
        mobile: ""
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(user);

        dispatch(addUser({
            ...user,
            id: Date.now()
        }))

        navigate("/");
    }

    return (
        <div className="container mt-5">

            <div className="card p-4">
                <h3>Add User</h3>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-3"
                        placeholder="Name"
                        onChange={(e) => setUser({ ...user, name: e.target.value })}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Email"
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Mobile"
                        onChange={(e) => setUser({ ...user, mobile: e.target.value })}
                        required
                    />

                    <button type="submit" className="btn btn-primary">
                        Save User
                    </button>

                </form>
            </div>

        </div>
    );
}

export default AddUser;