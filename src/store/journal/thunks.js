import { collection, deleteDoc, doc, setDoc } from "firebase/firestore/lite";
import { FirebaseDB } from "../../firebase/config.js";
import { addNewEmptyNote, createNote, deleteNotById, savingNewNote, setActiveNote, setNotes, setPhotosToActiveNote, setSaving, updateNote } from "./journalSlice";
import { fileUpload, loadNotes } from "../../helpers";

export const execNewNote = () => {
    return (dispatch) => {
        const newNote = {
            title: '',
            body: '',
            date: new Date().getTime(),
            imageUrls: []
        };
        dispatch(setActiveNote(newNote));
    }
}

export const startNewNote = ({ title, body }) => {
    return async (dispatch, getState) => {
        dispatch(savingNewNote());
        const { uid } = getState().auth;

        const newNote = {
            title: 'Nuevo Titulo de Tarea',
            body: 'Nuevo detalle de Tarea',
            date: new Date().getTime(),
            imageUrls: []
        };

        const newDoc = doc(collection(FirebaseDB, `${uid}/journal/notas`));
        const setDocResp = await setDoc(newDoc, newNote);

        newNote.id = newDoc.id;

        dispatch(addNewEmptyNote(newNote));
        dispatch(setActiveNote(newNote));
    }
};

export const startSaveNote = () => {
    return async (dispatch, getState) => {
        dispatch(setSaving());

        const { uid } = getState().auth;
        const { active: activeNote } = getState().journal;

        const noteToFireStore = { ...activeNote };

        if (noteToFireStore.id === 'undefined') {
            console.log("entra sin ID, CREA");

            const docRef = doc(FirebaseDB, `${uid}/journal/notas`);

            await setDoc(docRef, noteToFireStore);

            dispatch(createNote(activeNote));

        } else {
            console.log("entra con ID, EDITA");
            delete noteToFireStore.id;

            const docRef = doc(FirebaseDB, `${uid}/journal/notas/${activeNote.id}`);

            await setDoc(docRef, noteToFireStore, { merge: true });

            dispatch(updateNote(activeNote));
        }

    }
};

export const startLoadingNote = () => {
    return async (dispatch, getState) => {
        const { uid } = getState().auth;
        if (!uid) {
            throw new Error("El uid del Usuario no existe");
        }

        const notes = await loadNotes(uid);

        dispatch(setNotes(notes));
    }
}

export const startUploadingFiles = (files = []) => {
    return async (dispatch) => {
        dispatch(setSaving());

        const fileUploadPromises = [];

        for (const file of files) {
            fileUploadPromises.push(fileUpload(file));
        }

        const photosUrls = await Promise.all(fileUploadPromises);

        dispatch(setPhotosToActiveNote(photosUrls));
    }
}

export const startDeletingNote = () => {
    return async (dispatch, getState) => {
        const { uid } = getState().auth;
        const { active: activeNote } = getState().journal;

        const docRef = doc(FirebaseDB, `${uid}/journal/notas/${activeNote.id}`);
        await deleteDoc(docRef);

        dispatch(deleteNotById(activeNote.id));
    }
}
