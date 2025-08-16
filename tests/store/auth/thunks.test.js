import { Password } from '@mui/icons-material';
import { loginWithEmailAndPassword, registerUserWithEmailAndPassword, signInWithGoogle } from '../../../src/firebase/providers';
import { checkingAuthentication, checkingCredentials, login, logout, startCreatingUserWithEmailPassword, startGoogleSignIn, startLoginWithEmailAndPassword } from '../../../src/store/auth';
import { demoUser } from '../../fixtures/authFixures';

jest.mock('../../../src/firebase/providers');

describe('Pruebas en AuthThunks', () => {

    const dispatch = jest.fn();

    beforeEach(() => jest.clearAllMocks());

    test('Debe de invocar el checkingCredentials', async () => {

        await checkingAuthentication()(dispatch);

        expect(dispatch).toHaveBeenCalledWith(checkingCredentials());

    });

    // test('startGoogleSignIn debe de llamar el checkingCredentials y login - Exito', async () => {

    //     const loginData = { ok: true, ...demoUser };

    //     await signInWithGoogle.mockResolvedValue(loginData);
    //     await startGoogleSignIn()(dispatch);

    //     expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
    //     expect(dispatch).toHaveBeenCalledWith(login(loginData));

    // });

    test('startGoogleSignIn debe de llamar el checkingCredentials y logout - Error', async () => {

        const loginData = { ok: false, errorMessage: 'Un error de test' };

        await signInWithGoogle.mockResolvedValue(loginData);
        await startGoogleSignIn()(dispatch);

        expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
        expect(dispatch).toHaveBeenCalledWith(logout(loginData.errorMessage));

    });

    test('startLoginWithEmailAndPassword debe de llamar checkingCredentials y login - Exito', async () => {

        const loginData = { ok: true, ...demoUser, errorMessage: null };
        const formData = { email: demoUser.email, password: '123456' };

        await loginWithEmailAndPassword.mockResolvedValue(loginData);
        await startLoginWithEmailAndPassword(formData)(dispatch);

        expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
        expect(dispatch).toHaveBeenCalledWith(login({ ...demoUser }));

    });

    test('startLoginWithEmailAndPassword debe de llamar checkingCredentials y logout - Error', async () => {
        const loginData = { ok: false, errorMessage: 'Un error de test' };
        const formData = { email: demoUser.email, password: '123456' };

        await loginWithEmailAndPassword.mockResolvedValue(loginData);
        await startLoginWithEmailAndPassword(formData)(dispatch);

        expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
        expect(dispatch).toHaveBeenCalledWith(logout({ errorMessage: 'Un error de test' }));

    });

    test('startCreatingUserWithEmailPassword debe de llamar checkingCredentials y login - Exito', async () => {

        const loginData = { email: demoUser.email, password: demoUser.password, name: demoUser.displayName };
        const formData = { ok: true, ...demoUser };

        await registerUserWithEmailAndPassword.mockResolvedValue(formData);
        await startCreatingUserWithEmailPassword(loginData)(dispatch);

        expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
        expect(dispatch).toHaveBeenCalledWith(login({ ...demoUser }));

    });

    test('startCreatingUserWithEmailPassword debe de llamar checkingCredentials y logout - Error', async () => {

        const loginData = { email: demoUser.email, password: demoUser.password, name: demoUser.displayName };
        const messageError = 'Error de test';
        const formData = { ok: false, errorMessage: messageError };

        await registerUserWithEmailAndPassword.mockResolvedValue(formData);
        await startCreatingUserWithEmailPassword(loginData)(dispatch);

        expect(dispatch).toHaveBeenCalledWith(checkingCredentials());
        expect(dispatch).toHaveBeenCalledWith(logout({ errorMessage: messageError }));

    });

});