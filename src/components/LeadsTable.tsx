'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Alert,
} from '@mui/material';
import { useLeads } from '../hooks/useLeads';
import { useLeadStore } from '../store/useLeadStore';
import LeadsSkeleton from './LeadsSkeleton';

export default function LeadsTable() {
  // 1. Corregimos cómo traemos los datos del Store
  const selectedLeadId = useLeadStore((state) => state.selectedLeadId);
  const setSelectedLeadId = useLeadStore((state) => state.setSelectedLeadId);
  const { searchQuery } = useLeadStore();

  const { data: leads, isLoading, isError } = useLeads();

  // 2. Corregimos la lógica de filtrado (Typos corregidos)
  const filteredLeads =
    leads?.filter(
      (lead: any) =>
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        // Cambiamos 'namy' por 'name' y 'toLowercase' por 'toLowerCase'
        lead.company.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) || []; // Añadimos || [] para evitar que sea undefined

  if (isLoading) return <LeadsSkeleton />;
  if (isError) return <Alert severity='error'>Error al cargar los leads</Alert>;

  return (
    <TableContainer component={Paper} sx={{ mt: 4, boxShadow: 3 }}>
      <Typography variant='h6' sx={{ p: 2, backgroundColor: '#f5f5f5' }}>
        Seguimiento de Leads
      </Typography>
      <Table aria-label='tabla de leads'>
        <TableHead>
          <TableRow>
            <TableCell>
              <strong>Nombre</strong>
            </TableCell>
            <TableCell>
              <strong>Email</strong>
            </TableCell>
            <TableCell>
              <strong>Empresa</strong>
            </TableCell>
            <TableCell>
              <strong>Teléfono</strong>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {/* 3. IMPORTANTE: Usamos filteredLeads en lugar de leads */}
          {filteredLeads.map((lead: any) => (
            <TableRow
              key={lead.id}
              hover
              // 4. Guardamos solo el ID para seguir el estándar del store
              onClick={() => setSelectedLeadId(lead.id)}
              selected={selectedLeadId === lead.id}
              sx={{
                cursor: 'pointer',
                '&.Mui-selected': { backgroundColor: '#e3f2fd !important' },
              }}
            >
              <TableCell>{lead.name}</TableCell>
              <TableCell>{lead.email}</TableCell>
              <TableCell>{lead.company.name}</TableCell>
              <TableCell>{lead.phone}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
