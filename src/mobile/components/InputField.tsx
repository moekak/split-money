interface InputFieldProps {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  icon: React.ReactNode;
  rightElement?: React.ReactNode;
}
const InputField: React.FC<InputFieldProps> = ({
  id,
  label,
  type,
  placeholder,
  icon,
  rightElement,
}) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <label htmlFor={id} className="text-sm font-semibold text-[#414752] ml-1 ">
        {label}
      </label>
      {rightElement}
    </div>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#717783] group-focus-within:text-[#005dac] transition-colors duration-200">
        {icon}
      </div>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="
          w-full pl-12 pr-4 py-4
          bg-[#f2f4f7] border-none rounded-xl
           text-[#191c1e]
          placeholder:text-[#717783]
          focus:ring-2 focus:ring-[#005dac] focus:bg-white
          transition-all duration-200 outline-none
          text-base
        "
      />
    </div>
  </div>
);

export default InputField;
