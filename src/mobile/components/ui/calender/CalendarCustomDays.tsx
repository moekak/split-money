import * as React from "react";
import { Calendar, CalendarDayButton } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { addDays } from "date-fns";
import { type DateRange } from "react-day-picker";

export function CalendarCustomDays() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(new Date().getFullYear(), 11, 8),
    to: addDays(new Date(new Date().getFullYear(), 11, 8), 10),
  });

  return (
    <Card className="w-full rounded-none border-0 ring-0 shadow-none p-0">
      <CardContent className="p-0">
        <Calendar
          mode="range"
          defaultMonth={range?.from}
          selected={range}
          onSelect={setRange}
          numberOfMonths={1}
          captionLayout="dropdown"
          className="[--cell-size:--spacing(10)] md:[--cell-size:--spacing(6)] pb-0.5"
          classNames={{
            weekday:
              "flex-1 text-[0.8rem] font-normal text-muted-foreground select-none border-r border-b border-[#c1c6d4] text-center py-1",
            weekdays: "flex border-l border-[#c1c6d4]",
          }}
          formatters={{
            formatMonthDropdown: (date) => date.toLocaleString("default", { month: "long" }),
          }}
          components={{
            DayButton: ({ children, modifiers, day, ...props }) => {
              const isWeekend = day.date.getDay() === 0 || day.date.getDay() === 6;
              return (
                <CalendarDayButton
                  day={day}
                  modifiers={modifiers}
                  {...props}
                  data-today={modifiers.today}
                  className="border-r border-b border-[#c1c6d4] p-1 w-full! h-full! rounded-none! data-[today=true]:bg-[#005dac]/10"
                >
                  <div className="flex flex-col justify-between items-start w-full h-full ">
                    <p
                      className={`text-[10px] text-gray-500 text-left leading-none ${modifiers.today ? "text-[#005dac] font-bold" : ""}`}
                    >
                      {children}
                    </p>
                    {!modifiers.outside && (
                      <span className="text-[10px] opacity-70 w-full text-right text-red-500">
                        {isWeekend ? "￥1,850" : "￥19,850"}
                      </span>
                    )}
                  </div>
                </CalendarDayButton>
              );
            },
          }}
        />
      </CardContent>
    </Card>
  );
}
