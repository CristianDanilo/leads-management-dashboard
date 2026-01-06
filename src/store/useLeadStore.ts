import {create} from 'zustand';

interface Lead{
    id:number;
    name:string;
    email:string;
    phone:number;
}
interface LeadState {
  selectedLeadId: number | null;
  searchQuery: string;
  setSelectedLeadId: (id: number | null) => void;
  setSearchQuery: (query: string) => void;
}

export const useLeadStore = create<LeadState>((set) => ({
  selectedLeadId: null,
  searchQuery: '',
  setSelectedLeadId: (id) => set({ selectedLeadId: id }),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));