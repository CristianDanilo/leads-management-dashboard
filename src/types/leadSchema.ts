import { type } from 'os';
import {z} from 'zod';

export const leadSchema = z.object({
    name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
    email: z.string().email("Introduce un correo electronico válido"),
    company: z.string().min(2, "El nombre de la empresa es obligatorio"),
});

export type LeadFormData = z.infer<typeof leadSchema>;