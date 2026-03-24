import History from "@/mobile/components/History";
import BottomNavBar from "@/mobile/components/ui/BottomNavBar";
import { CalendarCustomDays } from "@/mobile/components/ui/calender/CalendarCustomDays";

const Transaction: React.FC = () => {
  return (
    <>
      <CalendarCustomDays />
      <History />
      <BottomNavBar />
    </>
  );
};

export default Transaction;
