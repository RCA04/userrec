import React, { useState } from "react";
import { Container, Typography, CardContent, CardMedia, TextField, Paper, Button, Link } from "@mui/material";
import { authService } from "../../services/authService";
import { useNavigate } from "react-router-dom";

const Register = () =>{

const navigate = useNavigate();
const [form, setForm] = useState({
    name:'',
    email:'',
    password:'',
    user:'',
    confirmPassword:''
});

const [loading, setLoading] = useState(false);
const [errorMsg, setErrorMsg] = useState('');

const handleChange = (e) =>{
    const {name, value} = e.target
    setForm(prev =>({
        ...prev,
        [name]: value
    }));
}

const handleSubmit = async() =>{
    setErrorMsg('');
    if(!form.name || !form.email || !form.user|| !form.password){
        setErrorMsg('Preencha todos os campos.')
        return
    }


    if (form.password !== form.confirmPassword){
        setErrorMsg('As senhas não coincidem');
        return;
    }

    try{
        setLoading(true);
        await authService.register({
            name: form.name,
            email: form.email,
            user: form.user,
            password: form.password
        });
        navigate('/dashboard');
    } catch(error){
        setErrorMsg(error?.response?.data?.message || 'Erro ao registrar.')       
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
    elevation={8}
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

            <TextField type='text' name='name' value={form.name} onChange={handleChange} variant="standard" label="Nome"></TextField>
            <TextField type='email' name='email' value={form.email} onChange={handleChange} variant="standard" label="Email"></TextField>
            <TextField type='text' name='user' value={form.user} onChange={handleChange} variant="standard" label="Usuário"></TextField>
            <TextField type='password' name='password' value={form.password} onChange={handleChange} variant="standard" label="Senha"></TextField>
            <TextField type='password' name='confirmPassword' value={form.confirmPassword} onChange={handleChange} variant="standard" label="Confirme a Senha"></TextField>
            <Typography>Ja possuí conta?
                <Link
                 underline="none"
                  href="/"
                   sx={{
                    color:'#A020F0',
                    fontWeight:'700'
                    }}>
                    Clique Aqui
                </Link>
            </Typography>
            <Button onClick={handleSubmit} variant="contained" sx={{bgcolor:"#A020F0"}}>
                {loading ? 'Cadastrando...' : 'Cadastrar'}
            </Button>
            {errorMsg && <Typography color="error">{errorMsg}</Typography>}
    </Paper>

</Container>
)
}

export default Register;