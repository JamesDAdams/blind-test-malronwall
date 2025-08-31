import React from "react";
import { X, Moon, Sun, Check } from "lucide-react";
import { useTheme, themes } from "../contexts/ThemeContext";
interface SettingsModalProps {
  onClose: () => void;
}
export const SettingsModal: React.FC<SettingsModalProps> = ({
  onClose
}) => {
  const {
    theme,
    setTheme
  } = useTheme();
  const currentTheme = themes[theme];
  const themeOptions = [{
    id: "dark-purple",
    name: "Thème Violet",
    icon: Moon
  }, {
    id: "dark-red",
    name: "Thème Netflix",
    icon: Moon
  }, {
    id: "dark-orange",
    name: "Thème Plex",
    icon: Moon
  }, {
    id: "light",
    name: "Thème Clair",
    icon: Sun
  }] as const;
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`${currentTheme.secondary} rounded-lg p-6 max-w-md w-full`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-xl font-bold ${currentTheme.text}`}>
            Paramètres
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-4">
          <h3 className={`text-lg font-medium ${currentTheme.text} mb-3`}>
            Thème
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {themeOptions.map(({
            id,
            name,
            icon: Icon
          }) => {
            const isSelected = theme === id;
            const themeColors = themes[id as keyof typeof themes];
            return <button key={id} onClick={() => setTheme(id as any)} className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all
                    ${isSelected ? `${themeColors.border} ${themeColors.secondary}` : "border-gray-700 hover:border-gray-600"}`}>
                  <div className="flex items-center">
                    <Icon className={`h-5 w-5 mr-3 ${isSelected ? themeColors.accent : "text-gray-400"}`} />
                    <span className={isSelected ? currentTheme.text : "text-gray-300"}>
                      {name}
                    </span>
                  </div>
                  {isSelected && <Check className={themeColors.accent} />}
                </button>;
          })}
          </div>
        </div>
      </div>
    </div>;
};