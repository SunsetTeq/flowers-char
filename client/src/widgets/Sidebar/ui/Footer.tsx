import { Box } from '@mui/material';
import { footerText } from './styles';

export const Footer = () => {
  return (
    <Box component="footer">
      <Box sx={footerText} component="small">
        SunsetTeq © 2025
      </Box>
    </Box>
  );
};
