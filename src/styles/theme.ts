export type ThemeColors = {
  primary: string;
  text: {
    primary: string;
    secondary: string;
    accent: string;
  };
  background: {
    main: string;
    secondary: string;
    tertiary: string;
  };
  button: {
    primary: string;
    secondary: string;
    danger: string;
    success: string;
    warning: string;
  };
  hover: {
    primary: string;
    secondary: string;
    danger: string;
    success: string;
    warning: string;
  };
  border: {
    primary: string;
    focus: string;
  };
};
export const themes = {
  'dark-purple': {
    primary: 'text-purple-500',
    text: {
      primary: 'text-white',
      secondary: 'text-gray-300',
      accent: 'text-purple-500'
    },
    background: {
      main: 'bg-gray-900',
      secondary: 'bg-gray-800',
      tertiary: 'bg-gray-700'
    },
    button: {
      primary: 'bg-purple-600',
      secondary: 'bg-gray-700',
      danger: 'bg-red-600',
      success: 'bg-green-600',
      warning: 'bg-yellow-600'
    },
    hover: {
      primary: 'hover:bg-purple-700',
      secondary: 'hover:bg-gray-600',
      danger: 'hover:bg-red-700',
      success: 'hover:bg-green-700',
      warning: 'hover:bg-yellow-700'
    },
    border: {
      primary: 'border-purple-500',
      focus: 'focus:border-purple-500'
    }
  }
  // ... autres thèmes avec la même structure
} as const;
export type ThemeName = keyof typeof themes;