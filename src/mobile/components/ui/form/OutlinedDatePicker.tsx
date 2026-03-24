import Icon from "@/common/components/Icon";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { useState } from "react";

const OutlinedField: React.FC<{
  label: string;
  icon?: string;
  value?: string;
  type?: string;
  readOnly?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ label, icon, value, type = "text", readOnly = false, onChange }) => {
  const [isOpen, setIsOpen] = useState(false); // ← 追加

  const isDateType = type === "date";

  return (
    <div>
      <div className="px-4">
        <div className="relative group">
          <div className="absolute -top-2.5 left-3 px-1 bg-white text-xs font-medium text-[#717783] group-focus-within:text-[#005dac] z-10 transition-colors">
            {label}
          </div>
          <div className="relative flex items-center">
            {icon && (
              <div className="absolute left-4 pointer-events-none">
                <Icon
                  name={icon}
                  className="text-[#717783] group-focus-within:text-[#005dac] transition-colors text-base"
                />
              </div>
            )}
            <input
              type={isDateType ? "text" : type} // dateはtextとして扱う
              value={value}
              onChange={() => {}}
              onClick={() => setIsOpen(true)} // ← クリックで開く
              placeholder={label}
              className={`[&::-webkit-calendar-picker-indicator]:hidden appearance-none block w-full h-14 ${
                icon ? "pl-12" : "pl-3"
              } pr-4 bg-transparent border border-[#c1c6d4] rounded-lg focus:border-[#005dac] focus:border-2 focus:ring-0 text-[#191c1e] placeholder:text-transparent outline-none cursor-pointer`}
            />
          </div>
        </div>
      </div>

      {/* オーバーレイ */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/30 z-30" onClick={() => setIsOpen(false)} />
      )}

      {/* カレンダー */}
      <div
        className={`fixed bottom-20 bg-white w-full z-40 transition-transform duration-300 ease-out ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DateCalendar
            onChange={() => setIsOpen(false)} // 日付選択で閉じる
            sx={{
              width: "100%",
              margin: 0,
              "& .MuiPickersCalendarHeader-root": {
                paddingLeft: "16px",
                paddingRight: "16px",
              },
              "& .MuiDayCalendar-header": {
                justifyContent: "space-around",
              },
              "& .MuiDayCalendar-weekContainer": {
                justifyContent: "space-around",
              },
            }}
          />
        </LocalizationProvider>
      </div>
    </div>
  );
};

export default OutlinedField;
