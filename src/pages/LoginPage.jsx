import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoIosPhonePortrait } from "react-icons/io";
import LoginOption from "../components/LoginOption/LoginOption";

const logoSize = 30;

const options = [
  {
    name: "Facebook",
    logo: <FaFacebook size={logoSize} color="#1877F2" />,
  },
  {
    name: "Google",
    logo: <FcGoogle size={logoSize} />,
  },
  {
    name: "Apple",
    logo: (
      <div className="rounded-full p-[4px] flex justify-center items-center bg-black  w-8 aspect-square">
        <FaApple size={20} color="white" />
      </div>
    ),
  },
  {
    name: "Twitter",
    logo: <FaTwitter size={logoSize} color="#1DA1F2" />,
  },
  {
    name: "Email",
    logo: <MdEmail size={logoSize} />,
  },
  {
    name: "Phone",
    logo: <IoIosPhonePortrait size={logoSize} />,
  },
];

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
          {options.map((option, index) => (
            <LoginOption logo={option.logo} name={option.name} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
