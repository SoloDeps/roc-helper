import Image from "next/image";
import { formatNumber } from "@/lib/utils";

interface ResourceItemProps {
  icon?: string;
  name?: string;
  amount?: number;
  difference?: number;
  compareMode?: boolean;
}

export function ResourceItem({
  icon,
  name,
  amount,
  difference,
  compareMode = false,
}: ResourceItemProps) {
  if (!icon && !name && amount === undefined) return null;

  const displayAmount =
    compareMode && difference !== undefined ? difference : amount;
  const isPositive = compareMode && (displayAmount ?? 0) >= 0;
  const isNegative = compareMode && (displayAmount ?? 0) < 0;

  return (
    <div className="flex items-center min-h-[60px] gap-2 px-1 md:px-2 py-1.5">
      {icon && (
        <Image
          src={icon}
          alt={name || ""}
          className="size-7 md:size-8 object-contain shrink-0 select-none"
          draggable={false}
          width={28}
          height={28}
        />
      )}
      <div className="flex flex-col min-w-0">
        {name && (
          <span
            title={name}
            className="text-[10px] font-medium leading-tight uppercase line-clamp-3"
          >
            {name}
          </span>
        )}
        {displayAmount !== undefined && (
          <span
            className={`text-sm font-bold leading-tight ${
              compareMode
                ? isPositive
                  ? "text-green-500"
                  : isNegative
                    ? "text-red-500"
                    : ""
                : ""
            }`}
          >
            {compareMode && displayAmount > 0 ? "+" : ""}
            {formatNumber(displayAmount)}
          </span>
        )}
      </div>
    </div>
  );
}
