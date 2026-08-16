import { Plus, CalendarDays } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";
export default function TaskForm({
  taskText,
  setTaskText,
  dueDate,
  setDueDate,
  handleSubmit,
  startEditing,
}) {
  const [openCalendar, setOpenCalendar] = useState(false);
  return (
    <div className="flex flex-col gap-4 mt-10 justify-center items-center">
      <div className="flex gap-4 items-start">
        <form
          onSubmit={handleSubmit}
          className="flex-1 w-120 lg:w-200 bg-white rounded-xl border 
          border-neutral-200 shadow-sm p-2"
        >
          <input
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            placeholder="Add a new task..."
            className="w-full bg-transparent px-3 py-2 outline-none"
          />

          <button
            type="submit"
            disabled={!taskText.trim()}
            className="mt-2 w-30 flex items-center gap-1.5 text-rounded-lg
       bg-transparent px-4 py-2 text-sm font-medium text-amber-800/60 
       transition-all hover:bg-amber-900/10 active:scale-95 
       disabled:pointer-events-none disabled:opacity-50 border rounded-xl"
          >
            {" "}
            <Plus className="h-4 w-4 stroke-[3]" />{" "}
            {startEditing ? "Update" : "Add"}
          </button>
        </form>

        <div className="relative self-start">
          <button
            type="button"
            onClick={() => setOpenCalendar(!openCalendar)}
            className="flex items-center gap-2 px-4 py-3 bg-white border border-amber-900/30 rounded-xl hover:bg-neutral-100 transition"
          >
            <CalendarDays className="w-5 h-5" />

            {dueDate
              ? dueDate.toLocaleString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "Set due date"}
          </button>

          {openCalendar && (
            <div
              className="absolute top-full right-0 mt-2 z-50 bg-white 
               rounded-xl border border-amber-900/30 p-1 
              text-amber-900/90 shadow-sm "
            >
              <DatePicker
                selected={dueDate}
                onChange={(date) => {
                  setDueDate(date);
                  setOpenCalendar(false);
                }}
                inline
                showTimeSelect
                timeFormat="HH:mm"
                timeIntervals={15}
                dateFormat="dd MMM yyyy HH:mm"
              />
            </div>
          )}
        </div>
      </div>

      {/* Add Button */}
    </div>
  );
}
