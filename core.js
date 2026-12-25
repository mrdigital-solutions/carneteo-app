// Règles partagées par le navigateur et le serveur : calculs au centime, facturation, fusion.
// Tous les montants sont des centimes entiers.
const Core=(()=>{
const sum=a=>a.reduce((x,y)=>x+y,0)
const round=x=>Math.sign(x)*Math.round(Math.abs(x))||0
const same=(a,b)=>{
 if(a===b)return true
 if(a==null||b==null)return (a??null)===(b??null)
 if(typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false
 if(Array.isArray(a))return a.length===b.length&&a.every((x,i)=>same(x,b[i]))
 return [...new Set([...Object.keys(a),...Object.keys(b)])].every(k=>same(a[k],b[k]))
}
const copy=v=>v===undefined?undefined:structuredClone(v)

// ---------- Calculs ----------
const area=d=>Math.round(d.l*100)*Math.round(d.w*100)/10000
const cents=d=>round(Math.round((d.qty??area(d))*10000)*Math.round(d.rate*100)/10000)
const taxOf=(base,rate)=>round(base*Math.round(rate*10)/1000)
// Remise en centimes, ou 0 si elle est absente ou atteint le total.
function discountAmount(gross,d){
 const v=Number(d?.value);if(!(v>0)||!['pct','eur'].includes(d.type))return 0
 const a=d.type==='pct'?round(gross*v/100):round(v*100)
 return a<gross?a:0
}
function amounts(lines,reverse=false,discount=null){
 const groups=new Map()
 for(const d of lines){const r=reverse?0:Number(d.vat);groups.set(r,(groups.get(r)||0)+cents(d))}
 const gross=sum([...groups.values()]),off=discountAmount(gross,discount)
 // La remise est répartie au centime entre les taux de TVA, selon leur part.
 if(off){let seen=0,given=0;for(const [r,base] of groups){seen+=base;const upTo=round(off*seen/gross);groups.set(r,base-(upTo-given));given=upTo}}
 const taxes=[...groups].map(([rate,base])=>({rate,base,value:taxOf(base,rate)})).sort((a,b)=>a.rate-b.rate)
 const ht=sum(taxes.map(t=>t.base)),tax=sum(taxes.map(t=>t.value))
 return {ht,taxes,tax,total:ht+tax,...(off?{discount:{type:discount.type,value:Number(discount.value),amount:off}}:{})}
}
// Remise d'un document, seulement si ses lignes et son total s'accordent.
const discountOf=q=>q?.discount?.amount>0&&sum((q.lines||[]).map(cents))-q.discount.amount===q.ht?q.discount:null
const taxesOf=q=>q.taxes||[{rate:Number(q.rate||0),base:q.ht,value:q.tax}]

// ---------- Facturation ----------
const issued=q=>Boolean(q.invoice&&!q.draft)
const KINDS={directe:'Facture',totale:'Facture',acompte:'Facture d’acompte',situation:'Facture de situation',solde:'Facture de solde',avoir:'Avoir'}
// Un encaissement enregistré ne se modifie pas et ne s'efface pas : on ajoute son annulation.
const receipt=v=>Boolean(v&&(v.val>0||v.invoice||v.refund||v.cancels))
const cancelOf=(v,date)=>({uid:v.uid+':annul',cancels:v.uid,val:-v.val,date,text:'Annulation · '+v.text,...(v.invoice?{invoice:v.invoice}:{}),...(v.refund?{refund:true}:{})})
const canCancel=(list,v)=>receipt(v)&&!v.cancels&&!list.some(x=>x.cancels===v.uid)
const credits=(j,q)=>j.docs.filter(d=>issued(d)&&d.kind==='avoir'&&d.creditOf===q.uid)
// Toutes les pièces émises rattachées à un devis, avoirs compris.
function linked(j,quote){
 const bills=j.docs.filter(d=>issued(d)&&d.kind!=='avoir'&&d.quote===quote.uid)
 return bills.flatMap(b=>[b,...credits(j,b)])
}
function addTaxes(docs){
 const m=new Map()
 for(const t of docs.flatMap(taxesOf)){const v=m.get(t.rate)||{rate:t.rate,base:0,value:0};v.base+=t.base;v.value+=t.value;m.set(t.rate,v)}
 return m
}
const paidOn=(j,q)=>sum((j.cash||[]).filter(v=>v.invoice===q.id).map(v=>v.val))
const held=(j,q)=>q.retention&&!(j.released||[]).some(r=>r.invoice===q.uid)?q.retention.amount:0
// Ce que le client doit encore sur cette facture (négatif : à rembourser).
const netOf=(j,q)=>q.total+sum(credits(j,q).map(c=>c.total))
function left(j,q){
 if(!issued(q)||q.kind==='avoir')return 0
 const net=netOf(j,q)
 return net-Math.min(held(j,q),Math.max(0,net))-paidOn(j,q)
}
function progress(j,quote){
 const docs=linked(j,quote),billed=sum(docs.map(d=>d.total))
 return {total:quote.total,billed,rest:quote.total-billed,paid:sum(docs.filter(d=>d.kind!=='avoir').map(d=>paidOn(j,d)))}
}
const fr=n=>String(n).replace('.',',')
// Contenu d'une facture issue d'un devis ou d'un avoir. Le serveur le recalcule à l'émission.
function build(j,doc){
 const fail=m=>{throw Object.assign(Error(m),{rule:true})}
 const value=Number(doc.value)
 const line=(name,rate,base)=>({name,qty:1,unit:'forfait',rate:base/100,vat:rate})
 const finish=(lines,taxes)=>{
  taxes=taxes.filter(t=>t.base||t.value).sort((a,b)=>a.rate-b.rate)
  const ht=sum(taxes.map(t=>t.base)),tax=sum(taxes.map(t=>t.value))
  return {lines,taxes,ht,tax,total:ht+tax}
 }
 if(doc.kind==='avoir'){
  const target=j.docs.find(d=>d.uid===doc.creditOf)
  if(!target||!issued(target)||target.kind==='avoir')fail('Facture d’origine introuvable.')
  if(!(value>0&&value<=100))fail('Indiquez un pourcentage entre 0 et 100.')
  const done=addTaxes(credits(j,target)),taxes=[],lines=[]
  for(const t of taxesOf(target)){
   const before=done.get(t.rate)||{base:0,value:0}
   let base=value===100?-t.base-before.base:-round(t.base*value/100)
   const pctDone=sum(credits(j,target).map(x=>Number(x.value)))
   if(Math.abs(pctDone+value-100)<1e-8)base=-t.base-before.base
   const tax=value===100||before.base+base===-t.base?-t.value-before.value:taxOf(before.base+base,t.rate)-before.value
   if(Math.abs(before.base+base)>Math.abs(t.base))fail('Le total des avoirs dépasserait la facture.')
   if(!base&&!tax)continue
   taxes.push({rate:t.rate,base,value:tax});lines.push(line('Avoir sur '+target.id+(value<100?' · '+fr(value)+' %':''),t.rate,base))
  }
  const r=finish(lines,taxes)
  if(!(r.total<0))fail('Cette facture est déjà entièrement annulée.')
  return r
 }
 if(['acompte','situation','solde','totale'].includes(doc.kind)){
  const quote=j.docs.find(d=>d.uid===doc.quote&&!d.invoice)
  if(!quote)fail('Devis d’origine introuvable.')
  if(!['Accepté','Facturé'].includes(quote.status))fail('Le devis doit d’abord être accepté.')
  const before=linked(j,quote),done=addTaxes(before),all=taxesOf(quote),taxes=[],lines=[]
  if(doc.kind==='totale'&&before.some(d=>d.total>0)&&sum(before.map(d=>d.total)))fail('Ce devis est déjà en partie facturé. Choisissez le solde.')
  const full=['solde','totale'].includes(doc.kind),pct=full?100:value
  if(!(pct>0&&pct<=100))fail('Indiquez un pourcentage entre 0 et 100.')
  for(const t of all){
   const prior=done.get(t.rate)||{base:0,value:0}
   let base,tax
   if(doc.kind==='acompte'){const deposits=before.filter(d=>d.kind==='acompte')
    const previousPct=sum(deposits.map(d=>Number(d.value)))
    const cumulative=deposits.length===before.length
    if(cumulative&&previousPct+pct>100.00000001)fail('Le cumul des acomptes dépasse 100 %.')
    base=cumulative?round(t.base*(previousPct+pct)/100)-prior.base:round(t.base*pct/100)
    tax=prior.base+base===t.base?t.value-prior.value:taxOf(prior.base+base,t.rate)-prior.value}
   else {const goal=full?t.base:round(t.base*pct/100);base=goal-prior.base;tax=(full?t.value:taxOf(goal,t.rate))-prior.value}
   if(prior.base+base>t.base)fail('Le montant dépasserait le devis. Réduisez le pourcentage ou facturez le solde.')
   taxes.push({rate:t.rate,base,value:tax})
   if(doc.kind==='acompte')lines.push(line('Acompte de '+fr(pct)+' % sur devis '+quote.id,t.rate,base))
   if(doc.kind==='situation')lines.push(line('Travaux réalisés à '+fr(pct)+' % · devis '+quote.id,t.rate,round(t.base*pct/100)))
  }
  if(full)lines.push(...copy(quote.lines).map(l=>({...l,vat:quote.reverse?0:Number(l.vat??quote.rate??0)})))
  if(doc.kind!=='acompte')for(const d of before)for(const t of taxesOf(d))lines.push(line((d.kind==='avoir'?'Reprise avoir ':'Déduction facture ')+d.id,t.rate,-t.base))
  const r=finish(lines,taxes),off=full&&discountOf(quote)
  if(off)r.discount=copy(off)
  if(!(r.total>0))fail(doc.kind==='situation'?'Cet avancement est déjà facturé. Indiquez un pourcentage cumulé plus élevé.':'Ce devis est déjà entièrement facturé.')
  return r
 }
 if(!Array.isArray(doc.lines)||!doc.lines.length||doc.lines.some(l=>!String(l.name||'').trim()||!(cents(l)>0)||!Number.isFinite(cents(l))||!doc.reverse&&![0,5.5,10,20].includes(Number(l.vat))))fail('Vérifiez les lignes de la facture.')
 const made=amounts(doc.lines,doc.reverse,doc.discount)
 if(doc.discount&&!made.discount)fail('La remise doit rester inférieure au total HT.')
 return {lines:copy(doc.lines),...made}
}
const retentionOf=(total,rate)=>{rate=Number(rate)||0;return rate>0&&rate<=5&&total>0?{rate,amount:round(total*rate/100)}:null}

// ---------- Modifications par élément ----------
const TEXTS=['notes','photos','memos'],LISTS=['dims','cash','hours','items','visits','released','conflicts','docs']
const isList=k=>TEXTS.includes(k)||LISTS.includes(k)
function stamp(jobs,uid){
 const mark=list=>{const seen=new Set();for(const x of list){if(!x.uid||seen.has(x.uid))x.uid=uid();seen.add(x.uid)}}
 mark(jobs)
 for(const j of jobs)for(const k of LISTS)if(j[k])mark(j[k])
 return jobs
}
// Empreinte courte : évite de renvoyer une photo entière pour la supprimer.
function digest(s){
 let a=0xdeadbeef,b=0x41c6ce57
 for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
 a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909)
 return s.length+':'+(4294967296*(2097151&b)+(a>>>0)).toString(36)
}
function fields(was,now,skip=()=>false){
 const set={}
 for(const k of new Set([...Object.keys(was),...Object.keys(now)]))if(k!=='uid'&&!skip(k)&&!same(was[k],now[k]))set[k]=[was[k]??null,now[k]??null]
 return Object.keys(set).length?set:null
}
function diff(base,now){
 const ops=[],old=new Map(base.map(j=>[j.uid,j]))
 for(const j of now){
  const b=old.get(j.uid)
  if(!b){ops.push({t:'job',full:copy(j)});continue}
  const set=fields(b,j,isList)
  if(set)ops.push({t:'set',job:j.uid,set})
  for(const list of TEXTS){
   const rest=[...(b[list]||[])],add=[]
   ;(j[list]||[]).forEach((s,at)=>{const n=rest.indexOf(s);if(n<0)add.push({t:'add',job:j.uid,list,at,value:s});else rest.splice(n,1)})
   ops.push(...rest.map(s=>({t:'cut',job:j.uid,list,key:digest(s)})),...add)
  }
  for(const list of LISTS){
   const prev=new Map((b[list]||[]).map(x=>[x.uid,x]))
   for(const x of j[list]||[]){
    const p=prev.get(x.uid);prev.delete(x.uid)
    if(!p)ops.push({t:'new',job:j.uid,list,full:copy(x)})
    else if(list==='docs'){if(!same(p,x))ops.push({t:'doc',job:j.uid,was:copy(p),full:copy(x)})}
    else {const s=fields(p,x);if(s)ops.push({t:'set',job:j.uid,list,item:x.uid,set:s,full:copy(x)})}
   }
   for(const p of prev.values())ops.push({t:'del',job:j.uid,list,item:p.uid,was:copy(p)})
  }
 }
 return ops
}
const nextId=(jobs,prefix)=>{
 const used=new Set(jobs.flatMap(j=>j.docs.map(d=>d.id)))
 let n=1,id
 do id=prefix+(prefix==='BR-'?n:String(n).padStart(3,'0'));while(used.has(id)&&n++)
 return id
}
// Applique des modifications au dossier du serveur. Rien n'est perdu en silence :
// une valeur remplacée va dans « conflicts », un document modifié deux fois est conservé en copie.
function apply(jobs,ops,{uid,today}){
 let adjusted=false
 const freeId=d=>{if(jobs.some(j=>j.docs.some(x=>x!==d&&x.id===d.id))){d.id=nextId(jobs,d.invoice?'BR-':'D-');adjusted=true}}
 const addDoc=(j,d,note)=>{
  // Seul le serveur émet : une facture reçue est toujours un brouillon.
  if(d.invoice&&(!d.draft||!/^BR-/.test(d.id))){d.draft=true;d.id=nextId(jobs,'BR-');adjusted=true}
  for(const k of ['issuer','issuedAt'])delete d[k]
  if(note){(d.history??=[]).push({date:today,text:note});adjusted=true}
  j.docs.push(d);freeId(d)
 }
 const put=(j,list,target,set)=>{
  for(const [k,[was,now]] of Object.entries(set)){
   if(k==='uid'||!list&&isList(k)||['__proto__','constructor','prototype'].includes(k))continue
   const cur=target[k]??null
   if(!same(cur,was)&&!same(cur,now)&&list!=='conflicts'){
    (j.conflicts??=[]).push({uid:uid(),list:list||'',item:list?target.uid:'',field:k,kept:now,other:cur,date:today});adjusted=true
   }
   if(now===null)delete target[k];else target[k]=copy(now)
  }
 }
 for(const op of ops){
  if(op.t==='job'){
   if(jobs.some(j=>j.uid===op.full.uid))continue
   const j=copy(op.full),d=j.docs||[]
   for(const k of ['notes','photos','dims','docs'])j[k]??=[]
   j.docs=[];jobs.push(j);d.forEach(x=>addDoc(j,x));continue
  }
  const j=jobs.find(x=>x.uid===op.job)
  if(!j||op.list&&!isList(op.list)){adjusted=true;continue}
  const list=op.list?(j[op.list]??=[]):null
  if(op.t==='add')list.splice(Math.min(Math.max(0,op.at|0),list.length),0,String(op.value))
  else if(op.t==='cut'){const n=list.findIndex(s=>digest(s)===op.key);if(n<0)adjusted=true;else list.splice(n,1)}
  else if(op.t==='new'){
   if(list.some(x=>x.uid===op.full.uid))continue
   if(op.list==='docs')addDoc(j,copy(op.full))
   else if(op.list==='cash'&&receipt(op.full)){
    let v=copy(op.full);adjusted=true
    if(v.cancels){const x=list.find(y=>y.uid===v.cancels);if(!x||!canCancel(list,x))continue;v=cancelOf(x,v.date)}
    v.at=new Date().toISOString();list.push(v)
   }else list.push(copy(op.full))
  }
  else if(op.t==='set'){
   if(!op.list){put(j,'',j,op.set);continue}
   if(op.list==='docs'){adjusted=true;continue}
   const x=list.find(v=>v.uid===op.item)
   if(op.list==='cash'&&receipt(x)){adjusted=true;continue}
   // Supprimé ailleurs mais modifié ici : on garde la modification.
   if(!x){list.push(copy(op.full));adjusted=true}else put(j,op.list,x,op.set)
  }
  else if(op.t==='del'){
   const n=list.findIndex(v=>v.uid===op.item);if(n<0)continue
   const x=list[n]
   if(op.list==='cash'&&receipt(x)){
    adjusted=true
    if(canCancel(list,x))list.push({...cancelOf(x,today.split('/').reverse().join('-')),at:new Date().toISOString()})
    continue
   }
   const locked=op.list==='docs'&&(issued(x)||j.docs.some(d=>issued(d)&&d.quote===x.uid))
   if(locked||!same(x,op.was)){adjusted=true;continue}
   list.splice(n,1)
  }
  else if(op.t==='doc'){
   const n=j.docs.findIndex(v=>v.uid===op.full.uid),cur=j.docs[n],next=copy(op.full)
   if(!cur){addDoc(j,next,'Conservé : supprimé sur un autre appareil');continue}
   if(same(cur,next))continue
   const billed=!cur.invoice&&j.docs.some(d=>issued(d)&&d.quote===cur.uid)
   if(issued(cur)||billed){adjusted=true;continue}
   if(same(cur,op.was)&&Boolean(cur.invoice)===Boolean(next.invoice)){
    next.id=cur.id;if(next.invoice)next.draft=true
    for(const k of ['issuer','issuedAt'])delete next[k]
    j.docs[n]=next;continue
   }
   next.uid=uid();delete next.sign;delete next.agreed;delete next.by;if(!next.invoice)next.status='Brouillon'
   addDoc(j,next,'Copie : '+cur.id+' a aussi été modifié sur un autre appareil')
  }
 }
 return {adjusted}
}
// Reprend la version du serveur sans changer la position des éléments déjà affichés.
function arrange(local,remote){
 const order=(a=[],b=[])=>{const m=new Map(b.map(x=>[x.uid,x])),kept=a.filter(x=>m.has(x.uid)).map(x=>m.get(x.uid)),s=new Set(kept);return [...kept,...b.filter(x=>!s.has(x))]}
 return order(local,remote).map(r=>{
  const l=local.find(x=>x.uid===r.uid)
  if(l)for(const k of LISTS)if(r[k])r[k]=order(l[k],r[k])
  return r
 })
}
return {receipt,cancelOf,canCancel,sum,round,same,area,cents,amounts,discountOf,taxesOf,issued,KINDS,credits,linked,paidOn,held,netOf,left,progress,build,retentionOf,stamp,diff,apply,arrange,nextId,digest}
})()
if(typeof module!=='undefined')module.exports=Core
