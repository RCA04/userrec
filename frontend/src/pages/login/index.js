import React from "react";
import {
     Container, 
     Typography, 
     Card, 
     CardContent, 
     CardMedia, 
     TextField, 
     Paper, 
     Button, 
     Link,
     Checkbox,
     Box,
     FormGroup,
     FormControlLabel
    } from "@mui/material";
import { useState, useEffect } from "react";
import { authService } from "../../services/authService";
import { useNavigate } from "react-router-dom";



const Login = () =>{

    const navigate = useNavigate();
    const [form, setForm] = useState({
        user:'',
        password:'',
        remember: false
    });



const [loading, setLoading] = useState(false);
const [errorMsg, setErrorMsg] = useState('');

useEffect(() => {
    if (authService.isAuthenticated()) {
        navigate('/dashboard');
    }
}, [navigate]);

const handleChange = (e) =>{
    const {name, value, type, checked} = e.target
    setForm(prev =>({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
    }));
}

const handleSubmit = async() =>{
    setErrorMsg('');
    if( !form.user|| !form.password){
        setErrorMsg('Preencha todos os campos.')
        return
    }

    try{
        setLoading(true);
        await authService.login({
            user: form.user,
            password: form.password,
            remember: form.remember
        });
        navigate('/dashboard');
    } catch(error){
        setErrorMsg(error?.response?.data?.message || 'Erro ao Logar.')       
    } finally {
        setLoading(false);
    }
}


return(
<Container
 sx={{
    minWidth:'100vh',
    minHeight:'100vh',
    display: 'flex',
    justifyContent: 'center',
    flexDirection:'column'
    }}>
    

    <Paper 
    sx={{
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        gap: 2,
        p: '20px'
    }}
    elevation={3}
    >


        <CardContent>
            <CardMedia
            component="img"
            height="70"
            image="https://img.freepik.com/free-vector/colorful-bird-illustration-gradient_343694-1741.jpg"            />
        </CardContent>
            
            <Typography>
                Seja Bem vindo
            </Typography>
            <Typography>
                Insira seus dados
            </Typography>

            <TextField type='text' name='user' value={form.user} onChange={handleChange} variant="standard" label="Usuário"></TextField>
            <TextField type='password' name='password' value={form.password} onChange={handleChange} variant="standard" label="Senha"></TextField>

            <Box sx={{display:"flex",
                alignItems:'center',
                gap:2
            }}>

                <FormGroup>
                    <FormControlLabel control={<Checkbox name="remember" checked={form.remember} onChange={handleChange}/>} label='Lembrar'/>
                </FormGroup>
                <Typography

                >
                    <Link underline="none" href='/forgetpassword' sx={{color:'#8c8c8c'}}>
                    esqueceu a senha?
                    </Link>
                </Typography>
            </Box>

            <Button variant="contained" onClick={handleSubmit} sx={{bgcolor:"#A020F0"}}>
                {loading ? 'Entrando...' : 'Entrar'}
            </Button>
            {errorMsg && <Typography color="error">{errorMsg}</Typography>}




            <Typography>Não possuí conta?
                <Link
                 underline="none"
                  href="/register"
                   sx={{
                    color:'#A020F0',
                    fontWeight:'700'
                    }}>
                    Registre-se Aqui
                </Link>
            </Typography>
    </Paper>

</Container>
)
}

export default Login;