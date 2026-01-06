'use client'
import { TextField, InputAdornment, Paper } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { useLeadStore } from "../store/useLeadStore";

export default function SearchBar(){
    const {searchQuery, setSearchQuery} = useLeadStore();

    return(
        <Paper sx={{ p:1, mb:4, display: 'flex', alignItems: 'center'}}>
            <TextField
            fullWidth
            variant="outlined"
            placeholder="Buscar lead por nombre o empresa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            slotProps={{
                input: {
                    startAdornment:(
                        <InputAdornment position='start'>
                        <SearchIcon></SearchIcon>
                        </InputAdornment>
                    )
                }
            }}></TextField>
        </Paper>
    )
}