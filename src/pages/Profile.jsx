import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

function Profile() {
    const { id } = useParams();
    const users = useSelector((state) => state.users.users);
    const user = users.find((u) => u.id == id);

    if (!user) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger" role="alert">
                    User not found!
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <div className="card mx-auto w-50 text-center p-4">
                <h3>User Profile</h3>
                <img src={user.image} alt={user.name} className="img-fluid mb-3 align-self-center" style={{ maxWidth: '200px' }} />
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Mobile:</strong> {user.mobile}</p>
            </div>
        </div>
    );
}

export default Profile;