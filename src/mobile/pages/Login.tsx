import React from "react";
import { HiOutlineWallet } from "react-icons/hi2";
import { FaLock } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";

import { Link } from "react-router-dom";
import { ROUTES } from "@/common/constants/routes";
import InputField from "@/mobile/components/ui/form/InputField";
import Divider from "@/mobile/components/ui/Divider";
import GoogleButton from "@/mobile/components/ui/button/GoogleButton";

const Login: React.FC = () => {
  return (
    <div className="bg-[#f7f9fc]  text-[#191c1e] min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-[#d4e3ff] blur-[120px]" />
        <div className="absolute -bottom-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#98f994] blur-[100px]" />
      </div>

      <main className="w-full max-w-110 flex flex-col items-center">
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#1976d2] mb-6 shadow-md text-white">
            <HiOutlineWallet size={28} />
          </div>
          <h1 className="font-extrabold text-3xl tracking-tight text-[#005dac] mb-2">SplitMoney</h1>
          <p className=" text-[#414752] text-base">Welcome back</p>
        </header>

        <div className="w-full bg-white rounded-4xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.06)] border border-[rgba(113,119,131,0.12)]">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <InputField
              id="email"
              label="Email Address"
              type="email"
              placeholder="name@example.com"
              icon={<IoMail size={18} />}
            />

            {/* Password */}
            <InputField
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={<FaLock size={16} />}
              rightElement={
                <a href="#" className="text-xs font-bold text-[#1976d2] hover:underline ">
                  Forgot Password?
                </a>
              }
            />

            {/* Submit */}
            <button
              type="submit"
              className="
                w-full py-4 rounded-xl mt-2
                bg-[#1976d2]
                text-white  font-bold text-lg
                shadow-md hover:shadow-lg active:scale-[0.98]
                transition-all duration-200
              "
            >
              Log In
            </button>

            <Divider />

            {/* Google */}
            <GoogleButton type="login" />
          </form>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className=" text-[#414752] text-sm">
            Don't have an account?{" "}
            <Link to={ROUTES.SIGNUP} className="font-bold text-[#1976d2] hover:underline ml-1">
              Sign Up
            </Link>
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Login;
