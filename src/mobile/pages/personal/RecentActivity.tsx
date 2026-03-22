import Icon from "@/common/components/Icon";
interface ActivityItem {
  id: number;
  icon: string;
  iconColor: string;
  iconBg: string;
  title: string;
  subtitle: string;
  amount: string;
  status: string;
  statusColor: string;
  border: boolean;
}

interface ActivityGroup {
  date: string;
  items: ActivityItem[];
}

const ACTIVITY_GROUPS: ActivityGroup[] = [
  {
    date: "2026-03-20",
    items: [
      {
        id: 1,
        icon: "devices",
        iconColor: "text-[#005dac]",
        iconBg: "bg-[#005dac]/10",
        title: "Apple Store Soho",
        subtitle: "Electronics • 2:45 PM",
        amount: "- ¥ 12,400",
        status: "Completed",
        statusColor: "text-[#006e1c]",
        border: true,
      },
      {
        id: 2,
        icon: "local_taxi",
        iconColor: "text-[#006e1c]",
        iconBg: "bg-[#006e1c]/10",
        title: "Uber",
        subtitle: "Transport • 11:30 AM",
        amount: "- ¥ 1,850",
        status: "Completed",
        statusColor: "text-[#006e1c]",
        border: true,
      },
      {
        id: 3,
        icon: "coffee",
        iconColor: "text-[#944700]",
        iconBg: "bg-[#944700]/10",
        title: "Blue Bottle Coffee",
        subtitle: "Dining • 8:15 AM",
        amount: "- ¥ 680",
        status: "Completed",
        statusColor: "text-[#006e1c]",
        border: true,
      },
    ],
  },
  {
    date: "2026-03-21",
    items: [
      {
        id: 4,
        icon: "restaurant",
        iconColor: "text-[#944700]",
        iconBg: "bg-[#944700]/10",
        title: "Blue Ribbon Brasserie",
        subtitle: "Dining • 8:30 PM",
        amount: "- ¥ 8,250",
        status: "Pending",
        statusColor: "text-[#944700]",
        border: true,
      },
      {
        id: 5,
        icon: "shopping_basket",
        iconColor: "text-[#006e1c]",
        iconBg: "bg-[#006e1c]/10",
        title: "Whole Foods Market",
        subtitle: "Groceries • 5:10 PM",
        amount: "- ¥ 4,320",
        status: "Completed",
        statusColor: "text-[#006e1c]",
        border: false,
      },
    ],
  },
];

const RecentActivity: React.FC = () => (
  <section className="space-y-6">
    <div className="flex justify-between items-center px-6">
      <h3 className="text-xl font-bold text-[#191c1e]">Recent Activity</h3>
      <button className="text-[#005dac] text-sm font-bold px-4 py-1.5 bg-[#005dac]/10 rounded-full">
        View History
      </button>
    </div>

    <div className="space-y-6">
      {ACTIVITY_GROUPS.map((group) => (
        <div key={group.date} className="space-y-2">
          {/* Date Header */}
          <h4 className="text-[11px] py-1 tracking-widest text-[#414752]/70 pl-4 bg-[#e6e8eb] border-y border-[#c1c6d4]">
            {group.date}
          </h4>

          {/* Items */}
          <div className="space-y-1 px-6">
            {group.items.map((item) => (
              <div
                key={item.id}
                className={`flex items-center gap-4 py-3 ${
                  item.border ? "border-b border-[#c1c6d4]/10" : ""
                }`}
              >
                <div
                  className={`w-10 h-10 flex items-center justify-center rounded-md ${item.iconBg} ${item.iconColor}`}
                >
                  <Icon name={item.icon} className="text-2xl" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[#191c1e] text-sm truncate">{item.title}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-black text-[#191c1e]">{item.amount}</p>
                  <p
                    className={`text-[10px] font-bold uppercase tracking-widest ${item.statusColor}`}
                  >
                    {item.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default RecentActivity;
