import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from "@mui/material";

export default function ConfirmDeleteDialog({open, onClose, onConfirm, title = 'Excluir usuário', description}){
    return(
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent dividers>
          <Typography>{description || 'Tem certeza que deseja excluir? Essa ação não pode ser desfeita.'}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancelar</Button>
          <Button color="error" variant="contained" onClick={onConfirm}>Excluir</Button>
        </DialogActions>
      </Dialog>
    );
}