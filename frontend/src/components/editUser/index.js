import React, { useEffect, useState } from "react";
import{
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Stack
} from "@mui/material";

export default function EditUSerDialog({open, onClose, onSubmit, initialValues}){
    const [form, setForm] = useState({
        name:initialValues.name || '',
        email: initialValues.email || '',
        profile_photo: initialValues.profile_photo || '',
    });

    useEffect(() => {
        if (open) {
            setForm({
                name:initialValues.name || '',
                email: initialValues.email || '',
                profile_photo: initialValues.profile_photo || '',
            })
        }
    }, [open, initialValues]);

const handleChange = (field) => (e) => setForm((prev) => ({...prev, [field]:e.target.value}));

 const handleSubmit = () =>{
  onSubmit(form);
 }

return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Editar usuário</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="Nome" value={form.name} onChange={handleChange('name')} fullWidth />
          <TextField label="Email" type="email" value={form.email} onChange={handleChange('email')} fullWidth />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleSubmit}>Salvar</Button>
      </DialogActions>
    </Dialog>
  );

}