import {useQuery} from '@tanstack/react-query'

export function useLeads(){
    return useQuery({
        queryKey : ['leads'],
        queryFn: async () => {
            const res = await fetch('https://jsonplaceholder.typicode.com/users')
            if(!res.ok) throw new Error('Error al cargar leads')
            return res.json()
        }
    })
}