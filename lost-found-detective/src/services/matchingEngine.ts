import type { Item, Match } from "../types";
const words=(s:string)=>new Set(s.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2));
function textSimilarity(a:string,b:string) {
 const A=words(a),B=words(b); if(!A.size||!B.size)return 0;
 const intersection=[...A].filter(x=>B.has(x)).length;
 return Math.round(100*intersection/(A.size+B.size-intersection));
}
function locationScore(a:string,b:string) {
 const A=a.toLowerCase(),B=b.toLowerCase();
 if(A===B)return 100;
 const tokens=[...words(A)].filter(w=>words(B).has(w));
 return Math.min(95,35+tokens.length*20);
}
function timeScore(a:Item,b:Item) {
 const days=Math.abs(new Date(a.date).getTime()-new Date(b.date).getTime())/86400000;
 return Math.max(15,Math.round(100-days*25));
}
export function findMatches(items:Item[], target:Item): Match[] {
 const opposite=items.filter(i=>i.kind!==target.kind && i.status!=="recovered");
 return opposite.map(candidate=>{
  const lost=target.kind==="lost"?target:candidate, found=target.kind==="found"?target:candidate;
  const imageScore=target.category===candidate.category?82:45;
  const descriptionScore=textSimilarity(target.name+" "+target.description+" "+target.color,candidate.name+" "+candidate.description+" "+candidate.color);
  const loc=locationScore(target.location,candidate.location);
  const tm=timeScore(target,candidate);
  const total=Math.round(imageScore*.4+descriptionScore*.3+loc*.2+tm*.1);
  return {id:`${lost.id}-${found.id}`,lostId:lost.id,foundId:found.id,imageScore,descriptionScore,locationScore:loc,timeScore:tm,total};
 }).filter(m=>m.total>=25).sort((a,b)=>b.total-a.total);
}
