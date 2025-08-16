import { signInWithGoogle, registerUserWithEmailAndPassword, loginWithEmailAndPassword, logoutFirebase } from "../../firebase/providers";
import { clearNotesLogout } from "../journal";
import { checkingCredentials, login, logout } from "./"

export const checkingAuthentication = (email, password) => {
    return async (dispatch) => {
        dispatch(checkingCredentials());
    }
}

export const startLoginWithEmailAndPassword = ({ email, password }) => {
    return async (dispatch) => {
        dispatch(checkingCredentials());
        const { ok, uid, displayName, photoURL, errorMessage } = await loginWithEmailAndPassword({ email, password });
        if (!ok) return dispatch(logout({ errorMessage }));
        
        dispatch(login({ uid, email, displayName, photoURL }));
    }
}

export const startLogout = () => {
    return async (dispatch) => {
        const { ok } = await logoutFirebase();
        dispatch(logout());
        dispatch(clearNotesLogout());
    }
}

export const startGoogleSignIn = () => {
    return async (dispatch) => {
        dispatch(checkingCredentials());
        const result = await signInWithGoogle();
        if (!result.ok) return dispatch(logout(result.errorMessage));
        delete result.ok;
        dispatch(login(result));
    }
}

export const startCreatingUserWithEmailPassword = ({ email, password, name }) => {
    return async (dispatch) => {
        dispatch(checkingCredentials());

        const { ok, uid, photoURL, errorMessage } = await registerUserWithEmailAndPassword({ email, password, name });

        if (!ok) return dispatch(logout({ errorMessage }));

        dispatch(login({ displayName: name, uid, email, photoURL }));
    }
}