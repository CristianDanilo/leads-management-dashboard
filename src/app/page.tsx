import { Container, Grid, Typography, Box } from '@mui/material';
import LeadsTable from '../components/LeadsTable';
import LeadForm from '../components/LeadForm';
import SearchBar from '../components/SearchBar'; // <-- Importarlo

export default function Home() {
  return (
    <main style={{ minHeight: '150vh', backgroundColor: '#f0f2f5' }}>
      <Container maxWidth='lg' sx={{ py: 8 }}>
        <Typography
          variant='h3'
          component='h1'
          gutterBottom
          align='center'
          sx={{ fontWeight: 'bold', color: '#1a237e' }}
        >
          CRM Lead Manager
        </Typography>
          <Grid size={{ xs: 50, md: 8 }} >
            <Box sx={{ display: 'flex', gap: 2 }}>
              <SearchBar />
              <LeadForm />
            </Box>
            <LeadsTable />
          </Grid>
      </Container>
    </main>
  );
}
