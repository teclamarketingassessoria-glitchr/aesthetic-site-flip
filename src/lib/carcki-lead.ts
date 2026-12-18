import { z } from 'zod';
export const questions = [
 { key: 'scope', title: 'O que você precisa para sua obra?', options: ['Esquadrias para toda a residência','Esquadrias para parte da obra','Apenas uma porta ou janela'] },
 { key: 'cityChoice', title: 'Em qual cidade está localizada sua obra?', options: ['Brusque','Florianópolis','Joinville','Balneário Camboriú','São Francisco do Sul','Bombinhas','Outra cidade'] },
 { key: 'constructionStage', title: 'Em qual etapa está sua construção?', options: ['Projeto arquitetônico em desenvolvimento','Projeto aprovado, preparando a construção','Obra em andamento','Reforma residencial'] },
 { key: 'timing', title: 'Quando pretende contratar as esquadrias?', options: ['Nos próximos 30 dias','Entre 1 e 3 meses','Entre 3 e 6 meses','Daqui a mais de 6 meses'] },
 { key: 'architecturalProject', title: 'Você já possui o projeto arquitetônico da residência?', options: ['Sim, o projeto está finalizado','Está em desenvolvimento','Ainda não tenho projeto'] },
] as const;
export const focusCopy = {
 casa: { title:'Portas e janelas sob medida para sua casa', text:'Está construindo ou reformando? A Carcki ajuda você a escolher os modelos em PVC e a entender o que muda no preço. Você pode começar mesmo sem as medidas.', first:0 },
 janelas:{ title:'Janelas sob medida para sua casa', text:'De correr ou de abrir? Conte em que fase está sua obra. A Carcki ajuda você a comparar modelos em PVC para cada ambiente.', first:2 },
 portas:{ title:'Portas de correr sob medida para sua casa', text:'Quer abrir a sala para a varanda ou integrar a área gourmet? Conheça as opções em PVC da Carcki e peça seu orçamento.', first:1 },
 conforto:{ title:'O barulho da rua chega até o seu quarto?', text:'O tipo de vidro e a vedação fazem diferença. A Carcki ajuda você a escolher janelas de PVC que podem reduzir o ruído em casa.', first:0 },
} as const;
export function safeFocus(value: unknown): keyof typeof focusCopy {
 return value === 'janelas' || value === 'portas' || value === 'conforto' ? value : 'casa';
}
export function phoneDigits(value:string) { let n=value.replace(/\D/g,''); if(n.startsWith('55')&&n.length>11) n=n.slice(2); return n.slice(0,11); }
export function maskPhone(value:string) { const n=phoneDigits(value); if(n.length<3)return n; const rest=n.slice(2); const split=rest.length>8?5:4; return `(${n.slice(0,2)}) ${rest.slice(0,split)}${rest.length>split?'-'+rest.slice(split):''}`; }
const choice=(options:readonly string[])=>z.string().refine(v=>options.includes(v),'Escolha uma opção.');
export const leadSchema=z.object({
 id:z.string().uuid(), scope:choice(questions[0].options),cityChoice:choice(questions[1].options),otherCity:z.string().trim().max(100),constructionStage:choice(questions[2].options),timing:choice(questions[3].options),architecturalProject:choice(questions[4].options),
 fullName:z.string().trim().min(3,'Informe seu nome completo.').max(100).refine(v=>v.split(/\s+/).length>=2,'Informe seu nome completo.'),
 phone:z.string().max(30).transform(phoneDigits).refine(v=>/^[1-9]\d{9,10}$/.test(v),'Informe um telefone com DDD.'),email:z.union([z.literal(''),z.string().trim().email('Confira seu e-mail.').max(255)]),focus:z.enum(['casa','janelas','portas','conforto']), analyticsConsent:z.boolean(),attribution:z.record(z.string().max(200)).refine(v=>Object.keys(v).every(k=>['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid'].includes(k))),trap:z.string().max(200),
}).superRefine((v,ctx)=>{if(v.cityChoice==='Outra cidade'&&v.otherCity.length<2)ctx.addIssue({code:z.ZodIssueCode.custom,path:['otherCity'],message:'Informe a cidade da obra.'});});
export type LeadInput=z.input<typeof leadSchema>;
export function classify(scope:string){return scope===questions[0].options[0]?'Residência completa':scope===questions[0].options[1]?'Parte da obra':'Unidade avulsa';}
export function effectiveCity(city:string,other:string){return city==='Outra cidade'?other.trim():city;}
export function trafficSource(a:Record<string,string>){return a['gclid']||a['gbraid']||a['wbraid']||a['utm_source']?.toLowerCase()==='google'?'Google Ads':a['utm_source']?'Campanha':'Direto';}
export const failureMessage='Não conseguimos enviar seus dados agora. Confira sua conexão e tente novamente.';
