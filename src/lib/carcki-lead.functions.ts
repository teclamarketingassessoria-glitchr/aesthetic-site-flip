import { createServerFn } from '@tanstack/react-start';
import { leadSchema } from './carcki-lead';
export const submitCarckiLead=createServerFn({method:'POST'}).inputValidator(leadSchema).handler(async({data})=>{
 const { saveLead }=await import('./carcki-lead.server');
 return saveLead(data);
});
