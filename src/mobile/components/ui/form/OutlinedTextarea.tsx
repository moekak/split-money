import Icon from "@/common/components/Icon";

const OutlinedTextarea: React.FC<{
  label: string;
  icon?: string;
  value?: string;
  readOnly?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}> = ({ label, icon, value, readOnly = false, onChange }) => (
  <div className="px-4">
    <div className="relative group">
      <div className="absolute -top-2.5 left-3 px-1 bg-white text-xs font-medium text-[#717783] group-focus-within:text-[#005dac] z-10 transition-colors">
        {label}
      </div>
      <div className="relative flex items-start">
        {icon && (
          <div className="absolute left-4 top-4 pointer-events-none">
            <Icon
              name={icon}
              className="text-[#717783] group-focus-within:text-[#005dac] transition-colors text-base"
            />
          </div>
        )}

        <textarea
          value={value}
          readOnly={readOnly}
          onChange={onChange}
          placeholder={label}
          rows={3}
          className={`block w-full ${icon ? "pl-12" : "pl-3"}  pr-4 py-4 bg-transparent border border-[#c1c6d4] rounded-lg focus:border-[#005dac] focus:border-2 focus:ring-0 text-[#191c1e] placeholder:text-transparent outline-none resize-none`}
        />
      </div>
    </div>
  </div>
);

export default OutlinedTextarea;
