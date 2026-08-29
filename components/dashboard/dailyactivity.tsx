"use client";

import { CalendarDays } from "lucide-react";

interface DayActivity {
  date: string;
  tasks: number;
}

interface DailyActivityProps {
  activities?: DayActivity[];
}

const mockActivities: DayActivity[] = [
  { date: "2026-08-17", tasks: 4 },
  { date: "2026-08-16", tasks: 2 },
  { date: "2026-08-15", tasks: 0 },
  { date: "2026-08-14", tasks: 3 },
  { date: "2026-08-13", tasks: 1 },
  { date: "2026-08-12", tasks: 0 },
  { date: "2026-08-11", tasks: 2 },
  { date: "2026-08-10", tasks: 4 },
  { date: "2026-08-09", tasks: 1 },
  { date: "2026-08-08", tasks: 0 },
  { date: "2026-08-07", tasks: 3 },
  { date: "2026-08-06", tasks: 2 },
  { date: "2026-08-05", tasks: 0 },
  { date: "2026-08-04", tasks: 1 },
  { date: "2026-08-03", tasks: 4 },
  { date: "2026-08-02", tasks: 2 },
  { date: "2026-08-01", tasks: 0 },
];

export default function DailyActivity({
  activities = mockActivities,
}: DailyActivityProps) {
  const getColor = (tasks: number) => {
    if (tasks === 0) return "bg-[#edf2f1]";
    if (tasks === 1) return "bg-[#b9d9cf]";
    if (tasks === 2) return "bg-[#6fae99]";
    if (tasks === 3) return "bg-[#2d7a5e]";

    return "bg-[#1a4d52]";
  };

  const totalTasks = activities.reduce(
    (sum, item) => sum + item.tasks,
    0
  );

  return (
    <div
      dir="rtl"
      className="w-full rounded-2xl border border-[#1a4d52]/10 bg-white p-5"
    >
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays
              size={17}
              className="text-[#1a4d52]"
            />

            <h3 className="text-sm font-bold text-[#10282b]">
              نشاطك اليومي
            </h3>
          </div>

          <p className="mt-1 text-[10px] text-[#809090]">
            تابع التزامك بالمراجعة والمهام اليومية
          </p>
        </div>

        <div className="text-left">
          <strong className="text-lg font-extrabold text-[#1a4d52]">
            {totalTasks}
          </strong>

          <p className="text-[9px] text-[#809090]">
            مهمة مكتملة
          </p>
        </div>
      </div>

      {/* Activity */}
      <div className="overflow-x-auto">
        <div className="min-w-[430px]">
          {/* Month labels */}
          <div className="mb-2 flex items-center">
            <div className="w-7 shrink-0" />

            <div className="flex flex-1 justify-between px-1 text-[9px] text-[#809090]">
              <span>ماي</span>
              <span>يونيو</span>
              <span>يوليو</span>
              <span>أغسطس</span>
            </div>
          </div>

          <div className="flex gap-2">
            {/* Weekday labels */}
            <div className="flex w-7 shrink-0 flex-col justify-between py-[1px] text-[8px] text-[#809090]">
              <span>أح</span>
              <span>إث</span>
              <span>ثل</span>
              <span>أر</span>
              <span>خم</span>
              <span>جم</span>
              <span>سب</span>
            </div>

            {/* Grid */}
            <div className="flex flex-1 gap-[4px]">
              {Array.from({ length: 12 }).map((_, weekIndex) => (
                <div
                  key={weekIndex}
                  className="flex flex-1 flex-col gap-[4px]"
                >
                  {Array.from({ length: 7 }).map((_, dayIndex) => {
                    const index = weekIndex * 7 + dayIndex;

                    const activity = activities[index];

                    return (
                      <div
                        key={`${weekIndex}-${dayIndex}`}
                        className={`aspect-square w-full rounded-[3px] ${
                          activity
                            ? getColor(activity.tasks)
                            : "bg-[#edf2f1]"
                        } transition-transform duration-150 hover:scale-125`}
                        title={
                          activity
                            ? `${activity.tasks} مهام`
                            : "لا توجد مهام"
                        }
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[9px] text-[#809090]">
          آخر 12 أسبوعًا
        </span>

        <div className="flex items-center gap-1.5">
          <span className="text-[9px] text-[#809090]">
            أقل
          </span>

          <span className="size-2.5 rounded-[2px] bg-[#edf2f1]" />
          <span className="size-2.5 rounded-[2px] bg-[#b9d9cf]" />
          <span className="size-2.5 rounded-[2px] bg-[#6fae99]" />
          <span className="size-2.5 rounded-[2px] bg-[#2d7a5e]" />
          <span className="size-2.5 rounded-[2px] bg-[#1a4d52]" />

          <span className="text-[9px] text-[#809090]">
            أكثر
          </span>
        </div>
      </div>
    </div>
  );
}