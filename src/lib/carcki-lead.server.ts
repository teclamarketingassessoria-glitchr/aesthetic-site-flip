import { getRequest } from '@tanstack/react-start/server';
import { notifyOwner } from '@lovable.dev/email-js';
import type { z } from 'zod';
import { classify,effectiveCity,trafficSource,leadSchema } from './carcki-lead';
async function hash(v:string){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v));return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');}
export async function saveLead(data:z.output<typeof leadSchema>):Promise<{ok:boolean;id?:string}>{
 try{
  if(data.trap)return {ok:false};
  const request=getRequest();
  const origin=request.headers.get('origin');
  if(origin&&new URL(origin).host!==new URL(request.url).host)return {ok:false};
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const attribution=data.analyticsConsent?data.attribution:{};
  const payload={scope:data.scope,city_choice:data.cityChoice,city:effectiveCity(data.cityChoice,data.otherCity),construction_stage:data.constructionStage,timing:data.timing,architectural_project:data.architecturalProject,classification:classify(data.scope),full_name:data.fullName,phone:data.phone,email:data.email,focus:data.focus,source:trafficSource(attribution),attribution,analytics_consent:data.analyticsConsent};
  const payloadHash=await hash(JSON.stringify(payload));
  const {data:existing,error:readError}=await supabaseAdmin.from('carcki_leads').select('id,payload_hash,notification_sent').eq('id',data.id).maybeSingle();
  if(readError)return {ok:false};
  if(existing&&existing.payload_hash!==payloadHash)return {ok:false};
  if(!existing){
   const ipHash=await hash(request.headers.get('cf-connecting-ip')??'local-preview');
   const {count,error:countError}=await supabaseAdmin.from('carcki_leads').select('id',{count:'exact',head:true}).eq('ip_hash',ipHash).gte('created_at',new Date(Date.now()-3600000).toISOString());
   if(countError||(count??0)>=10)return {ok:false};
   const {error}=await supabaseAdmin.from('carcki_leads').insert({...payload,id:data.id,payload_hash:payloadHash,ip_hash:ipHash});
   if(error&&error.code!=='23505')return {ok:false};
   if(error){const {data:row}=await supabaseAdmin.from('carcki_leads').select('payload_hash').eq('id',data.id).single();if(row?.payload_hash!==payloadHash)return {ok:false};}
  }
  // Local verification stores real rows but never emails a real person.
  const local=['localhost','127.0.0.1'].includes(new URL(request.url).hostname);
  if(!local&&!existing?.notification_sent){
   const result=await notifyOwner({subject:'Carcki — nova solicitação de orçamento',text:`Pedido: ${data.id}\nNome: ${data.fullName}\nTelefone: ${data.phone}\nE-mail: ${data.email||'Não informado'}\nEscopo: ${data.scope}\nClassificação: ${payload.classification}\nCidade escolhida: ${data.cityChoice}\nCidade da obra: ${payload.city}\nEtapa da construção: ${data.constructionStage}\nContratação: ${data.timing}\nProjeto arquitetônico: ${data.architecturalProject}\nOrigem: ${payload.source}\nPágina: lp_portas_janelas\nFoco: ${data.focus}\nCampanha: ${JSON.stringify(attribution)}`, ...(data.email?{replyTo:data.email}:{})},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`carcki-lead-${data.id}`});
   console.log('owner notification',JSON.stringify(result));
   if(result.sent)await supabaseAdmin.from('carcki_leads').update({notification_sent:true}).eq('id',data.id);
  }
  return {ok:true,id:data.id};
 }catch{return {ok:false};}
}
