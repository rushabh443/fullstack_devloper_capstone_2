import React, { useState } from "react";
import Header from "../Header/Header";
import "../Login/Login.css";

const Register = () => {
    const [userName, setUserName] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const register = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("/djangoapp/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    userName,
                    firstName,
                    lastName,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (data.status === "Authenticated") {
                sessionStorage.setItem("username", data.userName);
                window.location.href = "/";
            } else {
                alert(data.message || "Registration failed.");
            }
        } catch (error) {
            alert("Unable to connect to the server.");
        }
    };

    return (
        <div>
            <Header />

            <div className="container mt-5">
                <div className="card shadow p-4 mx-auto"
                     style={{maxWidth: "500px"}}>

                    <h2 className="text-center mb-4">Sign-up</h2>

                    <form onSubmit={register}>

                        <div className="mb-3">
                            <label htmlFor="username">Username</label>
                            <input id="username" type="text"
                                className="form-control"
                                placeholder="Username"
                                value={userName}
                                onChange={e => setUserName(e.target.value)}
                                required />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="firstname">First Name</label>
                            <input id="firstname" type="text"
                                className="form-control"
                                placeholder="First Name"
                                value={firstName}
                                onChange={e => setFirstName(e.target.value)}
                                required />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="lastname">Last Name</label>
                            <input id="lastname" type="text"
                                className="form-control"
                                placeholder="Last Name"
                                value={lastName}
                                onChange={e => setLastName(e.target.value)}
                                required />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="email">Email</label>
                            <input id="email" type="email"
                                className="form-control"
                                placeholder="Email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password">Password</label>
                            <input id="password" type="password"
                                className="form-control"
                                placeholder="Password"
                                value={password}
                                minLength={8}
                                onChange={e => setPassword(e.target.value)}
                                required />
                        </div>

                        <button type="submit"
                            className="btn btn-primary w-100">
                            Register
                        </button>

                        <p className="text-center mt-3">
                            Already registered?
                            <a href="/login"> Login</a>
                        </p>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
