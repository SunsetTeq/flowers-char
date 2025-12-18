import { Box } from '@mui/material';
import { contentBox, wrapper } from './styles';
import { Footer } from './Footer';
import { Sections } from './Sections';
import { Header } from './Header';

export const Sidebar = () => {
  return (
    <Box sx={wrapper}>
      <Box sx={contentBox}>
        <Header />
        <Sections />
      </Box>
      <Footer />
    </Box>
  );
};
