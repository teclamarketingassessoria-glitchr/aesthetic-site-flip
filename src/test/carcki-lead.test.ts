import {describe,it,expect} from 'vitest';
import {leadSchema,classify,effectiveCity,phoneDigits,safeFocus,trafficSource} from '../lib/carcki-lead';
const input={id:'a3fc5c80-40ae-4438-bd16-a10d2cc9a504',scope:'Apenas uma porta ou janela',cityChoice:'Outra cidade',otherCity:'Blumenau',constructionStage:'Reforma residencial',timing:'Daqui a mais de 6 meses',architecturalProject:'Ainda não tenho projeto',fullName:'Teste Carcki',phone:'+55 (47) 99999-1234',email:'',focus:'casa',analyticsConsent:false,attribution:{},trap:''};
describe('regras de captação',()=>{
 it('aceita unidade avulsa, sem projeto, prazo longo e email vazio',()=>expect(leadSchema.safeParse(input).success).toBe(true));
 it.each([['Esquadrias para toda a residência','Residência completa'],['Esquadrias para parte da obra','Parte da obra'],['Apenas uma porta ou janela','Unidade avulsa']])('classifica %s', (scope,result)=>expect(classify(scope)).toBe(result));
 it('exige cidade livre quando outra',()=>expect(leadSchema.safeParse({...input,otherCity:''}).success).toBe(false));
 it('descarta cidade condicional na escolha da lista',()=>expect(effectiveCity('Brusque','Blumenau')).toBe('Brusque'));
 it('valida email preenchido',()=>expect(leadSchema.safeParse({...input,email:'inválido'}).success).toBe(false));
 it('normaliza telefone colado com +55',()=>expect(phoneDigits('+55 (47) 99999-1234')).toBe('47999991234'));
 it('rejeita telefone sem DDD',()=>expect(leadSchema.safeParse({...input,phone:'99991234'}).success).toBe(false));
 it('foco desconhecido usa casa',()=>expect(safeFocus('<script>')).toBe('casa'));
 it('distingue Google Ads de direto',()=>{expect(trafficSource({gclid:'abc'})).toBe('Google Ads');expect(trafficSource({})).toBe('Direto');});
});
