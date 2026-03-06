import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { updateUser } from "../features/userSlice";

function EditUser() {

    const { id } = useParams();
    
    const users = useSelector(state => state.users.users);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const existingUser = users.find(u => u.id == id);

    const [user, setUser] = useState(existingUser);

    const handleSubmit = (e) => {
        e.preventDefault();

        dispatch(updateUser(user));

        navigate("/");
    }

    return (
        <div className="container mt-5">

            <div className="card p-4">
                <h3>Edit User</h3>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-3"
                        value={user.image || ''}
                        onChange={(e) => setUser({ ...user, image: e.target.value })}
                        placeholder="Image URL"
                    />

                    <input
                        className="form-control mb-3"
                        value={user.name}
                        onChange={(e) => setUser({ ...user, name: e.target.value })}
                    />

                    <input
                        className="form-control mb-3"
                        value={user.email}
                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                    />

                    <input
                        className="form-control mb-3"
                        value={user.mobile}
                        onChange={(e) => setUser({ ...user, mobile: e.target.value })}
                    />

                    <button className="btn btn-primary">
                        Update User
                    </button>

                </form>
            </div>

        </div>
    )
}

export default EditUser