import { Link as RouterLink } from 'react-router-dom';
import { TextField, Typography, Button, FormControl, Link, Grid, Alert } from '@mui/material';
import AuthLayout from '../layout/AuthLayout';
import { useForm } from '../../hooks';
import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { startCreatingUserWithEmailPassword } from '../../store/auth';

const formData = {
    name: '',
    email: '',
    password: '',
}

const formValidations = {
    email: [(value) => value.includes('@'), 'El correo no tiene el formato correspondiente'],
    password: [(value) => value.length >= 6, 'El debe de contener mas de 6 caracteres'],
    name: [(value) => value.length >= 2, 'El Nombre es obligatorio'],
}

const RegisterPage = () => {

    const dispatch = useDispatch();

    const [formSubmitted, setFormSubmitted] = useState(false);

    const { status, errorMessage } = useSelector(state => state.auth);
    const isCheckingAutentication = useMemo(() => status === 'checking', [status]);

    const {
        name, email, password,
        nameValid, emailValid, passwordValid,
        onInputChange, isFormValid, formState
    } = useForm(formData, formValidations);

    const onSubmit = (event) => {
        event.preventDefault();
        setFormSubmitted(true);
        if (!isFormValid) return;
        if (isCheckingAutentication) return;
        dispatch(startCreatingUserWithEmailPassword(formState));
    }

    const messageFormWithError = useMemo(() => {
        if (!formSubmitted) return null;
        return (isFormValid) ? null : (<Alert severity="error">El Formulario tiene campos con errores.</Alert>);
    }, [isFormValid]);

    return (
        <AuthLayout title='Register'>
            {
                messageFormWithError
            }
            <form onSubmit={onSubmit} className="animate__animated animate__fadeIn animate__faster">
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <FormControl fullWidth sx={{ mt: 2 }}>
                            <TextField
                                label="Nombre Completo"
                                type="text"
                                placeholder="Nombre Completo"
                                fullWidth
                                name='name'
                                value={name}
                                onChange={onInputChange}
                                error={!!nameValid && formSubmitted}
                                helperText={(!formSubmitted) ? null : nameValid}
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth sx={{ mt: 2 }}>
                            <TextField
                                label="Correo"
                                type="email"
                                placeholder="Correo"
                                fullWidth
                                name='email'
                                value={email}
                                onChange={onInputChange}
                                error={!!emailValid && formSubmitted}
                                helperText={(!formSubmitted) ? null : emailValid}
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth sx={{ mt: 2 }}>
                            <TextField
                                label="Contraseña"
                                type="password"
                                placeholder="Contraseña"
                                fullWidth
                                name='password'
                                value={password}
                                onChange={onInputChange}
                                error={!!passwordValid && formSubmitted}
                                helperText={(!formSubmitted) ? null : passwordValid}
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} display={!!errorMessage ? '' : 'none'}>
                        <Alert severity="error">
                            {errorMessage}
                        </Alert>
                    </Grid>
                    <Grid item xs={12}>
                        <Button disabled={isCheckingAutentication} type="submit" variant="contained" fullWidth sx={{ mb: 2 }}>
                            Crear Cuenta
                        </Button>
                    </Grid>
                </Grid>

                <Grid container direction='row' justifyContent='end'>
                    <Typography sx={{ mr: 1 }}>¿Ya tienes cuenta?</Typography>
                    <Link component={RouterLink} color='inherit' to="/auth/login">
                        Ingresar
                    </Link>
                </Grid>
            </form>
        </AuthLayout>
    );
};

export default RegisterPage;
