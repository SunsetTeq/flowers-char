import { Box } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { wrapper } from './styles';

import Logo from './icons/logo.svg?react';

const PAGES = [
  { url: '/realeases', label: 'Релизы' },
  { url: '/groups', label: 'Группы' },
];

export const Sidebar = () => {
  return (
    <Box sx={wrapper}>
      <Logo width={48} height={48} />
      {PAGES.map((page) => (
        <Box key={page.url} sx={{ mb: 2 }}>
          <NavLink to={page.url}>{page.label}</NavLink>
        </Box>
      ))}
    </Box>
  );
};
