'use client'
import {Box, Skeleton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow}  from '@mui/material'

export default function LeadsSkeleton(){
    const rows = [1,2,3,4,5];

    return (
      <TableContainer component={Paper} sx={{ mt: 4 }}>
        <Box sx={{ p: 2, backgroundColor: '#f5f5f5' }}></Box>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <Skeleton variant='text'></Skeleton>
              </TableCell>
              <TableCell>
                <Skeleton variant='text'></Skeleton>
              </TableCell>
              <TableCell>
                <Skeleton variant='text'></Skeleton>
              </TableCell>
              <TableCell>
                <Skeleton variant='text'></Skeleton>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row}>
                <TableCell>
                  <Skeleton variant='rectangular' height={20}></Skeleton>
                </TableCell>
                <TableCell>
                  <Skeleton variant='rectangular' height={20}></Skeleton>
                </TableCell>
                <TableCell>
                  <Skeleton variant='rectangular' height={20}></Skeleton>
                </TableCell>
                <TableCell>
                  <Skeleton variant='rectangular' height={20}></Skeleton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
}