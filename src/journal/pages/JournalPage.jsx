import { IconButton } from '@mui/material'
import JournalLayout from '../layout/JournalLayout'
import { NoteView, NothingSelectedView } from '../views'
import { AddOutlined } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { execNewNote } from '../../store/journal'

const JournalPage = () => {

    const dispatch = useDispatch();

    const { isSaving, active:activeNote } = useSelector(state => state.journal);

    const onNewNotes = (event) => {
        event.preventDefault();

        dispatch(execNewNote());
        // TODO: ejecutar formulario de ingreso
    };

    return (
        <JournalLayout>

            {
                (!!activeNote) ? <NoteView /> : <NothingSelectedView />
            }

            <IconButton
                disabled={!isSaving ? '' : 'none'}
                onClick={onNewNotes}
                size='large'
                sx={{
                    color: 'white',
                    backgroundColor: 'error.main',
                    ':hover': {
                        backgroundColor: 'error.main',
                        opacity: 0.9
                    },
                    position: 'fixed',
                    right: 50,
                    bottom: 50
                }}
            >
                <AddOutlined sx={{ fontSize: 30 }} />
            </IconButton>

        </JournalLayout>
    )
}

export default JournalPage
