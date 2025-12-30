import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register(){
    const [firstname, setfirst] = useState("");
    const [lastname, setlast] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [remember, setremember] = useState(false);
    const [error, setError] = useState(""); // 🔴 error message
    const navigate = useNavigate();

    function handleData(e){
        e.preventDefault();
        setError("");

        // ✅ Frontend Validation
        if (!firstname || !lastname || !email || !password) {
            setError("All fields are required");
            return;
        }

        if (firstname.length < 2 || lastname.length < 2) {
            setError("Name must be at least 2 characters");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        axios.post("http://localhost:3001/register", {
            firstname,
            lastname,
            email,
            password
        })
        .then(r => {
            console.log(r);
            if (r.data === "Already") {
                setError("Email is already registered");
            } else {
                navigate("/login");
            }
        })
        .catch(() => {
            setError("Something went wrong");
        });
    }

    return (
        <div className="w-screen h-screen bg-[#ECE7E2] flex items-center justify-center rounded-2xl">
            <div className="w-[90%] h-[90%] bg-[#ECE7E2] flex items-center justify-center rounded-2xl">
                <div className="p-10 mx-5 w-[40%] h-[90%] bg-[#ffffff] flex flex-col rounded-2xl">
                    
                    <div className="flex flex-col items-center">
                        <h1 className="text-2xl font-semibold">Welcome back</h1>
                        <h1>Please enter your details</h1>
                    </div>

                    <form className="my-10 mx-5" onSubmit={handleData}>

                        <div className="flex flex-col mb-2">
                            <label className="font-semibold" htmlFor="firstname">
                                Firstname
                            </label>
                            <input
                                className="outline-none"
                                type="text"
                                id="firstname"
                                value={firstname}
                                onChange={(e)=>setfirst(e.target.value)}
                            />
                            <div className="bg-black w-full h-[1px]"></div>
                        </div>

                        <div className="flex flex-col mb-2">
                            <label className="font-semibold" htmlFor="lastname">
                                Lastname
                            </label>
                            <input
                                className="outline-none"
                                type="text"
                                id="lastname"
                                value={lastname}
                                onChange={(e)=>setlast(e.target.value)}
                            />
                            <div className="bg-black w-full h-[1px]"></div>
                        </div>

                        <div>
                            <label htmlFor="email" className="font-semibold">
                                Email
                            </label><br />
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e)=>setemail(e.target.value)}
                                className="outline-none w-full"
                            />
                            <div className="bg-black w-full h-[1px]"></div>
                        </div>

                        <div className="mt-2">
                            <label htmlFor="password" className="font-semibold">
                                Password
                            </label><br />
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e)=>setpassword(e.target.value)}
                                className="outline-none w-full"
                            />
                            <div className="bg-black w-full h-[0.5px]"></div>
                        </div>

                        {/* 🔴 ERROR MESSAGE */}
                        {error && (
                            <div className="text-red-600 text-sm mt-3 text-center">
                                {error}
                            </div>
                        )}

                        <div className="flex flex-row gap-1 mt-5">
                            <input
                                checked={remember}
                                onChange={(e)=>setremember(e.target.checked)}
                                type="checkbox"
                            />
                            <h1>Remember me</h1>
                        </div>

                        <button
                            type="submit"
                            className="cursor-pointer w-[80%] mx-10 p-2 bg-[#2E2E2E] text-white rounded-3xl mt-5"
                        >
                            Sign Up
                        </button>

                        <div className="flex flex-row gap-2 mt-5 px-23">
                            <h1>Already have an account ?</h1>
                            <Link to="/login" className="font-medium">
                                Sign In
                            </Link>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;
