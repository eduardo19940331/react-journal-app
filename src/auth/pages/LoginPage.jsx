import { Link as RouterLink } from 'react-router-dom';
import { Google } from '@mui/icons-material';
import { Grid, TextField, Typography, Button, Box, Divider, FormControl, Link, Alert } from '@mui/material';
import AuthLayout from '../layout/AuthLayout';
import { useForm } from '../../hooks';
import { useDispatch, useSelector } from 'react-redux';
import { startGoogleSignIn, startLoginWithEmailAndPassword } from '../../store/auth';
import { useMemo } from 'react';

const formData = {
    email: 'eduardo.sanchez@google.com',
    password: '123456',
};

const LoginPage = () => {

    const { status, errorMessage } = useSelector(state => state.auth);

    const dispatch = useDispatch();

    const { email, password, formState, onInputChange } = useForm(formData);

    const isAuthenticating = useMemo(() => status === 'checking', [status]);

    const onSubmit = (event) => {
        event.preventDefault();
        dispatch(startLoginWithEmailAndPassword(formState));
    };

    const onGoogleSingIn = (event) => {
        event.preventDefault();
        dispatch(startGoogleSignIn());
    }

    return (
        <AuthLayout title='Login'>
            <form onSubmit={onSubmit} className="animate__animated animate__fadeIn animate__faster">
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <FormControl fullWidth sx={{ mt: 2 }}>
                            <TextField
                                label="Correo"
                                type="email"
                                placeholder="correo@google.com"
                                name="email"
                                value={email}
                                onChange={onInputChange}
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth sx={{ mt: 2 }}>
                            <TextField
                                label="Contraseña"
                                type="password"
                                placeholder="Contraseña"
                                name="password"
                                value={password}
                                onChange={onInputChange}
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} display={!!errorMessage ? '' : 'none'}>
                        <Alert severity="error">{errorMessage}</Alert>
                    </Grid>
                    <Grid item xs={12}>
                        <Button disabled={isAuthenticating} type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
                            Login
                        </Button>
                    </Grid>
                </Grid>

                <Divider sx={{ my: 3 }}>OR</Divider>

                <Box>
                    <Box sx={{ mb: 1 }}>
                        <Button disabled={isAuthenticating} onClick={onGoogleSingIn} fullWidth variant="contained">
                            <Google /><Typography sx={{ ml: 1 }}>Google</Typography>
                        </Button>
                    </Box>
                </Box>

                <Grid container direction='row' justifyContent='end'>
                    <Link component={RouterLink} color='inherit' to="/auth/register">
                        Crear una cuenta
                    </Link>
                </Grid>
            </form>
        </AuthLayout>
    );
};

export default LoginPage;
