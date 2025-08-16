import { Box, Divider, Drawer, List, Toolbar, Typography } from "@mui/material"
import { useSelector } from "react-redux"
import SidebarItemNote from "./SidebarItemNote";

const Sidebar = ({ drawerWidth }) => {

    const { notes } = useSelector(state => state.journal);

    return (
        <Box
            component='nav'
            sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        >
            <Drawer variant='permanent' // temporary / temporalmente, modificar para emerger
                open
                sx={{ display: { xs: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}
            >
                <Toolbar>
                    <Typography variant="h6" noWrap component='div'>Calendario</Typography>
                </Toolbar>
                <Divider />
                <List>
                    {
                        notes.map(note => (
                            <SidebarItemNote key={note.id} note={note} />
                        ))
                    }
                </List>
            </Drawer>
        </Box>
    )
}
export default Sidebar