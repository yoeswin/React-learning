import { useRef } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../features/userSlice";
import { useNavigate } from "react-router-dom";

function AddUser() {

    const nameRef = useRef();
    const emailRef = useRef();
    const mobileRef = useRef();
    const imageRef = useRef();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const user = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            mobile: mobileRef.current.value,
            image: imageRef.current.value,
            id: Date.now()
        };
        dispatch(addUser(user));

        navigate("/");
    }

    return (
        <div className="container mt-5">

            <div className="card p-4">
                <h3>Add User</h3>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-3"
                        placeholder="Image URL"
                        ref={imageRef}
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Name"
                        ref={nameRef}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Email"
                        ref={emailRef}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Mobile"
                        ref={mobileRef}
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