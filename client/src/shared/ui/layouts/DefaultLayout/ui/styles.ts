import { backgroundBase, backgroundDisabled } from '@ui/tokens/colors';

export const wrapper = {
  display: 'flex',
  padding: '8px 11px 1px 5px',
  gap: '8px',
  backgroundColor: backgroundDisabled,
};

export const container = {
  flexGrow: 1,
  height: '100vh',

  display: 'flex',
  flexDirection: 'column',
  backgroundColor: backgroundBase,
  borderRadius: '16px',
};

export const pageContent = {
  flexGrow: 1,
};
