import {create} from 'zustand';

interface Lead{
    id:number;
    name:string;
    email:string;
}
interface LeadState{
    selectedLead: Lead | null;
    setSelectedLead: (lead: Lead | null) => void;
}

export const useLeadStore = create<LeadState>((set) => ({
  selectedLead: null,
  setSelectedLead: (lead) => set({ selectedLead: lead }),
}));