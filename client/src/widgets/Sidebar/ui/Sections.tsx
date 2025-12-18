import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import { regularContent } from '@ui/tokens/fonts';
import { NavLink, useLocation } from 'react-router-dom';
import { isActivePage } from '@utils/isActivePage';
import { listItemAccentBar, listItemButton } from './styles';

const PAGES = [
  { url: '/realeases', label: 'Релизы' },
  { url: '/groups', label: 'Группы' },
];

export const Sections = () => {
  const location = useLocation();

  return (
    <List>
      {PAGES.map((page, idx) => {
        const isActive = isActivePage(location.pathname, page.url);

        return (
          <ListItem key={page.url + idx} disablePadding>
            <ListItemButton
              sx={listItemButton}
              component={NavLink}
              to={page.url}
            >
              {isActive && <Box sx={listItemAccentBar} />}

              <ListItemText primary={page.label} sx={regularContent} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
};
