
const baseLayout = {
  maxWidth: 768,
};

export const lightTheme = {
  layout: {
    maxWidth: baseLayout.maxWidth,
    root: {
      flex: 1,
      alignItems: 'center',     
      justifyContent: 'flex-start',
    },
    content: {
      flex: 1,
      width: '100%',
      maxWidth: baseLayout.maxWidth, 
      alignSelf: 'center',           
    },
  },
  colors: {
    primary: '#0A84FF',
    background: '#e4e4e4ff',
    text: '#333333',
    muted: '#8E8E93',
  },
};

export const darkTheme = {
  layout: lightTheme.layout,
  colors: {
    primary: '#0A84FF',
    background: '#000000',
    text: '#FFFFFF',
    muted: '#8E8E93',
  },
};

export type AppTheme = typeof lightTheme;
