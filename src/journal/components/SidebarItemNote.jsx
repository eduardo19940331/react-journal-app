import { TurnedInNot } from "@mui/icons-material";
import { Grid, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material"
import { useDispatch } from "react-redux";
import { setActiveNote } from "../../store/journal";
import { useMemo } from "react";

const SidebarItemNote = ({ note: { id, title, body, date, imageUrls = [] } }) => {

    const dispatch = useDispatch();

    const newTitle = useMemo(() => {
        return title.length > 17 ? title.substring(0, 17) + '...' : title;
    }, [title]);

    const newBody = useMemo(() => {
        return body.length > 35 ? body.substring(0, 35) + '...' : body;
    });

    const showNote = (id) => {
        dispatch(setActiveNote({ id, title, body, date, imageUrls }));
    }

    return (
        <ListItem key={id} disablePadding>
            <ListItemButton onClick={() => showNote(id)}>
                <ListItemIcon>
                    <TurnedInNot />
                </ListItemIcon>
                <Grid container>
                    <ListItemText primary={newTitle} />
                    <ListItemText secondary={newBody} />
                </Grid>
            </ListItemButton>
        </ListItem>
    );
}

export default SidebarItemNote
