import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoIosPhonePortrait } from "react-icons/io";

const LoginPage = () => {
  return (
    <div className="flex items-center justify-center md:p-36 bg-gray-800 min-h-screen">
      <div className="flex flex-col border items-center justify-center px-12 py-8 gap-4 bg-white  w-screen h-screen md:w-[500px] md:h-auto md:rounded-md">
        <img className="w-48" src="/bugbox.svg" alt="bugbox logo" />
        <h1 className="text-4xl font-semibold =">Log in or sign up</h1>
        <p className="text-gray-500 =">
          Use your email or other service to continue with us
        </p>
        {/* login options */}
        <div className="space-y-3 my-2 w-full text-lg">
          <div className="rounded-full px-4 py-4 border border-black flex items-center  gap-2 cursor-pointer">
            <FaFacebook size={30} color="#1877F2" className="ml-4" />
            <p className="text-center w-full relative right-4">
              Continue with Facebook
            </p>
          </div>
          <div className="rounded-full px-4 py-4 border border-black flex items-center  gap-2 cursor-pointer">
            <FcGoogle size={30} className="ml-4" />
            <p className="text-center w-full relative right-4">
              Continue with Google
            </p>
          </div>
          <div className="rounded-full px-4 py-4 border border-black flex items-center  gap-2 cursor-pointer">
            <div className="rounded-full flex justify-center items-center bg-black ml-4 w-8 aspect-square">
              <FaApple size={20} color="white" />
            </div>

            <p className="text-center w-full relative right-4">
              Continue with Apple
            </p>
          </div>
          <div className="rounded-full px-4 py-4 border border-black flex items-center  gap-2 cursor-pointer">
            <FaTwitter size={30} className="ml-4" color="#1DA1F2" />
            <p className="text-center w-full relative right-4">
              Continue with Twitter
            </p>
          </div>
          <div className="rounded-full px-4 py-4 border border-black flex items-center  gap-2 cursor-pointer">
            <MdEmail size={30} className="ml-4" />

            <p className="text-center w-full relative right-4">
              Continue with Email
            </p>
          </div>
          <div className="rounded-full px-4 py-4 border border-black flex items-center  gap-2 cursor-pointer">
            <IoIosPhonePortrait size={30} className="ml-4" />

            <p className="text-center w-full relative right-4">
              Continue with Phone
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
