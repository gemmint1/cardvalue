import {createHash,timingSafeEqual} from 'node:crypto';
export async function POST(req){
const hash=s=>createHash('sha256').update(s).digest();
const secret=process.env.CARDVALUE_PREVIEW_PASSWORD;
if(!secret||!timingSafeEqual(hash(secret),hash(req.headers.get('x-cardvalue-password')||'')))return Response.json({error:'Scanner password required.'},{status:401});
if(!process.env.CARD_API_KEY)return Response.json({error:'Pricing key not configured.'},{status:503});
try{
const body=await req.text();if(body.length>4000)return Response.json({error:'Request too large.'},{status:400});
const c=JSON.parse(body);const clean=v=>String(v||'').replace(/[^a-zA-Z0-9 /.-]/g,' ').trim().slice(0,100);
const fields=['player','year','set','number','variation','grade'].map(k=>clean(c[k]));
if(fields.slice(0,4).some(v=>!v||/unknown/i.test(v)))return Response.json({error:'Confirm player, year, set and card number first.'},{status:400});
const q=fields.filter(v=>v&&!/^(raw|base|unknown|none)$/i.test(v)).map(v=>'"'+v+'"').join(' ')+' -(lot,reprint,replica)';
const url=new URL('https://www.thecardapi.com/api/v1/market/sales');url.searchParams.set('q',q);url.searchParams.set('limit','25');
const r=await fetch(url,{headers:{'x-market-api-key':process.env.CARD_API_KEY},cache:'no-store',signal:AbortSignal.timeout(12000),redirect:'error'});
if(!r.ok)return Response.json({error:'Pricing provider returned '+r.status+'. Check key, plan or allowance.'},{status:502});
const d=await r.json();if(!Array.isArray(d.data))throw Error('schema');
const seen=new Set();const sales=d.data.filter(s=>s.price_confirmed===true&&s.currency==='USD'&&Number.isFinite(Number(s.price))&&Number(s.price)>0&&s.id&&!seen.has(s.id)&&(seen.add(s.id),true)).map(s=>({id:String(s.id),title:String(s.title||''),price:Number(s.price),date:String(s.sale_date||s.sold_at||''),grade:String(s.grade||''),grader:String(s.grader||'')}));
return Response.json({sales},{headers:{'Cache-Control':'no-store'}});
}catch{return Response.json({error:'Pricing lookup failed. Try again.'},{status:502})}
}