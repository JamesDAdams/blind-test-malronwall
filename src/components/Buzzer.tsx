import React from "react";
import { Bell } from "lucide-react";
import { BuzzerState } from "../contexts/GameContext";
import { useTheme } from "../contexts/ThemeContext";
interface BuzzerProps {
  state: BuzzerState;
  onClick: () => void;
  isMine: boolean;
  disabled: boolean;
}
export const Buzzer: React.FC<BuzzerProps> = ({
  state,
  onClick,
  isMine,
  disabled
}) => {
  const {
    theme
  } = useTheme();
  let bgColor = "bg-green-600 hover:bg-green-700";
  let label = "BUZZER!";
  if (state === "pressed") {
    if (isMine) {
      bgColor = "bg-yellow-600 hover:bg-yellow-700";
      label = "RELANCER";
    } else {
      bgColor = "bg-red-600 hover:bg-red-700";
      label = "BLOQUÉ";
    }
  }
  if (disabled) {
    bgColor = theme === "light" ? "bg-gray-200" : "bg-gray-700";
  }
  return <button onClick={onClick} disabled={disabled && !isMine} className={`
        ${bgColor} text-white font-bold
        rounded-full p-10 w-48 h-48 
        flex flex-col items-center justify-center 
        transition-all transform active:scale-90 
        shadow-lg hover:shadow-xl
        border-b-4 border-black/20
        active:border-b-0 active:translate-y-1
        ${disabled && theme === "light" ? "text-gray-500" : ""}
        ${disabled ? "cursor-not-allowed" : ""}
      `}>
      <Bell className="h-16 w-16 mb-2" />
      <span className="text-xl">{label}</span>
    </button>;
};