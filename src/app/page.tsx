import LeadsTable from '../components/LeadsTable';
import LeadForm from '../components/LeadForm';
import { Container, Typography, Box } from '@mui/material';

export default function Home() {
  return (
    <main style={{backgroundColor: '#000', minHeight: '100vh'}}>
      <Container maxWidth='lg' sx={{ py: 8 }}>
        <Typography variant='h3' component='h1' gutterBottom align='center' sx={{color: '#fff', mb: 6 }}>
          Panel de Control SaaS
        </Typography>
        <Box sx={{ mb: 4}}>
          <LeadForm></LeadForm>
        </Box>
        <LeadsTable />
      </Container>
    </main>
  );
}
