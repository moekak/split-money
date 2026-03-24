import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "@/common/components/Icon";
import OutlinedField from "@/mobile/components/ui/form/OutlinedField";
import OutlinedTextarea from "@/mobile/components/ui/form/OutlinedTextarea";
import BottomNavBar from "@/mobile/components/ui/BottomNavBar";
import OutlinedDatePicker from "@/mobile/components/ui/form/OutlinedDatePicker";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface Category {
  id: string;
  icon: string;
  label: string;
}

// ---------------------------------------------------------------------------
// Dummy Data
// ---------------------------------------------------------------------------
const CATEGORIES: Category[] = [
  { id: "food", icon: "restaurant", label: "Food" },
  { id: "travel", icon: "directions_car", label: "Travel" },
  { id: "home", icon: "home", label: "Home" },
  { id: "shopping", icon: "shopping_bag", label: "Shop" },
  { id: "health", icon: "favorite", label: "Health" },
  { id: "entertain", icon: "movie", label: "Fun" },
  { id: "tech", icon: "devices", label: "Tech" },
  { id: "other", icon: "more_horiz", label: "Other" },
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

// Top App Bar
const TopAppBar: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <header className="flex items-center w-full px-4 h-16 sticky top-0 z-50 bg-white">
    <div className="flex items-center gap-4">
      <button
        onClick={onBack}
        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 active:scale-95 transition-all"
      >
        <Icon name="arrow_back" className="text-[#191c1e]" />
      </button>
      <h1 className="font-bold text-[#191c1e] text-xl">Add Expense</h1>
    </div>
  </header>
);

// Category Picker
const CategoryPicker: React.FC<{
  selected: string;
  onSelect: (id: string) => void;
}> = ({ selected, onSelect }) => (
  <section className="mb-8 px-4">
    <div className="flex justify-between items-center mb-4 px-1">
      <h2 className="text-[#191c1e] text-sm font-bold">Select Category</h2>
      <button className="flex items-center gap-1 text-xs font-bold text-[#005dac] bg-[#005dac]/8 px-3 py-1.5 rounded-full hover:bg-[#005dac]/15 active:scale-95 transition-all">
        <Icon name="tune" className="text-sm" />
        Edit
      </button>
    </div>
    <div className="grid grid-cols-4 gap-3">
      {CATEGORIES.map((cat) => {
        const isSelected = selected === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all active:scale-95 ${
              isSelected
                ? "bg-[#005dac] shadow-md"
                : "bg-white border border-[#c1c6d4]/20 hover:border-[#c1c6d4]"
            }`}
          >
            <Icon
              name={cat.icon}
              filled={isSelected}
              className={`text-2xl ${isSelected ? "text-white" : "text-[#414752]"}`}
            />
            <span
              className={`text-[11px] font-bold ${isSelected ? "text-white" : "text-[#414752]"}`}
            >
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  </section>
);

// Recurring Toggle
const RecurringToggle: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ checked, onChange }) => (
  <div className="bg-white border border-[#c1c6d4]/30 p-4 rounded-xl flex items-center justify-between mx-4">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-lg bg-[#005dac]/10 flex items-center justify-center text-[#005dac]">
        <Icon name="event_repeat" />
      </div>
      <div>
        <p className="text-[#191c1e] font-bold text-sm">Monthly Routine</p>
        <p className="text-[#414752] text-xs">Set as recurring expense</p>
      </div>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <div className="w-12 h-7 bg-[#e0e3e6] rounded-full peer peer-checked:bg-[#005dac] after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-[#717783] after:rounded-full after:h-[20px] after:w-[20px] after:transition-all peer-checked:after:translate-x-5 peer-checked:after:bg-white" />
    </label>
  </div>
);

// Bottom Action Bar
const BottomActionBar: React.FC<{ onSave: () => void }> = ({ onSave }) => (
  <div className="w-full pt-8 border-[#c1c6d4]/20 px-4 m-auto">
    <button
      onClick={onSave}
      className="w-full h-14 bg-[#005dac] text-white font-bold text-base rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-3"
    >
      <Icon name="check_circle" filled className="text-white" />
      Save Expense
    </button>
    <div className="h-4" />
  </div>
);

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
const AddExpense: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("food");
  const [recurring, setRecurring] = useState(false);

  return (
    <div className=" text-[#191c1e] min-h-screen flex flex-col">
      <TopAppBar onBack={() => navigate(-1)} />

      <main className="flex-1  pt-4 pb-32">
        <div className="space-y-6 mb-5">
          <OutlinedField label="Amount" type="number" />
          <OutlinedDatePicker
            label="Expense Date"
            readOnly
            // value={date ?? undefined}
            // onChange={setDate}
          />
          <OutlinedTextarea label="Merchant / Note" />
        </div>
        <CategoryPicker selected={selectedCategory} onSelect={setSelectedCategory} />
        <RecurringToggle checked={recurring} onChange={setRecurring} />
        <BottomActionBar onSave={() => {}} />
      </main>

      <BottomNavBar />
    </div>
  );
};

export default AddExpense;
