import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Auth() {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);

    async function handleSubmit(e) {
        e.preventDefault();

        const endpoint = isLogin ? "login" : "register";
        const res = await fetch(`/api/auth/${endpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: user,
                password: password
            })
        }
        );

        const data = await res.json();

        if (isLogin) {
            login(data.token);
            navigate("/dashboard");
        } else {
            alert("Registered successfully!");
            setIsLogin(true);
            setUser("");
            setPassword("");
        }
    }

    return (
        <div className="auth-page">
            <form
                onSubmit={handleSubmit}
                className="auth-form"
            >
                <h1>
                    {isLogin
                        ? "Login"
                        : "Register"}
                </h1>
                <input
                    type="text"
                    placeholder="Username"
                    value={user}
                    onChange={(e) =>
                        setUser(
                            e.target.value
                        )
                    }
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(
                            e.target.value
                        )
                    }
                />
                <button
                    type="submit"
                >
                    {isLogin
                        ? "Login"
                        : "Register"}
                </button>
                <p>
                    {isLogin
                        ? "Don't have an account?"
                        : "Already have an account?"}
                    {" "}
                    <button
                        type="button"
                        className="link-button"
                        onClick={() =>
                            setIsLogin(
                                !isLogin
                            )
                        }
                    >
                        {isLogin
                            ? "Register"
                            : "Login"}
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Auth;