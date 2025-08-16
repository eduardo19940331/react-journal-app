import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { FirebaseAuth } from './config.js';

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
    try {

        const result = await signInWithPopup(FirebaseAuth, googleProvider);
        // const credentials = GoogleAuthProvider.credentialFromResult(result);

        const { displayName, email, photoURL, uid } = result.user;

        return {
            ok: true,
            // Usdr info
            displayName, email, photoURL, uid
        }

    } catch (error) {

        const errorCode = error.code;
        const errorMessage = error.message;
        return {
            ok: false,
            error: errorMessage,
        }
    }
}


export const registerUserWithEmailAndPassword = async ({ email, password, name }) => {
    try {
        const resp = await createUserWithEmailAndPassword(FirebaseAuth, email, password);
        const { uid, photoURL } = resp.user;
        // TODO: actualizar el usuario en FireBase
        await updateProfile(FirebaseAuth.currentUser, { displayName: name });

        return {
            ok: true,
            uid, photoURL, email, displayName: name
        };

    } catch (error) {
        return {
            ok: false,
            errorMessage: error.message,
        }
    }
}

export const loginWithEmailAndPassword = async ({ email, password }) => {
    try {
        const { user: { uid, photoURL, displayName } } = await signInWithEmailAndPassword(FirebaseAuth, email, password);
        return {
            ok: true,
            uid,
            photoURL,
            displayName
        };
    } catch (error) {
        return {
            ok: false,
            errorMessage: error.message
        };
    }
}

export const logoutFirebase = async () => {
    try {
        signOut(FirebaseAuth);
        return {
            ok: true
        };
    } catch (error) {
        return {
            ok: false,
            error: error.message
        };
    }
}