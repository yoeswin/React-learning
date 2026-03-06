import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { deleteUser } from "../features/userSlice";

function UserList() {
    const dispatch = useDispatch();
    const users = useSelector(state => state.users.users);

    return (
        <div className="container mt-5">

            <h3>User List</h3>

            <table className="table table-bordered">

                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Edit</th>
                    </tr>
                </thead>

                <tbody>

                    {users.map(user => (
                        <tr key={user.id}>
                            <td><img src={user.image} alt={user.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '50%' }} /></td>
                            <td><Link to={`/profile/${user.id}`}>{user.name}</Link></td>
                            <td>{user.email}</td>
                            <td>{user.mobile}</td>

                            <td>
                                <Link
                                    className="btn btn-warning mx-2 py-1"
                                    to={`/edit/${user.id}`}>Edit
                                </Link>
                                <button
                                    className="btn btn-danger mx-2 py-1"
                                    onClick={() => {
                                        console.log("delete", user.id)
                                        dispatch(deleteUser({ id: user.id }));
                                    }}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                </tbody>

            </table>

            <Link className="btn btn-success" to="/users">
                Add User
            </Link>

        </div >
    )
}

export default UserList