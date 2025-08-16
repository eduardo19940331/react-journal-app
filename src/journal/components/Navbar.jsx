import { LogoutOutlined, MenuOutlined, Person } from "@mui/icons-material"
import { AppBar, Grid, Icon, IconButton, Toolbar, Typography } from "@mui/material"
import { red } from "@mui/material/colors"
import { useDispatch, useSelector } from "react-redux";
import { startLogout } from "../../store/auth";

const Navbar = ({ drawerWidth = 240 }) => {

    const { displayName } = useSelector(state => state.auth);

    const dispatch = useDispatch();

    const onLogout = (event) => {
        event.preventDefault();

        dispatch(startLogout());
    }

    return (
        <AppBar position="fixed" sx={{ width: { sm: `calc(100% - ${drawerWidth}px)` }, ml: { sm: `${drawerWidth}px` } }}>
            <Toolbar>
                <IconButton
                    color="inherit" edge='start' sx={{ mr: 2, display: { sm: 'none' } }}>
                    <MenuOutlined />
                </IconButton>
                <Grid container direction='row' justifyContent='space-between' alignItems='center'>
                    <Typography variant="h6" noWrap component='div'>Purple Journal App</Typography>
                    <Grid item >
                        <Icon sx={{ mr: 1 }}><Person /></Icon>
                        {displayName}
                        <IconButton color='error' onClick={onLogout}>
                            <LogoutOutlined />
                        </IconButton>
                    </Grid>
                </Grid>
            </Toolbar>
        </AppBar>
    )
}

export default Navbar
