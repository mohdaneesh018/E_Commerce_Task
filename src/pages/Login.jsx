import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
    const { login } = useContext(AuthContext);

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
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

        const response = await login(formData);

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
                    Login
                </h2>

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
                    Login
                </button>

                <p className="text-center text-sm">
                    Don't have account?
                    <Link
                        to="/register"
                        className="text-blue-500 ml-1"
                    >
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;