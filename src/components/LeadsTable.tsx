'use client'
import {
    Table, TableBody, TableCell,TableContainer,
    TableHead,TableRow,Paper,Typography,Alert
} from '@mui/material';
import { useLeads } from '../hooks/useLeads';
import { useLeadStore } from '../store/useLeadStore';
import LeadsSkeleton from './LeadsSkeleton';

export default function LeadsTable(){
    const {data: leads, isLoading, isError} = useLeads();
    const setSelectedLead = useLeadStore((state) => state.setSelectedLead);
    const selectedLead = useLeadStore((state) => state.selectedLead);


    if(isLoading) return <LeadsSkeleton></LeadsSkeleton>
    if(isError) return <Alert severity='error'>Error al cargar los leads</Alert>

    return(
        <TableContainer component={Paper} sx={{mt: 4, boxShadow:3}}>
        <Typography variant='h6' sx={{p:2, backgroundColor: '#f5f5f5'}}>Seguimiento de Leads</Typography>
        <Table arial-label='tabla de leads'>
        <TableHead>
            <TableRow>
            <TableCell><strong>Nombre</strong></TableCell>
            <TableCell><strong>Email</strong></TableCell>
            <TableCell><strong>Empresa</strong></TableCell>
            <TableCell><strong>Telefono</strong></TableCell>
            </TableRow>
        </TableHead>
        <TableBody>
            {leads.map((lead: any) => (
            <TableRow key={lead.id} 
            hover 
            onClick={() => setSelectedLead(lead)}
            selected={selectedLead?.id === lead.id}
            sx={{ cursor: 'pointer', '&.Mui-selected': {backgroundColor: '#e3f2fd !important'}}}>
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
