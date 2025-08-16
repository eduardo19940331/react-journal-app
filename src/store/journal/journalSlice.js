import { createSlice } from '@reduxjs/toolkit'

export const journalSlice = createSlice({
    name: 'journal',
    initialState: {
        isSaving: false,
        messageSaved: "",
        active: null,
        notes: [],
        // notes: {
        //     id: 'ABC123',
        //     title: '',
        //     body: '',
        //     date: 123546,
        //     imageUrls: [], // https://foto1.jpg, https://foto2.jpg, https://foto3.jpg
        // },
    },
    reducers: {
        savingNewNote: (state) => {
            state.isSaving = true;
        },
        addNewEmptyNote: (state, action) => {
            console.log(action.payload);
            state.notes.push(action.payload);
            state.isSaving = false;
        },
        setActiveNote: (state, action) => {
            state.active = action.payload;
            state.messageSaved = '';
        },
        setNotes: (state, action) => {
            state.notes = action.payload;
        },
        setSaving: (state) => {
            state.isSaving = true;
            state.messageSaved = '';
        },
        updateNote: (state, action) => {
            state.isSaving = false;
            state.notes = state.notes.map(
                (note) => {
                    if (note.id === action.payload.id) {
                        return action.payload;
                    }
                    return note;
                }
            );
            //TODO: mostrar mensaje de actualizacion
            state.messageSaved = `Nota ${action.payload.title}, Actualizada correctamente`;
        },
        createNote: (state, action) => {
            state.isSaving = false;
            state.notes = [action.payload, ...state.notes];
            state.messageSaved = `Nota ${action.payload.title}, Creada correctamente`;
        },
        setPhotosToActiveNote: (state, action) => {
            state.active.imageUrls = [...state.active.imageUrls, ...action.payload];
            state.isSaving = false;
        },
        clearNotesLogout: (state) => {
            state.isSaving = false;
            state.messageSaved = '';
            state.notes = [];
            state.active = null;
        },
        deleteNotById: (state, action) => {
            const idNote = action.payload;
            state.notes = state.notes.filter((note) => note.id !== action.payload);
            state.active = null;
        }
    },
});
// Action creators are generated for each case reducer function
export const {
    savingNewNote,
    addNewEmptyNote,
    setActiveNote,
    setNotes,
    setSaving,
    updateNote,
    createNote,
    setPhotosToActiveNote,
    clearNotesLogout,
    deleteNotById
} = journalSlice.actions