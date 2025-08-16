import { authSlice, checkingCredentials, login, logout } from "../../../src/store/auth/authSlice";
import { authenticatedState, demoUser, initialState, notAuthenticatedState } from "../../fixtures/authFixures";

describe('Prubas en authSlice', () => {
    test('Debe de regresar el estado inicial y llamarse "auth"', () => {

        expect(authSlice.name).toBe('auth');
        const state = authSlice.reducer(initialState, {});

        expect(state).toBe(initialState);

    });

    test('De3be de realizar la autenticacion', () => {

        const state = authSlice.reducer(initialState, login(demoUser));

        expect(state).toEqual({
            status: 'authenticated',
            uid: demoUser.uid,
            email: demoUser.email,
            displayName: demoUser.displayName,
            photoURL: demoUser.photoURL,
            errorMessage: null
        });

    });

    test('Debe de realizar el logout sin argumentos', () => {
        //authenticatedState //logout
        const state = authSlice.reducer(authenticatedState, logout());

        expect(state).toEqual({
            status: 'not-authenticated',
            uid: null,
            email: null,
            displayName: null,
            photoURL: null,
            errorMessage: undefined,
        });
        expect(state.status).toBe('not-authenticated');

    });

    test('Debe de realizar el logout con argumentos, mostrar mensaje de error', () => {
        //authenticatedState //logout

        const errorMessage = 'Credenciales no son correctas';

        const state = authSlice.reducer(authenticatedState, logout({ errorMessage }));

        expect(state).toEqual({
            status: 'not-authenticated',
            uid: null,
            email: null,
            displayName: null,
            photoURL: null,
            errorMessage: errorMessage,
        });

    });

    test('Debe de mostrar el estado a checking', () => {

        const state = authSlice.reducer(authenticatedState, checkingCredentials());
        
        expect(state.status).toBe('checking');

    });
})
