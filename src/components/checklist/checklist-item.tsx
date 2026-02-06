"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface ChecklistItemProps {
  id: string;
  label: string;
  isCompleted: boolean;
  onToggle: (id: string) => void;
}

export function ChecklistItem({
  id,
  label,
  isCompleted,
  onToggle,
}: ChecklistItemProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
      <Checkbox
        id={id}
        checked={isCompleted}
        onCheckedChange={() => onToggle(id)}
      />
      <label
        htmlFor={id}
        className={cn(
          "text-sm cursor-pointer flex-1",
          isCompleted
            ? "line-through text-gray-400 dark:text-gray-500"
            : "text-gray-700 dark:text-gray-300"
        )}
      >
        {label}
      </label>
    </div>
  );
}
