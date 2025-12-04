import React from "react";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa6";
import { toast } from "react-toastify";

const GoogleButton = () => {
    const navigate = useNavigate();

    const login = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                // tokenResponse contains access_token (we’ll exchange it)
                const res = await axios.post("http://localhost:4000/api/v1/auth/google", {
                    token: tokenResponse.credential || tokenResponse.access_token,
                });

                localStorage.setItem("token", res.data.token);
                localStorage.setItem("user", JSON.stringify(res.data.user));
                toast.success("Google login successful!");
                navigate("/");
            } catch (error) {
                console.error("Google Login Error:", error);
                toast.error("Google login failed");
            }
        },
        onError: () => {
            console.log("Google Login Failed");
        },
    });

    return (
        <button onClick={() => login()} class="flex items-center justify-center w-full bg-white border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-lg hover:bg-gray-50 transition duration-200 cursor-pointer ">
            <FaGoogle className=' mr-2 text-red-500 ' /> Google
        </button>
    );
};

export default GoogleButton;
