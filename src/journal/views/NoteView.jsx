import { DeleteOutline, SaveOutlined, UploadOutlined } from '@mui/icons-material'
import { Button, Grid, IconButton, TextField, Typography } from '@mui/material'
import { ImageGallery } from '../components'
import { useDispatch, useSelector } from 'react-redux';
import useForm from '../../hooks/useForm';
import { setActiveNote, startDeletingNote, startSaveNote, startUploadingFiles } from '../../store/journal';
import { useEffect, useMemo, useRef } from 'react';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.css'

const NoteView = () => {

    const dispatch = useDispatch();

    const {
        active: noteActive, messageSaved, isSaving
    } = useSelector(state => state.journal);

    const { formState, title, body, date, onInputChange } = useForm(noteActive);

    const dateString = useMemo(() => {
        const newDate = new Date(date);
        return newDate.toUTCString();
    }, [date]);

    const fileInputRef = useRef();

    useEffect(() => {
        dispatch(setActiveNote(formState));
    }, [formState]);

    useEffect(() => {
        if (messageSaved.length > 0) {
            Swal.fire('Nota Actualizada', messageSaved, 'success');
        }
    }, [messageSaved]);

    const onSave = (event) => {
        event.preventDefault();
        dispatch(startSaveNote());
    }

    const onFileInputChange = ({ target }) => {
        if (target.files === 0) return;

        dispatch(startUploadingFiles(target.files));
    }

    const onDelete = (event) => {
        event.preventDefault();

        dispatch(startDeletingNote());
    }

    const activeBtnDeleted = !isSaving || noteActive.id !== undefined;
    console.log(activeBtnDeleted);

    return (
        <Grid
            container
            className="animate__animated animate__fadeIn animate__faster"
            direction='row'
            justifyContent='space-between'
            alignItems='center'
            sx={{ mb: 1 }}
        >
            <Grid item>
                <Typography fontSize={39} fontWeight='light' >{dateString}</Typography>
            </Grid>
            <Grid item justifyContent='end'>
                <Button sx={{ padding: 2 }} onClick={onDelete} color='error' disabled={activeBtnDeleted ? 'none' : ''}>
                    <DeleteOutline /> Borrar
                </Button>
                <Button color='primary' sx={{ padding: 2 }} onClick={onSave} disabled={isSaving ? 'none' : ''}>
                    <SaveOutlined sx={{ fontSize: 30, mr: 1 }} /> Guardar
                </Button>
            </Grid>
            <Grid container>
                <TextField
                    type='text'
                    variant='filled'
                    fullWidth
                    placeholder='Ingrese titulo'
                    label='Titulo'
                    sx={{ border: 'none', mb: 1 }}
                    name='title'
                    value={title}
                    onChange={onInputChange}
                />

                <TextField
                    type='text'
                    variant='filled'
                    fullWidth
                    multiline
                    placeholder='¿Que sucedio el días de hoy?'
                    label='Body'
                    minRows={5}
                    name='body'
                    value={body}
                    onChange={onInputChange}
                />

                {/* Image Gallery */}
                <input type='file' multiple onChange={onFileInputChange} style={{ display: 'none' }} ref={fileInputRef} />
                <Typography fontSize={22} fontWeight='light' onClick={() => fileInputRef.current.click()}>
                    <IconButton color='primary' disabled={isSaving} onClick={() => fileInputRef.current.click()}>
                        <UploadOutlined />
                    </IconButton> Seleccione Imagenes
                </Typography>
                <ImageGallery images={noteActive.imageUrls} />

                <Grid container justifyContent='start' >
                    <Button onClick={onDelete} sx={{ mt: 2 }} color='error' >
                        <DeleteOutline /> Borrar
                    </Button>
                </Grid>
            </Grid>
        </Grid >
    )
}

export default NoteView
