import { FcGoogle } from "react-icons/fc";

interface SocialButtonProps {
  onClick?: () => void;
  type: "login" | "signup";
}

const GoogleButton: React.FC<SocialButtonProps> = ({ onClick, type }) => (
  <button
    type="button"
    onClick={onClick}
    className="
      w-full py-4 flex items-center justify-center gap-3
      bg-[#e6e8eb] text-[#004786]
       font-bold text-md rounded-xl
      hover:bg-[#e0e3e6] active:scale-[0.98]
      transition-all duration-200 
    "
  >
    <FcGoogle size={20} />
    <p className="mt-0.75">{type == "login" ? "Continue with Google" : "Sign up with Google"}</p>
  </button>
);

export default GoogleButton;
