import { textBaseBolder, textDisabled } from '@ui/tokens/colors';

import {
  backgroundElevated,
  borderSuccessSubtle,
  textBaseSubtlest,
} from '@ui/tokens/colors';
import { smallContent } from '@ui/tokens/fonts';

export const wrapper = {
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  minWidth: 0,

  p: 3,
  width: { md: '188px' },

  backgroundColor: backgroundElevated,
  borderRadius: '16px',
};

export const contentBox = {
  display: 'flex',
  flexDirection: 'column',
  rowGap: '100px',
  flex: 1,
  minWidth: 0,
};

export const headerContent = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'start',
  gap: 1,
};

export const footerText = {
  ...smallContent,
  color: textBaseSubtlest,
};

export const listItemAccentBar = {
  position: 'absolute',
  left: -32,
  top: 0,
  minWidth: '4px',
  minHeight: '40px',
  bgcolor: borderSuccessSubtle,
};

export const listItemButton = {
  padding: '0px 0px 0px 0px',
  position: 'relative',
  minHeight: '40px',
  margin: '0px 8px',
  borderRadius: '8px',
  transition: 'background-color 0.3s',
  color: textBaseBolder,
  '&:hover': { color: textDisabled, backgroundColor: 'inherit' },
};
