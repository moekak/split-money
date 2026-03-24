import Icon from "@/common/components/Icon";

const OutlinedField: React.FC<{
  label: string;
  icon?: string;
  value?: string;
  type?: string;
  readOnly?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ label, icon, value, type = "text", readOnly = false, onChange }) => (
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
          type={type}
          value={value}
          readOnly={readOnly}
          onChange={onChange}
          placeholder={label}
          className={`[&::-webkit-calendar-picker-indicator]:hidden appearance-none block w-full h-14 ${icon ? "pl-12" : "pl-3"}  pr-4 bg-transparent border border-[#c1c6d4] rounded-lg focus:border-[#005dac] focus:border-2 focus:ring-0 text-[#191c1e] placeholder:text-transparent outline-none cursor-pointer`}
        />
      </div>
    </div>
  </div>
);

export default OutlinedField;
