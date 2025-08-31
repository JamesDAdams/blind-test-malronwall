import React, { useState, createContext, useContext } from "react";
type Theme = "dark-purple" | "dark-red" | "dark-orange" | "light";
interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
const ThemeContext = createContext<ThemeContextType>({
  theme: "dark-purple",
  setTheme: () => {}
});
export const themes = {
  "dark-purple": {
    primary: "purple",
    background: "bg-gray-900",
    secondary: "bg-gray-800",
    tertiary: "bg-gray-700",
    accent: "text-purple-500",
    button: "bg-purple-600",
    buttonHover: "hover:bg-purple-700",
    text: "text-white",
    textSecondary: "text-gray-300",
    textAccent: "text-purple-500",
    border: "border-purple-500",
    success: "bg-purple-600",
    successHover: "hover:bg-purple-700",
    danger: "bg-red-600",
    dangerHover: "hover:bg-red-700",
    warning: "bg-yellow-600",
    warningHover: "hover:bg-yellow-700",
    focus: "focus:border-purple-500",
    icon: "text-purple-500",
    iconSecondary: "text-gray-400"
  },
  "dark-red": {
    primary: "red",
    background: "bg-gray-900",
    secondary: "bg-gray-800",
    tertiary: "bg-gray-700",
    accent: "text-red-500",
    button: "bg-red-600",
    buttonHover: "hover:bg-red-700",
    text: "text-white",
    textSecondary: "text-gray-300",
    textAccent: "text-red-500",
    border: "border-red-500",
    success: "bg-red-600",
    successHover: "hover:bg-red-700",
    danger: "bg-red-600",
    dangerHover: "hover:bg-red-700",
    warning: "bg-yellow-600",
    warningHover: "hover:bg-yellow-700",
    focus: "focus:border-red-500",
    icon: "text-red-500",
    iconSecondary: "text-gray-400"
  },
  "dark-orange": {
    primary: "orange",
    background: "bg-gray-900",
    secondary: "bg-gray-800",
    tertiary: "bg-gray-700",
    accent: "text-orange-500",
    button: "bg-orange-600",
    buttonHover: "hover:bg-orange-700",
    text: "text-white",
    textSecondary: "text-gray-300",
    textAccent: "text-orange-500",
    border: "border-orange-500",
    success: "bg-orange-600",
    successHover: "hover:bg-orange-700",
    danger: "bg-red-600",
    dangerHover: "hover:bg-red-700",
    warning: "bg-yellow-600",
    warningHover: "hover:bg-yellow-700",
    focus: "focus:border-orange-500",
    icon: "text-orange-500",
    iconSecondary: "text-gray-400"
  },
  light: {
    primary: "blue",
    background: "bg-white",
    secondary: "bg-white",
    tertiary: "bg-gray-50",
    accent: "text-blue-600",
    button: "bg-blue-600",
    buttonHover: "hover:bg-blue-700",
    text: "text-gray-900",
    textSecondary: "text-gray-600",
    textAccent: "text-blue-600",
    border: "border-blue-500",
    success: "bg-blue-600",
    successHover: "hover:bg-blue-700",
    danger: "bg-red-600",
    dangerHover: "hover:bg-red-700",
    warning: "bg-yellow-600",
    warningHover: "hover:bg-yellow-700",
    focus: "focus:border-blue-500",
    icon: "text-blue-600",
    iconSecondary: "text-gray-400"
  }
} as const;
export const ThemeProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [theme, setTheme] = useState<Theme>("dark-purple");
  return <ThemeContext.Provider value={{
    theme,
    setTheme
  }}>
      {children}
    </ThemeContext.Provider>;
};
export const useTheme = () => useContext(ThemeContext);