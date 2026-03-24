import Icon from "@/common/components/Icon";
import { ROUTES } from "@/common/constants/routes";
import { Link } from "react-router-dom";

interface NavItem {
  icon: string;
  label: string;
  route: string;
  active?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { icon: "home", label: "Home", route: ROUTES.PERSONAL.DASHBOARD, active: true },
  { icon: "receipt_long", label: "History", route: ROUTES.PERSONAL.TRANSACTIONS },
  { icon: "group", label: "Groups", route: ROUTES.SHARED.DASHBOARD },
  { icon: "settings", label: "Settings", route: ROUTES.SETTINGS },
];

const BottomNavBar: React.FC = () => (
  <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/90 backdrop-blur-md border-t border-[#c1c6d4]/10 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] rounded-t-3xl">
    {NAV_ITEMS.map((item) => (
      <Link
        key={item.label}
        to={item.route}
        className={`flex flex-col items-center justify-center px-5 py-1 rounded-2xl active:scale-90 duration-150 transition-all ${
          item.active ? "bg-[#005dac]/10 text-[#005dac]" : "text-slate-500 hover:text-[#005dac]"
        }`}
      >
        <Icon name={item.icon} filled={item.active ?? false} />
        <span className="text-[10px] font-bold uppercase tracking-wider mt-1">{item.label}</span>
      </Link>
    ))}
  </nav>
);

export default BottomNavBar;
