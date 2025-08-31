import React, { useState, Component } from "react";
import { Copy } from "lucide-react";
import { useThemedComponent } from "../hooks/useThemedComponent";
interface CopyButtonProps {
  textToCopy: string;
  displayText: string;
}
export const CopyButton: React.FC<CopyButtonProps> = ({
  textToCopy,
  displayText
}) => {
  const [showNotification, setShowNotification] = useState(false);
  const {
    getSecondaryClassName,
    getAccentClassName
  } = useThemedComponent();
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };
  return <div className="relative">
      <button onClick={handleCopy} className={getSecondaryClassName("flex items-center px-3 py-1 rounded-md hover:bg-opacity-90 transition-all")}>
        <span className={getAccentClassName("font-mono mr-2")}>
          {displayText}
        </span>
        <Copy className="h-4 w-4" />
      </button>
      {showNotification && <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded text-sm bg-gray-800 text-white whitespace-nowrap">
          Lien copié !
        </div>}
    </div>;
};