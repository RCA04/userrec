import React, { useEffect } from "react";
import { useState } from "react";
import { Container, Typography, Card, CardContent, CardMedia, TextField, Paper, Button, Link, Box, CardActions } from "@mui/material";
import { authService } from "../../services/authService";
import EditUSerDialog from "../../components/editUser";
import ConfirmDeleteDialog from "../../components/deleteUser";
import { useNavigate } from "react-router-dom";



const Dashboard = () =>{

const [isEditOpen, setIsEditOpen] = useState(false);
const [isDeleteOpen, setIsDeleteOpen] = useState(false);
const [isLoading, setIsLoading] = useState (true)
const [user, setUser] = useState(null);
const navigate = useNavigate();

useEffect(()=>{
    const fetchUser = async () =>{
        try{
            const me = await authService.currentUser();
            setUser(me);
            
        } catch (error){
            setUser(null)
        } finally {
            setIsLoading(false)
        }
    }
    fetchUser();
}, [])

const Logout = async() =>{
    try{
        await authService.logout();
    } catch(error){
        throw error;
    }finally{
        navigate('/')
    }
}

//abri modais
const handleEditOpen = () => {
    setIsEditOpen(true);
}

const handleDeleteOpen = () => {
    setIsDeleteOpen(true);
}

//fechar modais
const handleEditClose = () => {
    setIsEditOpen(false);
}

const handleDeleteClose = () => {
    setIsDeleteOpen(false);
}

//submit edição
const handleEditSubmit = async(formData) => {
    try{
        await authService.updateUser(formData);
        // Recarrega os dados do usuário após atualização
        const updatedUser = await authService.currentUser();
        setUser(updatedUser);
    } catch(error){
        throw error;
    } finally {
        setIsEditOpen(false);
    }
}

//submit exclusão
const handleDeleteSubmit = async() => {
    try{
        await authService.deleteUser()
        navigate('/');
    }catch(error){
        throw error;
    }finally{
        setIsDeleteOpen(false)
    }
}

if (isLoading) return <div>Carregando...</div>

return(
<Container
 sx={{
    minWidth:'100vh',
    minHeight:'100vh',
    display: 'flex',
    justifyContent: 'center',
    flexDirection:'column'
    }}>
    
    <Card>
        <CardMedia
        sx={{height:360}}
        image="https://img.freepik.com/premium-psd/smiling-3d-cartoon-girl_1153510-343.jpg?ga=GA1.1.10748116.1746017414&w=740&q=80"
        title="profile_photo"
        />

        <CardContent>
            <Typography variant="h4" component="div">{user.name}</Typography>
            <Typography variant="h5" component="div">{user.email}</Typography>
        </CardContent>
        
        <CardActions>
            <Button onClick={()=> handleEditOpen()} variant="contained" sx={{bgcolor:"#FFA500"}}>
                Editar
            </Button>

            <Button onClick={Logout} variant="contained" sx={{bgcolor:"#30D5C8"}}>
                Sair
            </Button>

            <Button onClick={()=>handleDeleteOpen()} variant="contained" sx={{bgcolor:"#A020F0"}}>
                Excluir
            </Button>
        </CardActions>
    </Card>

<EditUSerDialog
open={isEditOpen}
onClose={handleEditClose}
onSubmit={handleEditSubmit}
initialValues={user}
/>

<ConfirmDeleteDialog
open={isDeleteOpen}
onClose={handleDeleteClose}
onConfirm={handleDeleteSubmit}
title = "excluir usuário"
description={`Tem certeza qeu deseja excluir o usuario ${user?.name}`}
/>

</Container>
)}

export default Dashboard;