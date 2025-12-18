import { Box } from '@mui/material';
import Logo from './icons/logo.svg?react';
import { contentLogo } from '@ui/tokens/fonts';
import { headerContent } from './styles';

export const Header = () => {
  return (
    <Box>
      <Box sx={headerContent}>
        <Logo width={48} height={48} />
        <Box component="p" sx={contentLogo}>
          FlowersChar
        </Box>
      </Box>
    </Box>
  );
};
