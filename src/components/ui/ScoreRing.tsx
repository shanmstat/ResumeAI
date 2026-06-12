"use client";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  score: number;
  size?: "sm" | "md" | "lg";
  label?: string;
  showLabel?: boolean;
  className?: string;
}

function getColor(score: number) {
  if (score >= 80) return { stroke: "#22c55e", text: "text-green-500" };
  if (score >= 60) return { stroke: "#f59e0b", text: "text-yellow-500" };
  return { stroke: "#ef4444", text: "text-red-500" };
}

const sizeMap = {
  sm: { svgSize: 64, r: 26, strokeWidth: 5, fontSize: "text-sm" },
  md: { svgSize: 96, r: 38, strokeWidth: 7, fontSize: "text-xl" },
  lg: { svgSize: 128, r: 52, strokeWidth: 8, fontSize: "text-2xl" },
};

export default function ScoreRing({ score, size = "md", label, showLabel = true, className }: ScoreRingProps) {
  const { svgSize, r, strokeWidth, fontSize } = sizeMap[size];
  const { stroke, text } = getColor(score);
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div className="relative" style={{ width: svgSize, height: svgSize }}>
        <svg width={svgSize} height={svgSize} className="-rotate-90">
          <circle cx={svgSize / 2} cy={svgSize / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={strokeWidth} className="dark:stroke-gray-700" />
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn("font-bold", fontSize, text)}>{score}</span>
        </div>
      </div>
      {showLabel && label && <span className="text-xs text-gray-500 dark:text-gray-400 text-center">{label}</span>}
    </div>
  );
}
