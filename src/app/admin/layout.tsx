import { Box, Drawer, List, ListItem, ListItemButton, ListItemText, Toolbar } from '@mui/material';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const drawerWidth = 240;

  return (
    <Box sx={{ display: 'flex' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {['Dashboard', 'MCQs', 'Resources', 'Categories'].map((text) => (
              <ListItem key={text} disablePadding>
                <ListItemButton href={`/admin/${text.toLowerCase()}`}>
                  <ListItemText primary={text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}