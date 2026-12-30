import { env } from "cloudflare:workers";
import { play } from "../../../lib/room";
export const dynamic="force-dynamic";
const headers={
 "Content-Type":"application/json; charset=utf-8",
 "Access-Control-Allow-Origin":"https://bu-qi.github.io",
 "Access-Control-Allow-Methods":"POST, OPTIONS",
 "Access-Control-Allow-Headers":"Content-Type",
 "Cache-Control":"no-store, private"
};
export function OPTIONS(){return new Response(null,{status:204,headers})}
export async function POST(request: Request) {
 const respond=(body:unknown,status:number)=>new Response(JSON.stringify(body),{status,headers});
 if(!env.DB)return respond({error:'联机服务未就绪'},503);
 let input;
 try{
  if(Number(request.headers.get("content-length"))>12288)return respond({error:'请求过长'},413);
  const raw=await request.text();
  if(raw.length>12288)return respond({error:'请求过长'},413);
  input=JSON.parse(raw);
 }catch{return respond({error:'无效请求'},400)}
 try{
  const result=await play(env.DB,input);
  return respond(result.body,result.status);
 }catch(error){
  console.error('room processing failed',String(error).slice(0,140));
  return respond({error:'联机服务暂时繁忙'},503)
 }
}
