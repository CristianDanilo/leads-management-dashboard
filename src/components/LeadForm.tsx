'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { TextField, Button, Box, Paper, Typography, Snackbar, Alert} from '@mui/material';
import { leadSchema, LeadFormData } from '../types/leadSchema';
import { useState } from 'react'

export default function LeadForm() {

  const queryClient = useQueryClient();
  
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
  });

  // He unido las dos funciones en esta única versión profesional
  const onSubmit = async (data: LeadFormData) => {
    console.log('Enviando datos a la API...', data);

    // Simulación de éxito
    alert('Lead creado con éxito (simulado)');

    // Esta línea es vital: refresca la tabla automáticamente
    queryClient.invalidateQueries({ queryKey: ['leads'] });

    setOpen(true)
    queryClient.invalidateQueries({queryKey: ['leads']})
    
    reset();
  };

  return (
    <Paper sx={{ p: 3, mb: 4 }}>
      <Typography variant='h6' gutterBottom>
        Nuevo Lead
      </Typography>
      <Box
        component='form'
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: 'flex',
          gap: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: 'flex-start',
        }}
      >
        <TextField
          label='Nombre'
          {...register('name')}
          error={!!errors.name}
          helperText={errors.name?.message}
          size='small'
          fullWidth={false}
        />

        <TextField
          label='Email'
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
          size='small'
          fullWidth={false}
        />

        <TextField
          label='Empresa'
          {...register('company')}
          error={!!errors.company}
          helperText={errors.company?.message}
          size='small'
          fullWidth={false}
        />
        
        <TextField
        label='Telefono'
        {...register('phone')}
        error={!!errors.phone}
        helperText={errors.phone?.message}
        size='small'
        fullWidth={false}
        >
        </TextField>

        <Button type='submit' variant='contained' color='primary' sx={{ height: '40px', minWidth: '120px' }}>
          Agregar
        </Button>
      </Box>
      <Snackbar open={open} autoHideDuration={3000} onClose={() => setOpen(false)}>
        <Alert severity='success' variant='filled'>
        ¡Lead registrado correctamente!
        </Alert>
      </Snackbar>
    </Paper>

  );
}
