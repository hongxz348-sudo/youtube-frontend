import { format } from "date-fns";
import { CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function parseDateTime(value) {
  if (!value) return undefined;

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function toDateTimeLocal(date) {
  const pad = (number) => String(number).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function DateTimePicker({
  value,
  onChange,
  label,
  placeholder,
  includeTime = true,
  align = "center",
}) {
  const selectedDate = parseDateTime(value);
  const timeValue = selectedDate
    ? `${String(selectedDate.getHours()).padStart(2, "0")}:${String(
        selectedDate.getMinutes()
      ).padStart(2, "0")}`
    : "";

  const handleDateSelect = (date) => {
    if (!date) return;

    const nextDate = new Date(date);
    if (!includeTime) {
      onChange(toDateTimeLocal(nextDate).slice(0, 10));
      return;
    }

    if (selectedDate) {
      nextDate.setHours(
        selectedDate.getHours(),
        selectedDate.getMinutes(),
        0,
        0
      );
    } else {
      nextDate.setHours(0, 0, 0, 0);
    }

    onChange(toDateTimeLocal(nextDate));
  };

  const handleTimeChange = (event) => {
    const [hours, minutes] = event.target.value.split(":").map(Number);
    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return;

    const nextDate = selectedDate ? new Date(selectedDate) : new Date();
    nextDate.setHours(hours, minutes, 0, 0);
    onChange(toDateTimeLocal(nextDate));
  };

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            data-empty={!selectedDate}
            className="h-10 w-full min-w-0 justify-start overflow-hidden rounded-lg px-3 text-left font-normal data-[empty=true]:text-ink-soft"
          />
        }
      >
        <CalendarDays className="shrink-0" />
        <span
          className="min-w-0 truncate"
          title={
            selectedDate
              ? format(selectedDate, includeTime ? "PPP p" : "PPP")
              : placeholder
          }
        >
          {selectedDate
            ? format(selectedDate, includeTime ? "PP p" : "PP")
            : placeholder}
        </span>
      </PopoverTrigger>

      <PopoverContent
        align={align}
        className="w-auto max-w-[calc(100vw-2rem)] p-0"
      >
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleDateSelect}
          captionLayout="dropdown"
        />
        {includeTime && (
          <div className="border-t border-line p-3">
            <label
              htmlFor={`${label}-time`}
              className="mb-2 block text-xs font-medium text-ink-soft"
            >
              {label}
            </label>
            <Input
              id={`${label}-time`}
              type="time"
              value={timeValue}
              onChange={handleTimeChange}
            />
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
