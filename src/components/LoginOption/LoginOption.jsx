import React from "react";

const LoginOption = ({ logo, name }) => {
  return (
    <div className="rounded-full px-4 py-4 border border-black flex items-center  gap-2 cursor-pointer">
      {logo}
      <p className="text-center w-full relative right-4">
        Continue with {name}
      </p>
    </div>
  );
};

export default LoginOption;
