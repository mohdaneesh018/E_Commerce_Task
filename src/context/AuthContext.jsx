import {
    createContext,
    useContext,
    useState,
    useEffect,
} from "react";


export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser =
            localStorage.getItem("user");

        return savedUser
            ? JSON.parse(savedUser)
            : null;
    });

    useEffect(() => {
        const userData = localStorage.getItem("user");

        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);


    const register = async (formData) => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("token", data.token);

                localStorage.setItem("user", JSON.stringify(data.user));

                setUser(data.user);

                return {
                    success: true,
                };
            } else {
                return {
                    success: false,
                    message: data.message,
                };
            }
        } catch (error) {
            return {
                success: false,
                message: error.message,
            };
        }
    };


    const login = async (formData) => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("token", data.token);

                localStorage.setItem("user", JSON.stringify(data.user));

                setUser(data.user);

                return {
                    success: true,
                };
            } else {
                return {
                    success: false,
                    message: data.message,
                };
            }
        } catch (error) {
            return {
                success: false,
                message: error.message,
            };
        }
    };


    const logout = () => {
        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setUser(null);
    };

    useEffect(() => {
        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );
    }, [user]);

    return (
        <AuthContext.Provider
            value={{
                user,
                register,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;