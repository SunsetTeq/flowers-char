import { Outlet } from 'react-router-dom';
import { Sidebar } from '@widgets/Sidebar';
import { Navigation } from '@widgets/Navigation';

import { Box } from '@mui/material';
import { container, pageContent, wrapper } from './styles';

export const DefaultLayout = () => {
  return (
    <Box component="main">
      <Box sx={wrapper}>
        <Sidebar />
        <Box sx={container}>
          <Navigation />
          <Box sx={pageContent}>
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
