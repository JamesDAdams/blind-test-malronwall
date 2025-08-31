import React, { Component } from "react";
import { useTheme, themes } from "../contexts/ThemeContext";
export const useThemedComponent = () => {
  const {
    theme
  } = useTheme();
  const currentTheme = themes[theme];
  const getClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.text} ${currentTheme.background}`.trim();
  };
  const getButtonClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.button} ${currentTheme.buttonHover}`.trim();
  };
  const getSecondaryClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.secondary}`.trim();
  };
  const getTertiaryClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.tertiary}`.trim();
  };
  const getAccentClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.textAccent}`.trim();
  };
  const getSuccessClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.success} ${currentTheme.successHover}`.trim();
  };
  const getDangerClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.danger} ${currentTheme.dangerHover}`.trim();
  };
  const getWarningClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.warning} ${currentTheme.warningHover}`.trim();
  };
  const getIconClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.icon}`.trim();
  };
  const getIconSecondaryClassName = (baseClassName: string = "") => {
    return `${baseClassName} ${currentTheme.iconSecondary}`.trim();
  };
  return {
    theme: currentTheme,
    getClassName,
    getButtonClassName,
    getSecondaryClassName,
    getTertiaryClassName,
    getAccentClassName,
    getSuccessClassName,
    getDangerClassName,
    getWarningClassName,
    getIconClassName,
    getIconSecondaryClassName
  };
};