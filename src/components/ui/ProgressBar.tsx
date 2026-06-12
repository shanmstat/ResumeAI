import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  label?: string;
  showValue?: boolean;
  className?: string;
  color?: "blue" | "green" | "yellow" | "red" | "purple";
}

const colorMap = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  yellow: "bg-yellow-500",
  red: "bg-red-500",
  purple: "bg-purple-500",
};

function autoColor(value: number): "green" | "yellow" | "red" {
  if (value >= 80) return "green";
  if (value >= 60) return "yellow";
  return "red";
}

export default function ProgressBar({ value, label, showValue = true, className, color }: ProgressBarProps) {
  const resolvedColor = color || autoColor(value);
  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-1 flex justify-between text-xs text-gray-600 dark:text-gray-400">
          {label && <span>{label}</span>}
          {showValue && <span>{value}%</span>}
        </div>
      )}
      <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className={cn("h-2 rounded-full transition-all duration-700", colorMap[resolvedColor])}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}
