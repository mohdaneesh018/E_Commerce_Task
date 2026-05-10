import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Register = () => {
    const { register } = useContext(AuthContext);

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await register(formData);

        if (response.success) {
            navigate("/");
        } else {
            toast.error(response.message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 space-y-4"
            >
                <h2 className="text-3xl font-bold text-center">
                    Register
                </h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    className="w-full border p-3 rounded-lg"
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    className="w-full border p-3 rounded-lg"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    className="w-full border p-3 rounded-lg"
                    onChange={handleChange}
                />

                <button className="w-full bg-black text-white py-3 rounded-lg">
                    Register
                </button>

                <p className="text-center text-sm">
                    Already have account?
                    <Link
                        to="/login"
                        className="text-blue-500 ml-1"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Register;