import React from "react";
import { ArrowLeft } from "lucide-react";

const LoginModal = () => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      
      {/* Modal Box */}
      <div className="bg-white w-[400px] rounded-2xl p-6 relative shadow-lg">
        
        {/* Back Arrow */}
        <button className="absolute left-4 top-4 text-gray-600 hover:text-black">
          <ArrowLeft size={20} />
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="bg-yellow-400 w-16 h-16 flex items-center justify-center rounded-xl">
            <span className="font-bold text-lg">blinkit</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-center text-xl font-semibold">
         India's last minute app
        </h2>
        <p className="text-center text-gray-600 mt-1">
          Log in or Sign up
        </p>

        {/* Input */}
        <div className="mt-6 flex items-center border rounded-xl px-3 py-3">
          <span className="text-gray-600 mr-2">+91</span>
          <input
            type="text"
            placeholder="Enter mobile number"
            className="w-full outline-none text-sm"
          />
        </div>

        {/* Button */}
        <button className="w-full mt-5 bg-gray-300 text-white py-3 rounded-xl font-medium">
          Continue
        </button>

        {/* Terms */}
        <p className="text-xs text-gray-500 text-center mt-4">
          By continuing, you agree to our{" "}
          <span className="underline cursor-pointer">Terms of service</span> &{" "}
          <span className="underline cursor-pointer">Privacy policy</span>
        </p>

      </div>
    </div>
  );
};

export default LoginModal;