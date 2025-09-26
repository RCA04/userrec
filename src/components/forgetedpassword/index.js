import React from "react";
import { Container, Typography, Card, CardContent, CardMedia, TextField, Paper, Button, Link, Box } from "@mui/material";



const ForgetPassword = () =>{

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
                Insira seu email
            </Typography>

            <TextField variant="standard" label="Email"></TextField>
            

            <Button variant="contained" sx={{bgcolor:"#A020F0"}}>
                Enviar
            </Button>

            
      
    </Paper>

</Container>
)
}

export default ForgetPassword;