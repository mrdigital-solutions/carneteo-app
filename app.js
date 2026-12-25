const tiles="<svg class=\"tiles\" viewBox=\"0 0 150 140\"><g transform=\"translate(0 38)\"><path d=\"M8 40L75 5 142 40 75 75Z\" fill=\"#153954\" stroke=\"#63e2d2\"/><path d=\"M41 23L108 58M41 58L108 23\" stroke=\"#092440\" stroke-width=\"2\"/></g><g transform=\"translate(0 19)\"><path d=\"M8 40L75 5 142 40 75 75Z\" fill=\"#135369\" stroke=\"#63e2d2\"/><path d=\"M41 23L108 58M41 58L108 23\" stroke=\"#092440\" stroke-width=\"2\"/></g><g transform=\"translate(0 0)\"><path d=\"M8 40L75 5 142 40 75 75Z\" fill=\"#12c6ac\" stroke=\"#63e2d2\"/><path d=\"M41 23L108 58M41 58L108 23\" stroke=\"#092440\" stroke-width=\"2\"/></g></svg>",icons=["<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14\"/><path d=\"M12 5v14\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m9 18 6-6-6-6\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\"/><path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/><path d=\"m14.5 12.5 2-2\"/><path d=\"m11.5 9.5 2-2\"/><path d=\"m8.5 6.5 2-2\"/><path d=\"m17.5 15.5 2-2\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M14 19h6\"/><path d=\"M17 16v6\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 6 9 17l-5-5\"/></svg>","<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/></svg>"];
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog')
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=c=>(c/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'}),num=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:4}),day=()=>new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
let state,jobs,idx=0,job,dims,lines,busy=false
if(!localStorage.ct&&sessionStorage.ct)localStorage.ct=sessionStorage.ct;sessionStorage.removeItem('ct')
window.addEventListener('storage',v=>{if(v.key==='ct')location.reload()})
const ONLINE=Boolean(window.CARNETEO),API=window.CARNETEO?.api||''
const post=(url,obj,wait)=>fetch(API+url,{...(wait?{signal:AbortSignal.timeout(wait)}:{}),method:'POST',headers:{authorization:localStorage.ct||'','Content-Type':'application/json'},body:JSON.stringify(obj)})
async function save(fn,next){
 if(busy&&!await whenFree())return
 busy=true
 const slow=setTimeout(()=>toast('Enregistrement…'),900)
 const original=structuredClone(jobs)
 try{fn();await persist()
 }catch(err){state.jobs=jobs=original;job=jobs[idx];if(err.free)freeLimit(err.free);else alert(err.message);return}
 finally{busy=false;clearTimeout(slow)}
 dirtyBox=dirtyPage=false
 dialog.close();next()
}
function styleActions(root){
 root.querySelectorAll('button.primary,button.wide,button.pill,button.btn').forEach(button=>{
 if(button.querySelector('svg'))return
 const text=button.textContent.trim()
 const icon=/^(Créer|Ajouter|Nouveau|Nouvelle|Dupliquer)/.test(text)?0:/^(Enregistrer|Valider|Confirmer)/.test(text)?10:1
 button.insertAdjacentHTML('afterbegin',icons[icon])
 })
}
function render(content,tab=1){
 $('.news8')?.remove()
 main.innerHTML=content;styleActions(main);window.scrollTo(0,0)
 const activeSide=[...document.querySelectorAll('nav button[data-path]')].find(el=>location.hash==='#/'+el.dataset.path)
 document.querySelectorAll('nav button[data-path]').forEach(el=>el.classList.toggle('active',el===activeSide))
 document.querySelectorAll('nav div').forEach((el,i)=>el.classList.toggle('active',i===tab&&!(activeSide&&matchMedia('(min-width:1200px)').matches)))
}
const btn=(label,action,c='primary')=>`<button class="${c}" onclick="${action}">${label}</button>`
const title=(name,sub,extra='')=>`<div class="row"><div><h1>${name}</h1><small>${sub}</small></div>${extra}</div>`
const receiptIcon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3l2 1.5L9.5 3 12 4.5 14.5 3 17 4.5 19 3v18l-2-1.5-2.5 1.5-2.5-1.5L9.5 21 7 19.5 5 21Z"/><path d="M14.5 9.3A3.5 3.5 0 1 0 14.5 15M8 11h5m-5 2h5"/></svg>'
function creationTabs(active=''){
 return '<div class="creationTabs" aria-label="Création de documents">'+['facture','devis'].map((type,i)=>
 '<button '+(active===type?'aria-current="page"':'')+' onclick="createPage(\''+type+'\')">'+(i?icons[6]:receiptIcon)+(i?'Créer un devis':'Créer une facture')+'</button>').join('')+'</div>'
}
function createPage(type){
 const invoice=type==='facture',n=invoice?4:3
 linkTo('documents/creer-'+type)
 render(title('Documents','Devis et factures',creationTabs(type))+
 '<div class="selectProject">'+back('Tous les documents','docs()')+
 '<h2>'+(invoice?'Nouvelle facture · sans devis':'Nouveau devis')+'</h2><p>Choisissez un chantier ou créez-en un pour un nouveau client.</p>'+
 btn(icons[0]+'Nouveau chantier','jobForm(-1,-1,'+n+')','link')+
 (jobs.length?list(i=>'select('+i+');action('+n+')'):'')+'</div>',3)
}
function docHeading(tab){
 const all=entries(),bills=all.filter(x=>x.q.invoice)
 const tabs=[['tous','Tous',all.length],['devis','Devis',all.length-bills.length],['factures','Factures',bills.length]]
 tabs.push(['avoirs','Avoirs',all.filter(x=>x.q.kind==='avoir').length])
 return '<div class="docTabs" aria-label="Type de document">'+tabs.map(([slug,name,n])=>'<button '+(tab===slug?'aria-current="page"':'')+' onclick="docs(\''+slug+'\')">'+name+' <span>'+n+'</span></button>').join('')+'</div>'+
 filters5(tab)
}
function startBill(){quote(true,-1,true)}
// SIRET et adresse sont obligatoires : on les demande sur place, sans perdre la facture.
function askCompany(next){
 const d=state.details
 formBox('Il manque vos informations','<p>Votre facture est gardée en brouillon. Elle doit porter votre adresse et votre SIRET. Vous ne les saisissez qu’une fois.</p>'+input('Adresse professionnelle','address',d.address||'','text','required maxlength="200"')+input('SIRET (14 chiffres)','siret',d.siret||'','text','required inputmode="numeric" maxlength="20"')+(Object.hasOwn(d,'regime')?'':'<label>Facturez-vous la TVA ?<select name="regime" required><option value="">Choisir</option><option value="tva">Oui, je la facture</option><option value="franchise">Non (franchise, art. 293 B)</option></select></label>'),'Enregistrer et continuer',async v=>{
  const siret=v.siret.replace(/\s/g,'')
  if(!/^\d{14}$/.test(siret)||!v.address.trim())return alert('Vérifiez l’adresse et le SIRET : il faut 14 chiffres.')
  if(!confirmOdd({siret}))return
  try{await storeSettings({...state.details,address:v.address.trim(),siret,...(v.regime?{regime:v.regime==='franchise'?'franchise':''}:{}),...(v.regime==='franchise'?{tax:'0'}:{})},()=>{dialog.close();next()})}
  catch{alert('Enregistrement impossible. Vérifiez la connexion.')}
 })
}
// L'émission se fait sur le serveur : numéro définitif et contenu figé.
async function issueDoc(i,k){
 const q=jobs[i].docs[k],credit=q.kind==='avoir'
 if(!q?.draft||busy)return
 if(queue.length||offline)return alert('Votre document est gardé en brouillon. Reconnectez-vous pour le valider.')
 if(!state.demo&&jobs[i].customerType==='pro'&&!jobs[i].buyerAbroad&&!/^[0-9]{9}$/.test(jobs[i].buyerSiren||'')&&q.kind!=='avoir')return askBuyer(i,()=>{manageDoc(i,k);issueDoc(i,k)})
 if(!state.demo&&(!/^\d{14}$/.test(state.details.siret||'')||!String(state.details.address||'').trim()))return askCompany(()=>{manageDoc(i,k);issueDoc(i,k)})
 if(state.details.regime==='franchise'&&!credit&&q.tax>0)return taxedInFranchise(i,k)
 if(!confirm('Valider '+(credit?'cet avoir':'cette facture')+' de '+money(q.total)+' TTC ? Le numéro sera définitif et le contenu ne pourra plus être modifié. Aucun envoi au client.'))return
 busy=true
 let message
 try{
  const r=await post('/issue',{uid:q.uid,total:q.total}),d=await r.json()
  if(r.ok){state.revision=d.revision;adopt(d.jobs);await remember().catch(()=>{})}
  else message=d.message||'Validation impossible. Rechargez la page.'
 }catch{message='Connexion interrompue. Le document sera vérifié à la reconnexion.'}
 finally{busy=false}
 if(message)alert(message);else openDoc(q.uid)
}
function openDoc(uid){const hit=entries().find(x=>x.q.uid===uid);if(hit){linkTo((hit.q.invoice?'factures/':'devis/')+hit.q.id,true);manageDoc(hit.i,hit.k)}else docs()}
const docName=q=>q.invoice?Core.KINDS[q.kind]||'Facture':'Devis'
function draftNumber(){
 let n=1
 while(entries().some(({q})=>q.id==='BR-'+n))n++
 return 'BR-'+n
}

const actions=['Note','Photo','Cote','Devis','Facture']
const quick=home=>`<div class="quick">${actions.map((a,i)=>`<div role="button" tabindex="0" onclick="${home?'pick':'action'}(${i})">${i===4?receiptIcon:icons[i+3]}${a}</div>`).join('')}</div>`
const short=j=>e(j.client.length>26?j.client.slice(0,25).trim()+'…':j.client)
const row=(text,sub,act)=>`<article tabindex="0" role="button" onclick="${act}"><div><b>${text}</b><small>${sub}</small></div>${icons[2]}</article>`
function home(){linkTo('accueil');
overview();showNews()}
function popup(t,s){dialog.innerHTML='<div class="row"><h1>'+t+'</h1>'+btn(icons[8],'closeBox()','plain')+'</div>'+s;dirtyBox=false;styleActions(dialog);dialog.showModal()}

function menu(){popup('Ajouter',quick(true)+btn('Nouveau chantier','newJob()','wide')+btn('Rendez-vous','visitForm(-1)','link')+btn('Clients','dialog.close();clients()','link')+btn('Outils terrain','chooseJob(\'sheet\')','link'))}
const list=a=>'<section>'+jobs.map((j,i)=>row(e(j.title+' · '+j.client),e(j.address),a(i))).join('')+'</section>'
function pick(n){
 if(!jobs.length)return jobForm(-1,-1,n)
 popup(actions[n]+' · Quel chantier ?',list(i=>'dialog.close();select('+i+');action('+n+')')+btn(icons[0]+'Nouveau chantier','jobForm(-1,-1,'+n+')','link'))
}
function action(n){[note,photo,measure,quote,startBill][n]()}
function select(i){idx=i;job=jobs[i]}
function newJob(){jobForm()}
function openJob(i){select(i);sheet()}
function back(label,fn){return btn(icons[7]+label,fn,'plain back')}
const area=Core.area
const sum=arr=>arr.reduce((a,b)=>a+b,0)
const total=ds=>Math.round(sum(ds.map(area))*10000)/10000


function note(index=-1){
 const current=index<0?'':job.notes[index]
 popup(index<0?'Note · '+short(job):'Modifier la note',
 '<form id="editNote"><textarea required maxlength="2000" rows="5" aria-label="Note" placeholder="À retenir sur ce chantier…" autofocus>'+e(current)+'</textarea><button class="wide">'+icons[10]+'Enregistrer</button></form>')
 $('#editNote').onsubmit=event=>{
  event.preventDefault()
  const field=$('#editNote textarea'),text=field.value.trim()
  if(!text){field.focus();return}
  save(()=>{if(index<0)job.notes.unshift(text);else job.notes[index]=text},sheet)
 }
}
function editButtons(group,k){
 const memo=group==='memos'
 return '<div class="itemActions">'+btn(memo?'Réenregistrer':'Modifier',(memo?'recordNote':'note')+'('+k+')','plain')+
 btn(icons[11]+'Supprimer',"removeAttachment('"+group+"',"+k+")",'plain remove')+'</div>'
}
function removeAttachment(group,k){
 const label={notes:'cette note',photos:'cette photo',memos:'ce mémo vocal'}[group]
 if(!label||!confirm('Supprimer '+label+' ?'))return
 const jobIndex=idx,entry=job[group][k]
 if(group!=='notes')undoable.add(entry)
 save(()=>job[group].splice(k,1),()=>{
  sheet()
  offerUndo(jobIndex,k,entry,group)
 })
}
function offerUndo(jobIndex,k,text,group='notes'){
 let wrap=$('#undos')
 if(!wrap){wrap=document.createElement('div');wrap.id='undos';document.body.append(wrap)}
 const toast=document.createElement('div')
 toast.setAttribute('role','status')
 toast.innerHTML=({notes:'Note supprimée',photos:'Photo supprimée',memos:'Mémo supprimé'})[group]+' <button type="button">Annuler</button>'
 wrap.append(toast)
 const expire=setTimeout(()=>{toast.remove();undoable.delete(text)},8000)
 toast.querySelector('button').onclick=()=>{
  if(busy)return
  clearTimeout(expire)
  save(()=>(jobs[jobIndex][group]??=[]).splice(k,0,text),()=>{
   toast.remove()
   if(location.hash==='#/chantiers/'+(jobIndex+1))openJob(jobIndex)
  })
 }
}
function preview(i){
 popup('Photo','<img class="photoBig" alt="Photo du chantier" onclick="this.classList.toggle(&quot;full&quot;)" '+fileSrc(job.photos[i])+'>'+btn('Annoter une copie','sketch('+i+')','wide')+
 btn('Remplacer la photo','photo('+i+')','link')+btn(icons[11]+'Supprimer la photo',"removeAttachment('photos',"+i+")",'link remove'))
}
const billsOf=(j,q)=>j.docs.filter(d=>d.invoice&&d.quote===q.uid)
function isDraft(q){return q.invoice?Boolean(q.draft):editable(q)&&(!q.status||q.status==='Brouillon')}
function deleteDraft(i,k){
 const q=jobs[i].docs[k]
 if(!isDraft(q)||!confirm('Supprimer le brouillon '+q.id+' ?'))return
 save(()=>jobs[i].docs.splice(k,1),()=>{history.replaceState(null,'','#/documents');docs()})
}
function dropDim(i,toQuote){
 if(i<job.dims.length&&!confirm('Retirer cette cote ? Enregistrez ensuite les cotes pour confirmer la modification.'))return
 dims.splice(i,1)
 drawDims(toQuote)
}

function photo(index=-1){
 if(reserved('photos'))return
 const owner=idx,many=index<0
 popup((many?'Photos · ':'Photo · ')+short(job),'<p>'+(many?'Prenez une photo ou choisissez-en une ou plusieurs.':'Prenez une photo ou choisissez une image.')+'</p><input type="file" accept="image/*" aria-label="Photos" '+(many?'multiple':'')+'><p id="photoStep" role="status"></p>')
 $('dialog input').onchange=async ev=>{
  const files=[...ev.target.files].slice(0,20),ready=[];let bad=0;if(!files.length)return
  for(const [n,file] of files.entries()){
   if(!ev.target.isConnected)return
   $('#photoStep').textContent='Préparation '+(n+1)+' sur '+files.length+'…'
   try{const im=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,1440/Math.max(im.width,im.height));c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close();ready.push(c.toDataURL('image/jpeg',.82))}catch{bad++}
  }
  if(!dialog.open||!ev.target.isConnected||owner!==idx)return
  $('#photoStep').textContent=''
  if(bad)alert(bad>1?bad+' images sont illisibles. Essayez en JPEG ou PNG.':'Une image est illisible. Essayez un JPEG ou un PNG.')
  if(!ready.length||!many&&!confirm('Remplacer la photo actuelle ?'))return
  save(()=>{if(many)job.photos.unshift(...ready.reverse());else job.photos[index]=ready[0]},sheet)
 }
}

document.querySelectorAll('nav div,.brand').forEach((el,i)=>{el.setAttribute('role','button');el.tabIndex=0;el.onclick=[home,home,allJobs,()=>calendar(),docs][i]})
document.addEventListener('keydown',ev=>{if(ev.target.matches('[role=button]')&&['Enter',' '].includes(ev.key)){ev.preventDefault();ev.target.click()}})
const blank=()=>({name:'',l:0,w:0})
function measure(toQuote=false){linkTo('chantiers/'+(idx+1)+'/cotes'+(toQuote?'/devis':''));
dims=structuredClone(job.dims);if(!dims.length)dims.push(blank());drawDims(toQuote)}
function field(label,val,code,decimal=false){return `<label>${label}<input required maxlength="${decimal?8:80}" value="${e(val)}" oninput="${code}" ${decimal?'inputmode="decimal" pattern="[0-9]{1,3}([,.][0-9]{1,2})?" title="En mètres, 2 chiffres après la virgule au maximum" placeholder="0,00"':'pattern=".*\\S.*" placeholder="Ex. Sol, mur nord"'}></label>`}
function drawDims(toQuote){
 render(back('Fiche chantier','sheet()')+title('Prise de cotes',e(job.title+' · '+job.client))+`<form id="measures"><div class="grid"><div>${dims.map((d,i)=>`<section class="edit"><div class="row"><b>Surface ${i+1}</b>${btn(icons[11],'event.preventDefault();dropDim('+i+','+toQuote+')','plain')}</div>${field('Zone',d.name,'dims['+i+'].name=this.value')}<div class="pair">${['l','w'].map((k,n)=>field(n?'Largeur / hauteur (m)':'Longueur (m)',d[k]?num(d[k]):'','dims['+i+'].'+k+'=decimal(this);calc()',true)).join('')}</div><output></output></section>`).join('')}${btn(icons[0]+'Ajouter une surface','event.preventDefault();dims.push(blank());drawDims('+toQuote+');document.querySelectorAll(&quot;input&quot;)[dims.length*3-3].focus()','link')}</div>
 <div><section class="summary">Surface totale<strong id="total"></strong><small>Mesures en mètres, au centimètre près.</small></section><button class="wide">${toQuote?'Enregistrer et créer le devis':'Enregistrer les cotes'}</button></div></div></form>`)
 calc();$('#measures').onsubmit=ev=>{ev.preventDefault();if(dims.some(d=>!d.l||!d.w||!d.name.trim())||!dims.length&&toQuote)return alert('Renseignez une zone et deux dimensions positives.');save(()=>job.dims=dims,toQuote?quote:sheet)}
}
function decimal(input){let x=Number(input.value.replace(',','.'));return x>=0&&input.validity.valid?x:0}
function calc(){document.querySelectorAll('output').forEach((o,i)=>o.textContent=num(area(dims[i]))+' m²');$('#total').textContent=num(total(dims))+' m²'}
const cents=Core.cents

async function composeDocument(i,k){
 const j=jobs[i],q=j.docs[k]
 if(busy||offline||queue.length)return alert('Attendez la synchronisation pour préparer le PDF.')
 if(q.invoice&&q.draft)return alert('Validez la facture avant de la transmettre.')
 const subject=docName(q)+' '+q.id+' · '+state.name
 const text='Bonjour,\n\nVous trouverez en pièce jointe le document '+q.id+' concernant votre chantier « '+(q.title||j.title)+' ».\n\nBien cordialement,\n'+state.name
 const name=fileTitle(q)
 popup('Préparer l’envoi','<form id="sendDoc">'+input('Destinataire','to',j.email||'','email','required maxlength="180"')+input('Objet','subject',subject,'text','required maxlength="160"')+'<label>Message<textarea rows="6" name="body" required maxlength="2000">'+e(text)+'</textarea></label><p role="status">Préparation de la pièce jointe…</p><button disabled class="wide">Préparation…</button><small id="sendHint">Aucun envoi automatique.</small></form>')
 const form=$('#sendDoc'),status=form.querySelector('p'),go=form.querySelector('button')
 const stamp=state.revision
 try{
  const res=await post('/pdf',{uid:q.uid,revision:stamp})
  if(res.status===402)return freeLimit('docs')
  if(!res.ok||!res.headers.get('content-type')?.includes('application/pdf'))throw Error()
  const file=new File([await res.blob()],name+'.pdf',{type:'application/pdf'})
  if(!form.isConnected)return
  const canShare=!!navigator.canShare?.({files:[file]})
  status.textContent=file.name+' · '+Math.ceil(file.size/1024)+' Ko'
  go.textContent=canShare?'Partager avec le PDF':'Télécharger le brouillon e-mail'
  $('#sendHint').textContent=canShare?'Choisissez votre messagerie puis vérifiez le destinataire et la pièce jointe avant l’envoi.':'Ouvrez le fichier .eml dans une messagerie compatible avec les brouillons, comme Thunderbird. Vérifiez le message et le PDF avant d’envoyer.'
  go.disabled=false
  const b64=bytes=>{
   let raw=''
   for(let p=0;p<bytes.length;p+=16384)raw+=String.fromCharCode(...bytes.subarray(p,p+16384))
   return btoa(raw)
  }
  const lines=bytes=>b64(bytes).match(/.{1,76}/g).join('\r\n')
  const enc=s=>new TextEncoder().encode(s)
  const draft=async({to,subject,body})=>{
   const split='ct-'+crypto.randomUUID()
   const title=Array.from(subject).reduce((a,c,n)=>{if(n%14===0)a.push('');a[a.length-1]+=c;return a},[]).map(t=>'=?UTF-8?B?'+b64(enc(t))+'?=').join('\r\n ')
   const msg=['X-Unsent: 1','To: '+to,'Subject: '+title,'MIME-Version: 1.0','Content-Type: multipart/mixed; boundary="'+split+'"','','--'+split,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',lines(enc(body)),'--'+split,'Content-Type: application/pdf; name="'+file.name+'"','Content-Disposition: attachment; filename="'+file.name+'"','Content-Transfer-Encoding: base64','',lines(new Uint8Array(await file.arrayBuffer())),'--'+split+'--',''].join('\r\n')
   const a=document.createElement('a');a.download=name+'.eml';a.href=URL.createObjectURL(new Blob([msg],{type:'message/rfc822'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
   status.textContent='Brouillon téléchargé avec son PDF. Aucun message envoyé.';offerSent(i,k)
  }
  form.onsubmit=async ev=>{
   ev.preventDefault()
   const data=Object.fromEntries(new FormData(form))
   if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data.to)||!data.subject.trim()||!data.body.trim()){status.textContent='Vérifiez le destinataire, l’objet et le message.';return}
   if(canShare&&ev.submitter===go){
    try{await navigator.share({title:data.subject,text:data.body,files:[file]});status.textContent='Le partage ne préremplit pas toujours le destinataire. Vérifiez votre messagerie.';offerSent(i,k)}
    catch(err){if(err.name!=='AbortError')status.textContent='Partage indisponible. Téléchargez le brouillon ci-dessous.'}
   }else await draft(data)
  }
  if(canShare){$('#sendHint').textContent='Le partage ne transmet pas l’adresse au logiciel de messagerie. Sélectionnez le destinataire avant d’envoyer.';form.insertAdjacentHTML('beforeend','<button class="link">Télécharger le brouillon avec destinataire (.eml)</button>')}
 }catch{if(form.isConnected)status.textContent='PDF indisponible. Actualisez le document et réessayez.'}
}


async function downloadPDF(index,doc){
 if(queue.length||offline)return alert('Le PDF est préparé par le serveur. Il sera disponible dès la reconnexion.')
 if(busy)return;busy=true
 const msg=document.createElement('p');msg.textContent='Préparation du PDF…';msg.className='toast';(dialog.open?dialog:document.body).append(msg)
 try{let r=await post('/pdf',{uid:jobs[index].docs[doc].uid});if(r.status===402)return freeLimit('docs');if(!r.ok)throw Error();let a=document.createElement('a');a.href=URL.createObjectURL(await r.blob());a.download=fileTitle(jobs[index].docs[doc])+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);dialog.close()}catch{alert('PDF indisponible. Vérifiez la connexion et la synchronisation du dossier.')}finally{busy=false;msg.remove()}
}

const trades={"Carreleur":[["Pose seule",30,"m²","Pose de carrelage"],["Pose avec fourniture",40,"m²","Pose de carrelage"],["Plinthes",9,"ml","Plinthes, seuils et finitions"],["Pose carrelage sol, petit et moyen format",38,"m²","Pose de carrelage"],["Pose carrelage sol, grand format 60 x 60 et plus",48,"m²","Pose de carrelage"],["Pose carrelage sol, très grand format 120 cm",65,"m²","Pose de carrelage"],["Pose carrelage en diagonale ou à motifs",55,"m²","Pose de carrelage"],["Pose faïence murale",42,"m²","Murs, faïence et salle de bain"],["Pose faïence, petit format ou métro",55,"m²","Murs, faïence et salle de bain"],["Pose mosaïque",75,"m²","Murs, faïence et salle de bain"],["Pose carreaux de ciment",70,"m²","Pose de carrelage"],["Pose pierre naturelle",75,"m²","Pose de carrelage"],["Pose carrelage extérieur collé",50,"m²","Pose de carrelage"],["Pose dalles sur plots, terrasse",45,"m²","Pose de carrelage"],["Crédence de cuisine, pose",55,"m²","Murs, faïence et salle de bain"],["Receveur de douche à carreler, fourni et posé",450,"unité","Murs, faïence et salle de bain"],["Étanchéité sous carrelage, pièce humide",22,"m²","Dépose et préparation"],["Ragréage du sol",15,"m²","Dépose et préparation"],["Primaire d’accrochage",4,"m²","Dépose et préparation"],["Chape traditionnelle",32,"m²","Dépose et préparation"],["Chape allégée",38,"m²","Dépose et préparation"],["Natte de désolidarisation, fournie et posée",24,"m²","Dépose et préparation"],["Dépose ancien carrelage et évacuation",25,"m²","Dépose et préparation"],["Dépose faïence murale",20,"m²","Dépose et préparation"],["Marche carrelée avec contremarche",48,"ml","Plinthes, seuils et finitions"],["Nez de marche, fourni et posé",22,"ml","Plinthes, seuils et finitions"],["Profilé de finition, fourni et posé",12,"ml","Plinthes, seuils et finitions"],["Seuil ou barre de seuil",25,"unité","Plinthes, seuils et finitions"],["Découpe ou perçage spécial",12,"unité","Plinthes, seuils et finitions"],["Niche de douche carrelée",140,"unité","Plinthes, seuils et finitions"],["Réfection des joints",18,"m²","Plinthes, seuils et finitions"],["Joint silicone sanitaire",8,"ml","Plinthes, seuils et finitions"],["Colle et joint, fourniture",9,"m²","Plinthes, seuils et finitions"]],"Peintre":[["Peinture en deux couches",24,"m²","Murs, plafonds et sols"],["Préparation des murs",12,"m²","Préparation des supports"],["Retouches",38,"h","Murs, plafonds et sols"],["Peinture murs, acrylique mate ou satinée, deux couches",22,"m²","Murs, plafonds et sols"],["Peinture plafond, deux couches",25,"m²","Murs, plafonds et sols"],["Peinture pièce humide, deux couches",27,"m²","Murs, plafonds et sols"],["Peinture velours haut de gamme, deux couches",32,"m²","Murs, plafonds et sols"],["Sous-couche ou impression",8,"m²","Préparation des supports"],["Lessivage et dégraissage",5,"m²","Préparation des supports"],["Rebouchage et ponçage léger",7,"m²","Préparation des supports"],["Enduit de lissage complet",16,"m²","Préparation des supports"],["Ratissage deux passes",20,"m²","Préparation des supports"],["Traitement des fissures avec bande",12,"ml","Préparation des supports"],["Traitement anti-humidité ou taches",18,"m²","Préparation des supports"],["Dépose papier peint",7,"m²","Préparation des supports"],["Pose papier peint standard",18,"m²","Papier peint et revêtements"],["Pose papier peint intissé ou panoramique",28,"m²","Papier peint et revêtements"],["Pose toile de verre à peindre",14,"m²","Papier peint et revêtements"],["Toile de verre avec peinture deux couches",30,"m²","Papier peint et revêtements"],["Peinture porte, deux faces et huisserie",95,"unité","Portes, fenêtres et boiseries"],["Peinture fenêtre, deux faces",85,"unité","Portes, fenêtres et boiseries"],["Peinture volet battant, deux faces",75,"unité","Portes, fenêtres et boiseries"],["Peinture radiateur",60,"unité","Portes, fenêtres et boiseries"],["Peinture plinthes",7,"ml","Portes, fenêtres et boiseries"],["Peinture boiseries et lambris",30,"m²","Portes, fenêtres et boiseries"],["Peinture escalier, par marche",28,"unité","Portes, fenêtres et boiseries"],["Peinture garde-corps ou grille métallique",38,"m²","Portes, fenêtres et boiseries"],["Lasure ou vernis bois, deux couches",26,"m²","Portes, fenêtres et boiseries"],["Peinture façade, deux couches",30,"m²","Murs, plafonds et sols"],["Peinture de sol garage, époxy",34,"m²","Murs, plafonds et sols"],["Enduit décoratif ou effet béton",70,"m²","Papier peint et revêtements"],["Protection des sols et meubles",4,"m²","Préparation des supports"]],"Plaquiste":[["Cloison",42,"m²","Cloisons et doublages"],["Faux plafond",48,"m²","Plafonds"],["Bandes",5,"ml","Bandes et finitions"],["Cloison placo 72 mm avec isolant",55,"m²","Cloisons et doublages"],["Cloison placo 98 mm avec isolant",68,"m²","Cloisons et doublages"],["Cloison hydrofuge, pièce humide",62,"m²","Cloisons et doublages"],["Cloison acoustique renforcée",75,"m²","Cloisons et doublages"],["Cloison coupe-feu 1 heure",78,"m²","Cloisons et doublages"],["Doublage collé avec isolant",42,"m²","Cloisons et doublages"],["Doublage sur ossature avec isolant 100 mm",58,"m²","Cloisons et doublages"],["Habillage de mur sans isolant",36,"m²","Cloisons et doublages"],["Faux plafond suspendu BA13",52,"m²","Plafonds"],["Faux plafond hydrofuge",60,"m²","Plafonds"],["Faux plafond acoustique",72,"m²","Plafonds"],["Faux plafond démontable, dalles 60 x 60",48,"m²","Plafonds"],["Rampant sous toiture avec isolant 200 mm",72,"m²","Isolation"],["Isolation combles perdus, laine soufflée",26,"m²","Isolation"],["Isolation combles, laine déroulée 300 mm",30,"m²","Isolation"],["Pare-vapeur, fourni et posé",7,"m²","Isolation"],["Caisson ou coffrage de gaine",65,"ml","Bandes et finitions"],["Niche ou étagère en placo",130,"unité","Bandes et finitions"],["Trappe de visite",85,"unité","Portes et trappes"],["Pose bloc-porte",190,"unité","Portes et trappes"],["Bloc-porte standard, fourni et posé",340,"unité","Portes et trappes"],["Porte à galandage, châssis fourni et posé",620,"unité","Portes et trappes"],["Bande armée et angle renforcé",9,"ml","Bandes et finitions"],["Découpe pour spot",9,"unité","Bandes et finitions"],["Enduit de finition complet",14,"m²","Bandes et finitions"],["Corniche, fournie et posée",18,"ml","Plafonds"],["Réparation de placo",85,"unité","Démolition et réparations"],["Démolition de cloison et évacuation",28,"m²","Démolition et réparations"]],"Parqueteur":[["Pose flottante",22,"m²","Pose de parquet et sols"],["Pose collée",35,"m²","Pose de parquet et sols"],["Plinthes",8,"ml","Plinthes, seuils et réparations"],["Pose stratifié clipsé",20,"m²","Pose de parquet et sols"],["Pose parquet contrecollé flottant",26,"m²","Pose de parquet et sols"],["Pose parquet massif collé",42,"m²","Pose de parquet et sols"],["Pose parquet massif cloué sur lambourdes",52,"m²","Pose de parquet et sols"],["Pose en bâtons rompus",60,"m²","Pose de parquet et sols"],["Pose point de Hongrie",72,"m²","Pose de parquet et sols"],["Pose sol vinyle clipsé",22,"m²","Pose de parquet et sols"],["Pose sol PVC en lés",20,"m²","Pose de parquet et sols"],["Pose moquette",15,"m²","Pose de parquet et sols"],["Sous-couche acoustique, fournie et posée",7,"m²","Dépose et préparation"],["Film pare-humidité",3,"m²","Dépose et préparation"],["Lambourdes, fournies et posées",24,"m²","Dépose et préparation"],["Panneau OSB ou aggloméré, fourni et posé",28,"m²","Dépose et préparation"],["Ragréage du sol",15,"m²","Dépose et préparation"],["Ponçage parquet ancien, trois passes",24,"m²","Ponçage et finitions"],["Vitrification trois couches",18,"m²","Ponçage et finitions"],["Ponçage et vitrification",40,"m²","Ponçage et finitions"],["Huilage ou cirage",16,"m²","Ponçage et finitions"],["Mise en teinte",12,"m²","Ponçage et finitions"],["Réparation de lames",48,"h","Plinthes, seuils et réparations"],["Remplacement de lame",35,"unité","Plinthes, seuils et réparations"],["Plinthe bois, fournie et posée",14,"ml","Plinthes, seuils et réparations"],["Quart de rond",6,"ml","Plinthes, seuils et réparations"],["Barre de seuil, fournie et posée",32,"unité","Plinthes, seuils et réparations"],["Recoupe bas de porte",28,"unité","Plinthes, seuils et réparations"],["Terrasse bois sur lambourdes, pose",58,"m²","Pose de parquet et sols"],["Dépose ancien parquet ou sol souple",12,"m²","Dépose et préparation"],["Habillage de marche",85,"unité","Plinthes, seuils et réparations"]],"Maçon":[["Mur en parpaing 20 cm",68,"m²","Murs et maçonnerie"],["Mur en brique creuse",78,"m²","Murs et maçonnerie"],["Mur en béton cellulaire",80,"m²","Murs et maçonnerie"],["Mur en pierre",230,"m²","Murs et maçonnerie"],["Cloison en brique ou carreau de plâtre",52,"m²","Murs et maçonnerie"],["Dalle béton armé 12 cm",78,"m²","Dalles, béton et planchers"],["Dalle béton extérieure finition balayée",72,"m²","Dalles, béton et planchers"],["Chape traditionnelle",32,"m²","Dalles, béton et planchers"],["Hérisson et film sous dalle",24,"m²","Dalles, béton et planchers"],["Béton coulé, fourni et mis en œuvre",210,"m³","Dalles, béton et planchers"],["Béton armé pour fondations",260,"m³","Dalles, béton et planchers"],["Fouille en rigole à la mini-pelle",60,"m³","Terrassement et réseaux"],["Terrassement et décapage",9,"m²","Terrassement et réseaux"],["Évacuation des terres",48,"m³","Terrassement et réseaux"],["Chaînage et raidisseur",38,"ml","Murs et maçonnerie"],["Linteau béton, fourni et posé",85,"ml","Murs et maçonnerie"],["Appui de fenêtre",95,"ml","Murs et maçonnerie"],["Seuil de porte",120,"unité","Murs et maçonnerie"],["Ouverture dans mur non porteur",450,"forfait","Ouvertures et démolition"],["Ouverture dans mur porteur avec poutre",2800,"forfait","Ouvertures et démolition"],["Poutre métallique, fournie et posée",260,"ml","Ouvertures et démolition"],["Plancher poutrelles et hourdis",98,"m²","Dalles, béton et planchers"],["Escalier béton",1900,"forfait","Dalles, béton et planchers"],["Enduit ciment sur mur",30,"m²","Enduits et réparations"],["Rejointoiement de pierres",62,"m²","Enduits et réparations"],["Réparation de fissure",42,"ml","Enduits et réparations"],["Regard béton, fourni et posé",180,"unité","Terrassement et réseaux"],["Canalisation PVC enterrée",48,"ml","Terrassement et réseaux"],["Bordure béton",32,"ml","Terrassement et réseaux"],["Démolition de mur et évacuation",55,"m²","Ouvertures et démolition"],["Muret de clôture",165,"ml","Murs et maçonnerie"],["Location de benne et évacuation",390,"forfait","Ouvertures et démolition"]],"Électricien":[["Câblage complet d’une pièce, au m²",75,"m²","Câblage"],["Rénovation électrique complète",95,"m²","Câblage"],["Prise de courant en saillie, fournie et posée",70,"unité","Prises et interrupteurs"],["Prise de courant encastrée, fournie et posée",95,"unité","Prises et interrupteurs"],["Prise dédiée 20 A",120,"unité","Prises et interrupteurs"],["Prise 32 A plaque de cuisson",160,"unité","Prises et interrupteurs"],["Prise RJ45",110,"unité","Prises et interrupteurs"],["Prise TV",95,"unité","Prises et interrupteurs"],["Interrupteur simple",75,"unité","Prises et interrupteurs"],["Va-et-vient, deux points",150,"unité","Prises et interrupteurs"],["Remplacement prise ou interrupteur",40,"unité","Prises et interrupteurs"],["Point lumineux au plafond",95,"unité","Éclairage"],["Spot LED encastré, fourni et posé",65,"unité","Éclairage"],["Pose de luminaire fourni par le client",45,"unité","Éclairage"],["Applique extérieure",120,"unité","Éclairage"],["Détecteur de mouvement",110,"unité","Éclairage"],["Tableau électrique une rangée",550,"unité","Tableau et sécurité"],["Tableau électrique deux rangées",850,"unité","Tableau et sécurité"],["Tableau électrique trois rangées",1250,"unité","Tableau et sécurité"],["Disjoncteur, fourni et posé",50,"unité","Tableau et sécurité"],["Interrupteur différentiel, fourni et posé",130,"unité","Tableau et sécurité"],["Mise à la terre",380,"forfait","Tableau et sécurité"],["Mise en sécurité de l’installation",1400,"forfait","Tableau et sécurité"],["Tirage de câble sous gaine",14,"ml","Câblage"],["Goulotte, fournie et posée",16,"ml","Câblage"],["Saignée et rebouchage",22,"ml","Câblage"],["VMC simple flux, fournie et posée",550,"unité","Chauffage, ventilation et équipements"],["Radiateur électrique, pose et raccordement",110,"unité","Chauffage, ventilation et équipements"],["Sèche-serviettes électrique, pose",130,"unité","Chauffage, ventilation et équipements"],["Volet roulant, raccordement",140,"unité","Chauffage, ventilation et équipements"],["Interphone ou visiophone, pose",240,"unité","Chauffage, ventilation et équipements"],["Borne de recharge 7 kW, pose",950,"forfait","Chauffage, ventilation et équipements"],["Détecteur de fumée, fourni et posé",45,"unité","Tableau et sécurité"],["Recherche de panne",55,"h","Dépannage"],["Dépannage avec déplacement",110,"forfait","Dépannage"]],"Plombier chauffagiste":[["Plancher chauffant hydraulique",75,"m²","Chauffage"],["Plomberie complète d’une salle de bain",2600,"forfait","Salle de bain et cuisine"],["Plomberie complète d’une cuisine",950,"forfait","Salle de bain et cuisine"],["Point d’eau, alimentation et évacuation",230,"unité","Tuyauterie"],["WC à poser, fourni et posé",420,"unité","Toilettes"],["WC suspendu avec bâti-support, fourni et posé",850,"unité","Toilettes"],["Remplacement mécanisme de chasse",95,"unité","Toilettes"],["Lavabo ou vasque, pose",180,"unité","Salle de bain et cuisine"],["Meuble vasque, pose",260,"unité","Salle de bain et cuisine"],["Évier, pose et raccordement",210,"unité","Salle de bain et cuisine"],["Baignoire, pose",420,"unité","Salle de bain et cuisine"],["Receveur de douche, pose",380,"unité","Salle de bain et cuisine"],["Paroi de douche, pose",220,"unité","Salle de bain et cuisine"],["Cabine de douche, pose",480,"unité","Salle de bain et cuisine"],["Mitigeur, remplacement hors fourniture",85,"unité","Robinetterie et raccordements"],["Mitigeur thermostatique, fourni et posé",260,"unité","Robinetterie et raccordements"],["Robinet d’arrêt, fourni et posé",75,"unité","Robinetterie et raccordements"],["Raccordement lave-linge ou lave-vaisselle",95,"unité","Robinetterie et raccordements"],["Chauffe-eau électrique 200 L, fourni et posé",850,"unité","Eau chaude"],["Chauffe-eau thermodynamique, fourni et posé",2900,"unité","Eau chaude"],["Groupe de sécurité, remplacement",120,"unité","Eau chaude"],["Chaudière gaz à condensation, fournie et posée",4200,"unité","Chauffage"],["Entretien de chaudière",120,"forfait","Chauffage"],["Radiateur à eau, pose et raccordement",260,"unité","Chauffage"],["Robinet thermostatique, fourni et posé",75,"unité","Chauffage"],["Désembouage du circuit",550,"forfait","Chauffage"],["Tube cuivre, fourni et posé",32,"ml","Tuyauterie"],["Tube multicouche ou PER, fourni et posé",20,"ml","Tuyauterie"],["Évacuation PVC, fournie et posée",28,"ml","Tuyauterie"],["Débouchage manuel",110,"forfait","Dépannage et fuites"],["Débouchage haute pression",260,"forfait","Dépannage et fuites"],["Recherche de fuite",190,"forfait","Dépannage et fuites"],["Réparation de fuite",130,"forfait","Dépannage et fuites"],["Réducteur de pression, fourni et posé",150,"unité","Robinetterie et raccordements"],["Dépose ancien sanitaire et évacuation",85,"unité","Salle de bain et cuisine"]],"Couvreur":[["Couverture tuiles mécaniques, fournie et posée",75,"m²","Couverture"],["Couverture tuiles plates, fournie et posée",115,"m²","Couverture"],["Couverture ardoise naturelle, fournie et posée",135,"m²","Couverture"],["Couverture bac acier, fournie et posée",58,"m²","Couverture"],["Couverture zinc à joint debout",140,"m²","Couverture"],["Dépose ancienne couverture et évacuation",18,"m²","Couverture"],["Écran de sous-toiture, fourni et posé",14,"m²","Couverture"],["Liteaux et contre-liteaux",13,"m²","Couverture"],["Remplacement de tuile ou ardoise",18,"unité","Entretien et réparations"],["Remaniement de toiture",38,"m²","Entretien et réparations"],["Démoussage et nettoyage",12,"m²","Entretien et réparations"],["Traitement hydrofuge",10,"m²","Entretien et réparations"],["Gouttière PVC, fournie et posée",32,"ml","Gouttières et zinguerie"],["Gouttière zinc, fournie et posée",52,"ml","Gouttières et zinguerie"],["Gouttière aluminium, fournie et posée",48,"ml","Gouttières et zinguerie"],["Descente d’eau pluviale zinc",45,"ml","Gouttières et zinguerie"],["Nettoyage de gouttière",8,"ml","Gouttières et zinguerie"],["Faîtage, réfection",58,"ml","Entretien et réparations"],["Rive, réfection",48,"ml","Gouttières et zinguerie"],["Noue zinc",75,"ml","Gouttières et zinguerie"],["Solin, réfection",62,"ml","Gouttières et zinguerie"],["Habillage planche de rive",42,"ml","Gouttières et zinguerie"],["Abergement de cheminée",420,"unité","Gouttières et zinguerie"],["Souche de cheminée, réfection",850,"unité","Entretien et réparations"],["Fenêtre de toit, pose avec raccord",480,"unité","Isolation, étanchéité et fenêtres de toit"],["Isolation par l’extérieur, type sarking",150,"m²","Isolation, étanchéité et fenêtres de toit"],["Étanchéité toit-terrasse bitume",68,"m²","Isolation, étanchéité et fenêtres de toit"],["Étanchéité toit-terrasse EPDM",78,"m²","Isolation, étanchéité et fenêtres de toit"],["Charpente traditionnelle, fournie et posée",120,"m²","Charpente"],["Remplacement de chevron",38,"ml","Entretien et réparations"],["Traitement de charpente",24,"m²","Charpente"],["Échafaudage, pose et dépose",14,"m²","Couverture"],["Bâchage d’urgence",380,"forfait","Entretien et réparations"]],"Menuisier":[["Terrasse bois ou composite, pose",60,"m²","Bois, escaliers et terrasses"],["Porte intérieure, pose bloc-porte",190,"unité","Portes"],["Porte intérieure, fournie et posée",360,"unité","Portes"],["Porte à galandage, fournie et posée",780,"unité","Portes"],["Porte d’entrée, pose",480,"unité","Portes"],["Porte de garage, pose",520,"unité","Portes"],["Porte de service, pose",320,"unité","Portes"],["Remplacement de serrure",140,"unité","Réglages et réparations"],["Fenêtre PVC, pose",230,"unité","Fenêtres et baies"],["Fenêtre bois ou aluminium, pose",280,"unité","Fenêtres et baies"],["Fenêtre PVC double vitrage, fournie et posée",620,"unité","Fenêtres et baies"],["Porte-fenêtre, pose",320,"unité","Fenêtres et baies"],["Baie coulissante, pose",550,"unité","Fenêtres et baies"],["Dépose ancienne menuiserie",60,"unité","Réglages et réparations"],["Volet roulant, pose",240,"unité","Volets"],["Volet battant, pose par paire",180,"unité","Volets"],["Motorisation de volet, pose",190,"unité","Volets"],["Pose cuisine équipée",190,"ml","Cuisines et rangements"],["Pose élément de cuisine",65,"unité","Cuisines et rangements"],["Pose plan de travail",85,"ml","Cuisines et rangements"],["Placard coulissant, pose",260,"unité","Cuisines et rangements"],["Dressing, pose",180,"ml","Cuisines et rangements"],["Meuble sur mesure",480,"ml","Cuisines et rangements"],["Étagère sur mesure",75,"ml","Cuisines et rangements"],["Escalier bois, pose",950,"unité","Bois, escaliers et terrasses"],["Garde-corps ou rampe, pose",130,"ml","Bois, escaliers et terrasses"],["Lambris, pose",32,"m²","Bois, escaliers et terrasses"],["Bardage bois, fourni et posé",95,"m²","Bois, escaliers et terrasses"],["Ossature bois",110,"m²","Bois, escaliers et terrasses"],["Plinthe bois, fournie et posée",14,"ml","Bois, escaliers et terrasses"],["Tablette ou habillage de fenêtre",45,"ml","Fenêtres et baies"],["Réglage de porte ou fenêtre",55,"unité","Réglages et réparations"],["Remplacement de vitrage",180,"m²","Réglages et réparations"]],"Façadier":[["Ravalement complet, enduit monocouche",48,"m²","Enduits et peinture"],["Peinture façade, deux couches",30,"m²","Enduits et peinture"],["Nettoyage haute ou basse pression",6,"m²","Nettoyage et préparation"],["Traitement anti-mousse",5,"m²","Nettoyage et préparation"],["Sous-enduit ou gobetis",16,"m²","Enduits et peinture"],["Enduit gratté ou taloché fin",42,"m²","Enduits et peinture"],["Enduit à la chaux, trois passes",72,"m²","Enduits et peinture"],["Enduit imperméabilisant",38,"m²","Enduits et peinture"],["Revêtement souple d’imperméabilité",40,"m²","Enduits et peinture"],["Piquage de l’ancien enduit",22,"m²","Nettoyage et préparation"],["Pose de treillis d’armature",10,"m²","Nettoyage et préparation"],["Traitement des fissures",22,"ml","Nettoyage et préparation"],["Rejointoiement de pierres",62,"m²","Enduits et peinture"],["Sablage ou hydrogommage",32,"m²","Nettoyage et préparation"],["Hydrofuge de façade",11,"m²","Enduits et peinture"],["Isolation extérieure polystyrène et enduit",140,"m²","Isolation et parements"],["Isolation extérieure laine de roche et enduit",165,"m²","Isolation et parements"],["Isolation extérieure fibre de bois et enduit",180,"m²","Isolation et parements"],["Bardage, fourni et posé",98,"m²","Isolation et parements"],["Parement pierre, fourni et posé",105,"m²","Isolation et parements"],["Modénature, bandeau ou encadrement",45,"ml","Détails et finitions"],["Appui de fenêtre, réfection",75,"ml","Détails et finitions"],["Reprise des tableaux de fenêtre",38,"ml","Détails et finitions"],["Baguette d’angle",9,"ml","Détails et finitions"],["Soubassement, enduit hydrofuge",46,"m²","Enduits et peinture"],["Peinture de débord de toit",32,"ml","Détails et finitions"],["Peinture de volet",75,"unité","Détails et finitions"],["Échafaudage, pose et dépose",14,"m²","Nettoyage et préparation"],["Protection des ouvertures",18,"unité","Nettoyage et préparation"]],"Paysagiste":[["Engazonnement",12,"m²","Pelouse"],["Dallage",45,"m²","Terrasses et allées"],["Taille",35,"h","Arbres, haies et plantations"],["Gazon en rouleau, fourni et posé",18,"m²","Pelouse"],["Gazon synthétique, fourni et posé",52,"m²","Pelouse"],["Préparation du sol et nivellement",7,"m²","Terrain, eau et évacuation"],["Décaissement et évacuation",22,"m²","Terrain, eau et évacuation"],["Tonte de pelouse",0.6,"m²","Pelouse"],["Débroussaillage",1.6,"m²","Terrain, eau et évacuation"],["Scarification",1.2,"m²","Pelouse"],["Taille de haie, deux faces et dessus",9,"ml","Arbres, haies et plantations"],["Plantation de haie, fournie",38,"ml","Arbres, haies et plantations"],["Plantation d’arbuste",28,"unité","Arbres, haies et plantations"],["Plantation d’arbre",140,"unité","Arbres, haies et plantations"],["Abattage d’arbre, moins de 10 m",420,"unité","Arbres, haies et plantations"],["Élagage d’arbre",260,"unité","Arbres, haies et plantations"],["Dessouchage",180,"unité","Arbres, haies et plantations"],["Massif, création et plantation",62,"m²","Arbres, haies et plantations"],["Paillage, fourni et posé",9,"m²","Arbres, haies et plantations"],["Toile de paillage",4,"m²","Arbres, haies et plantations"],["Terrasse bois sur lambourdes, pose",60,"m²","Terrasses et allées"],["Pavage, fourni et posé",85,"m²","Terrasses et allées"],["Allée gravier stabilisé",38,"m²","Terrasses et allées"],["Enrobé",42,"m²","Terrasses et allées"],["Bordure, fournie et posée",28,"ml","Terrasses et allées"],["Clôture grillage rigide, fournie et posée",68,"ml","Clôtures et murets"],["Clôture bois, fournie et posée",95,"ml","Clôtures et murets"],["Portail, pose",650,"unité","Clôtures et murets"],["Muret paysager",180,"ml","Clôtures et murets"],["Arrosage automatique",16,"m²","Terrain, eau et évacuation"],["Drainage",48,"ml","Terrain, eau et évacuation"],["Apport de terre végétale",58,"m³","Arbres, haies et plantations"],["Évacuation des déchets verts",45,"m³","Terrain, eau et évacuation"]],"Agent de nettoyage":[["Entretien",3,"m²","Entretien courant"],["Remise en état",6,"m²","Services et remises en état"],["Intervention",30,"h","Entretien courant"],["Nettoyage fin de chantier",6.5,"m²","Services et remises en état"],["Nettoyage de bureaux, par passage",1.2,"m²","Entretien courant"],["Nettoyage de parties communes",32,"h","Entretien courant"],["Nettoyage de logement avant état des lieux",5.5,"m²","Services et remises en état"],["Nettoyage de vitres, une face",3,"m²","Vitres"],["Nettoyage de vitres difficiles d’accès",5.5,"m²","Vitres"],["Nettoyage de vitrine",25,"forfait","Vitres"],["Décapage et mise en cire",9,"m²","Sols et textiles"],["Monobrosse et lustrage",4,"m²","Sols et textiles"],["Shampoing de moquette",5,"m²","Sols et textiles"],["Nettoyage de canapé",95,"unité","Sols et textiles"],["Nettoyage de matelas",65,"unité","Sols et textiles"],["Nettoyage haute pression extérieur",5,"m²","Extérieurs"],["Nettoyage de terrasse",4.5,"m²","Extérieurs"],["Nettoyage de parking",1.8,"m²","Extérieurs"],["Dégraissage de hotte",180,"unité","Services et remises en état"],["Désinfection de local",3.5,"m²","Services et remises en état"],["Débarras et évacuation",60,"m³","Services et remises en état"],["Enlèvement de graffiti",38,"m²","Extérieurs"],["Nettoyage après sinistre",18,"m²","Services et remises en état"],["Nettoyage de panneaux solaires",4.5,"m²","Extérieurs"],["Sortie et rentrée des conteneurs",8,"unité","Services et remises en état"],["Remplacement de consommables",15,"forfait","Services et remises en état"],["Repassage ou linge",28,"h","Sols et textiles"],["Grand ménage",34,"h","Entretien courant"],["Majoration dimanche ou nuit",45,"h","Entretien courant"]],"Multi-services":[["Petite rénovation, au m²",45,"m²","Petits travaux"],["Petits travaux",42,"h","Petits travaux"],["Demi-journée d’intervention",160,"forfait","Petits travaux"],["Journée d’intervention",310,"forfait","Petits travaux"],["Montage de meuble",45,"h","Pose et fixation"],["Fixation d’étagère ou tableau",35,"unité","Pose et fixation"],["Fixation de téléviseur au mur",85,"unité","Pose et fixation"],["Pose de tringle à rideaux",35,"unité","Pose et fixation"],["Pose de store",50,"unité","Pose et fixation"],["Pose de luminaire",45,"unité","Plomberie et électricité"],["Remplacement de robinet",85,"unité","Plomberie et électricité"],["Remplacement de joint ou siphon",65,"unité","Plomberie et électricité"],["Débouchage simple",90,"forfait","Plomberie et électricité"],["Remplacement de serrure",140,"unité","Portes, volets et vitres"],["Réglage de porte",45,"unité","Portes, volets et vitres"],["Réparation de volet",90,"unité","Portes, volets et vitres"],["Remplacement de vitre",120,"unité","Portes, volets et vitres"],["Rebouchage de trous",45,"forfait","Peinture, sols et murs"],["Retouche de peinture",38,"h","Peinture, sols et murs"],["Peinture en deux couches",24,"m²","Peinture, sols et murs"],["Pose de stratifié",20,"m²","Peinture, sols et murs"],["Pose de carrelage",40,"m²","Peinture, sols et murs"],["Pose de plinthes",8,"ml","Peinture, sols et murs"],["Réfection joint silicone",9,"ml","Peinture, sols et murs"],["Détecteur de fumée, fourni et posé",45,"unité","Plomberie et électricité"],["Petite maçonnerie",45,"h","Peinture, sols et murs"],["Tonte et entretien du jardin",35,"h","Extérieurs et nettoyage"],["Nettoyage de terrasse",4.5,"m²","Extérieurs et nettoyage"],["Nettoyage de gouttière",8,"ml","Extérieurs et nettoyage"],["Débarras et évacuation",60,"m³","Extérieurs et nettoyage"]],"Autre":[["Prestation au mètre carré",30,"m²","Prestations"],["Fourniture et pose",45,"m²","Prestations"],["Main-d’œuvre",40,"h","Prestations"],["Prestation au mètre linéaire",20,"ml","Prestations"],["Prestation au forfait",150,"forfait","Prestations"],["Demi-journée d’intervention",160,"forfait","Prestations"],["Journée d’intervention",310,"forfait","Prestations"],["Dépose de l’existant",15,"m²","Prestations"],["Préparation du support",12,"m²","Prestations"],["Finitions",38,"h","Prestations"]]}
const COMMON=[["Main-d’œuvre",42,"h","Main-d’œuvre, déplacement et frais"],["Déplacement",45,"forfait","Main-d’œuvre, déplacement et frais"],["Protection et installation du chantier",90,"forfait","Main-d’œuvre, déplacement et frais"],["Nettoyage de fin de chantier",120,"forfait","Main-d’œuvre, déplacement et frais"],["Évacuation des déchets en déchetterie",110,"forfait","Main-d’œuvre, déplacement et frais"],["Étude, métré et devis détaillé",80,"forfait","Main-d’œuvre, déplacement et frais"]]
// Bibliothèque : prix de départ du métier, corrigés et complétés par l'artisan.
// details.prices garde ses prix à lui, details.pricesOff les noms qu'il a retirés.
const UNITS=['m²','h','ml','m³','unité','forfait']
const priceKey=s=>String(s).trim().toLocaleLowerCase('fr').replace(/\s+/g,' ')
const plainText=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').toLowerCase()
const unitPrice=x=>Number(x.rate).toLocaleString('fr-FR',{style:'currency',currency:'EUR'})+' / '+x.unit
function tradeList(trade){
 const list=(trades[trade]||trades.Autre).map(([name,rate,unit,group])=>({name,rate,unit,group})),seen=new Set(list.map(x=>priceKey(x.name)))
 return [...list,...COMMON.map(([name,rate,unit,group])=>({name,rate,unit,group})).filter(x=>!seen.has(priceKey(x.name)))]
}
function library(){
 const mine=new Map((state.details.prices||[]).map(x=>[priceKey(x.name),x])),off=new Set((state.details.pricesOff||[]).map(priceKey))
 const base=tradeList(state.trade).filter(x=>mine.has(priceKey(x.name))||!off.has(priceKey(x.name))).map(x=>{const k=priceKey(x.name),m=mine.get(k);mine.delete(k);return m?{...m,group:x.group,own:true}:x})
 return [...base,...[...mine.values()].map(x=>({...x,group:'Mes prestations ajoutées',own:true}))]
}
function catalog(){const l=library().filter(x=>x.unit==='m²');return l.length?l:[{name:'Prestations',rate:0,unit:'m²'}]}
const findPrices=(list,q)=>{const words=plainText(q).split(/\s+/).filter(Boolean);return list.map((x,n)=>({...x,n})).filter(x=>words.every(w=>plainText(x.name).includes(w)))}
// Les prestations ajoutées par l'artisan en tête, puis par type de travaux, les frais à la fin.
function grouped(list){
 const m=new Map();for(const x of list)(m.get(x.group)||m.set(x.group,[]).get(x.group)).push(x)
 const rank=g=>g==='Mes prestations ajoutées'?0:g===COMMON[0][3]?2:1
 return [...m].sort((a,b)=>rank(a[0])-rank(b[0]))
}
const priceOptions=()=>'<option value="">Choisir une prestation</option>'+grouped(findPrices(library(),'')).map(([g,l])=>'<optgroup label="'+e(g)+'">'+l.map(x=>'<option value="'+x.n+'">'+e(x.name+' · '+unitPrice(x))+'</option>').join('')+'</optgroup>').join('')
const priceRow=(x,go)=>'<button type="button" class="priceRow" onclick="'+go+'"><span>'+e(x.name)+(x.own?'<small>Mon prix</small>':'')+'</span><b>'+e(unitPrice(x))+'</b></button>'
let priceView={scope:'',q:''}
function prices(){
 dialog.close();linkTo('prix')
 const others=Object.keys(trades).filter(t=>t!==state.trade&&t!=='Autre')
 if(priceView.scope&&priceView.scope!=='mine'&&!others.includes(priceView.scope))priceView.scope=''
 render(title('Bibliothèque de prix',library().length+' prix · '+e(state.trade)+' · HT',btn(icons[0]+'Ajouter un prix','priceForm()','pill'))+
 '<p class="hint">Prix de départ indicatifs, hors taxes. Touchez un prix pour l’adapter au vôtre.</p><div class="controls priceTools"><input type="search" id="priceQuery" aria-label="Rechercher un prix" placeholder="Rechercher un prix…" value="'+e(priceView.q)+'"><select id="priceScope" aria-label="Afficher"><option value="">Ma bibliothèque</option><option value="mine">Mes prix seulement</option><optgroup label="Reprendre d’un autre métier">'+others.map(t=>'<option>'+e(t)+'</option>').join('')+'</optgroup></select></div><section id="priceList"></section>',4)
 $('#priceScope').value=priceView.scope
 const draw=()=>{
  priceView={scope:$('#priceScope').value,q:$('#priceQuery').value}
  const other=priceView.scope&&priceView.scope!=='mine',rows=findPrices(other?tradeList(priceView.scope):library(),priceView.q).filter(x=>priceView.scope!=='mine'||x.own)
  $('#priceList').innerHTML=grouped(rows).map(([g,l])=>'<div class="priceGroup">'+e(g)+'</div>'+l.map(x=>priceRow(x,other?'priceForm('+x.n+',true)':'priceForm('+x.n+')')).join('')).join('')||'<article>'+(priceView.scope==='mine'&&!priceView.q?'Vous n’avez pas encore de prix à vous. Ajoutez-en un ou adaptez un prix de départ.':'Aucun prix trouvé.')+'</article>'
 }
 $('#priceQuery').oninput=$('#priceScope').onchange=draw;draw()
}
// n : prix existant. other : modèle repris d'un autre métier. then : suite quand on vient d'un devis.
function priceForm(n=-1,other=false,then=null){
 const x=n<0?null:(other?tradeList(priceView.scope):library())[n],old=x&&!other?x:null
 const base=old&&tradeList(state.trade).some(y=>priceKey(y.name)===priceKey(old.name))
 formBox(old?'Modifier le prix':'Ajouter un prix',input('Nom de la prestation','name',x?.name||'','text','required maxlength="160" placeholder="Ex. : pose de parquet"')+'<div class="pair">'+input('Prix HT (€)','rate',x?.rate||'','text','required inputmode="decimal" maxlength="9"')+'<label>Unité<select name="unit">'+UNITS.map(u=>'<option '+(u===(x?.unit||'m²')?'selected':'')+'>'+u+'</option>').join('')+'</select></label></div>',old?'Enregistrer':'Ajouter à ma bibliothèque',v=>{
  const name=v.name.trim().replace(/\s+/g,' '),rate=Number(v.rate.replace(/\s/g,'').replace(',','.'))
  if(!name||!(rate>0)||rate>99999||Math.abs(rate*100-Math.round(rate*100))>1e-6)return alert('Indiquez un nom et un prix positif, avec deux décimales au maximum.')
  const key=priceKey(name),was=old&&priceKey(old.name)
  if(key!==was&&library().some(y=>priceKey(y.name)===key))return alert('Ce nom existe déjà dans votre bibliothèque. Choisissez un autre nom ou modifiez le prix existant.')
  const mine=(state.details.prices||[]).map(({name,rate,unit})=>({name,rate,unit})),at=mine.findIndex(y=>priceKey(y.name)===was),item={name,rate,unit:v.unit}
  if(at<0)mine.push(item);else mine[at]=item
  const off=new Set((state.details.pricesOff||[]).filter(k=>k!==key));if(base&&was!==key)off.add(was)
  if(!other)priceView.q=''
  storeSettings({...state.details,prices:mine,pricesOff:[...off]},()=>then?then(item):prices())
 })
 if(old)dialog.insertAdjacentHTML('beforeend',(base&&old.own?btn('Revenir au prix de départ','dropPrice('+n+',true)','link'):'')+btn('Retirer de ma bibliothèque','dropPrice('+n+')','link'))
}
function dropPrice(n,reset=false){
 const x=library()[n],key=priceKey(x.name)
 if(!reset&&!confirm('Retirer « '+x.name+' » de votre bibliothèque ? Vos devis et factures ne changent pas.'))return
 const off=new Set(state.details.pricesOff||[]);if(reset)off.delete(key);else if(tradeList(state.trade).some(y=>priceKey(y.name)===key))off.add(key)
 storeSettings({...state.details,prices:(state.details.prices||[]).filter(y=>priceKey(y.name)!==key),pricesOff:[...off]},prices)
}
// Choix d'un prix depuis un devis ou une facture.
function pickPrice(){
 popup('Choisir une prestation','<input type="search" id="pickQuery" aria-label="Rechercher un prix" placeholder="Rechercher un prix…">'+btn(icons[0]+'Ajouter une prestation','priceForm(-1,false,usePrice)','link')+'<section id="pickList"></section>')
 const draw=()=>{$('#pickList').innerHTML=grouped(findPrices(library(),$('#pickQuery').value)).map(([g,l])=>'<div class="priceGroup">'+e(g)+'</div>'+l.map(x=>priceRow(x,'dialog.close();usePrice(library()['+x.n+'])')).join('')).join('')||'<article>Aucun prix trouvé. Vous pouvez l’ajouter.</article>'}
 $('#pickQuery').oninput=draw;draw()
}
// Réunit les prix ajoutés sur deux appareils.
function mergePrices(base=[],there=[],mine=[]){
 const same=(a,b)=>a&&b&&a.name===b.name&&a.rate===b.rate&&a.unit===b.unit,map=l=>new Map(l.map(x=>[priceKey(x.name),x])),b=map(base),m=map(mine),out=map(there)
 for(const [k,x] of m)if(!same(x,b.get(k)))out.set(k,x)
 for(const k of b.keys())if(!m.has(k))out.delete(k)
 return [...out.values()]
}
const mergeOff=(base=[],there=[],mine=[])=>[...new Set([...there.filter(k=>mine.includes(k)||!base.includes(k)),...mine.filter(k=>!base.includes(k))])]
const input=(title,name,value='',type='text',attrs='')=>`<label>${title}<input type="${type}" name="${name}" value="${e(value)}" ${attrs}></label>`
const invited=location.hash.match(/^#\/inscription\/([A-Za-z0-9-]{4,80})$/)
if(invited){sessionStorage.ctInvite=invited[1];history.replaceState(null,'',localStorage.ct?'#/accueil':'#/inscription')}
function welcome(mode='signup'){if(!location.hash||['#/connexion','#/inscription'].includes(location.hash))linkTo(mode==='login'?'connexion':'inscription');

 document.body.className='guest'
 const login=mode==='login'
 main.innerHTML=`<div class="onboard"><div class="intro">${tiles}<div class="eyebrow">CARNETÉO · POUR LES ARTISANS DU BÂTIMENT</div><h1>Du premier relevé<br>à la facture.</h1><p>Photos, cotes, devis et factures : tout votre chantier au même endroit.</p></div>
 <section class="start"><div class="switch">${btn('Inscription','welcome()' ,login?'':'chosen')}${btn('Connexion',"welcome('login')",login?'chosen':'')}</div>
 <h1>${login?'Bon retour':'Créer mon espace'}</h1>
 <form id="signup">${input('E-mail','email','','email','required autocomplete="email" placeholder="nom@entreprise.fr" maxlength="180"')}
 ${login?input('Clé personnelle ou code à 8 chiffres','key','','password','required autocomplete="current-password"')+'<small>Sur un nouveau téléphone : ouvrez Carnetéo sur l’appareil déjà connecté, touchez vos initiales puis « Connecter un autre appareil ».</small><button type="button" class="link lostKey" onclick="lostKey()">Clé perdue ? Recevoir un code par e-mail</button>':input('Nom de l’entreprise','name','','text','required maxlength="80" placeholder="Atelier Rivière"')+`<label>Métier<select name="trade" required><option value="">Choisir un métier</option>${Object.keys(trades).map(t=>'<option>'+t+'</option>').join('')}</select></label><small>Votre métier prépare des tarifs d’exemple modifiables.</small>${window.CARNETEO?.open?'':input('Code d’invitation','invite',sessionStorage.ctInvite||'','text','required autocomplete="off" maxlength="80"')}`}
 <div role="alert"></div>${login?'':'<small>30 jours gratuits avec toutes les fonctions, sans carte bancaire. En créant votre espace, vous confirmez agir pour votre activité professionnelle et acceptez les conditions générales de vente.</small>'}<button class="wide">${login?'Me connecter':'Créer mon espace'} ${icons[1]}</button></form>
 <small>Ensuite : version gratuite avec 2 documents par mois, ou documents illimités à 19,90 € par mois avec engagement d’un an, 24,90 € par mois sans engagement, ou 219 € par an.${window.CARNETEO?.open?'':' Accès sur invitation.'}<br>Une application <a href="#" onclick="legal();return false">MR Digital Solutions</a></small><a class="link" href="https://carneteo.mrdigitalsolutions.fr/">Découvrir Carnetéo</a>${btn('Conditions générales de vente','useTerms()','link')}${btn('Confidentialité','privacy()','link')}</section></div>`
 $('#signup').onsubmit=ev=>{ev.preventDefault();authenticate(mode,Object.fromEntries(new FormData(ev.target)))}
}
async function authenticate(mode,body){
 if(busy)return;busy=true
 try{
 const r=await post('/'+mode,body)
 if(!r.ok)throw Error(r.status===409?'Adresse déjà utilisée. Choisissez Connexion.':r.status===401?'E-mail, clé ou code incorrect.':r.status===403?'Code d’invitation incorrect.':r.status===429?'Trop de tentatives. Réessayez dans quelques minutes.':'Vérifiez les champs.')
 const data=await r.json();localStorage.ct=data.token;sessionStorage.removeItem('ctInvite');sessionStorage.removeItem('ct')
 await loadSpace()
 if(data.secret){
 popup('Clé de connexion',`<p>Conservez cette clé avec votre e-mail. Elle ne sera affichée qu’une fois. Si vous la perdez, vous pourrez recevoir un code par e-mail.</p><input readonly aria-label="Clé personnelle" value="${data.secret}" onclick="this.select()">${btn('Enregistrer ma clé sur cet appareil','keepKey()','wide')}${btn('J’ai conservé ma clé','dialog.close()','link')}`)
 dialog.oncancel=ev=>ev.preventDefault();dialog.onclose=()=>{dialog.innerHTML='';dialog.oncancel=null;dialog.onclose=null}
 }
 }catch(err){const out=$('[role=alert]');if(out)out.textContent=err.message;else alert(err.message)}
 finally{busy=false}
}
async function lostKey(){
 const field=$('#signup [name=email]'),out=$('#signup [role=alert]'),button=$('.lostKey')
 if(!field.reportValidity())return
 button.disabled=true;out.textContent='Envoi en cours…'
 const r=await post('/recover',{email:field.value}).catch(()=>null)
 out.textContent=r?.ok?'Si un compte existe avec cet e-mail, un code à 8 chiffres vient de partir. Entrez-le ci-dessus : il est valable 10 minutes. Pensez aux courriers indésirables.':r?.status===429?'Trop de demandes. Réessayez dans une heure.':r?.status===503?'L’envoi par e-mail n’est pas encore disponible. Écrivez à contact@mrdigitalsolutions.fr.':'Envoi impossible. Vérifiez la connexion.'
 out.classList.toggle('sent',Boolean(r?.ok));button.disabled=false;if(r?.ok)$('#signup [name=key]').focus()
}
function keepKey(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Carnetéo · Accès confidentiel · https://app.carneteo.mrdigitalsolutions.fr\n'+state.email+'\n'+$('dialog input').value],{type:'text/plain;charset=utf-8'}));a.download='Carneteo-cle-privee.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}

function feedback(){
 const text='Bonjour, voici mon avis sur Carnetéo.\n\nCe qui me fait gagner du temps :\n\nCe qui bloque ou n’est pas clair :\n\nCe qui manque pour mon métier ('+state.trade+') :\n\nAppareil : '+(/Android/.test(navigator.userAgent)?'Android':/iPhone|iPad/.test(navigator.userAgent)?'iPhone ou iPad':'Ordinateur')+' · écran '+innerWidth+' px',t=encodeURIComponent(text)
 popup('Donner mon avis','<p>Un message prérempli s’ouvre. Complétez-le, puis envoyez-le vous-même.</p><div class="feedbackLinks"><a class="wide" target="_blank" rel="noopener" href="https://wa.me/33668139751?text='+t+'">Par WhatsApp</a><a class="wide" href="mailto:contact@mrdigitalsolutions.fr?subject='+encodeURIComponent('Avis sur Carnetéo')+'&body='+t+'">Par e-mail</a></div><small>Vous pouvez joindre une capture d’écran. Masquez les informations de vos clients.</small>')
}
function customerFields(c){
 const pro=c.customerType==='pro'||(!c.customerType&&c.vatId)
 return '<details class="details6" '+(pro||c.billingAddress?'open':'')+'><summary>Facturation et client professionnel</summary><label>Type de client<select name="customerType"><option value="private">Particulier</option><option value="pro" '+(pro&&!c.buyerAbroad?'selected':'')+'>Professionnel</option><option value="abroad" '+(c.buyerAbroad?'selected':'')+'>Professionnel hors de France</option></select></label>'+
 input('Adresse de facturation si différente','billingAddress',c.billingAddress||'','text','maxlength="200"')+
 input('SIREN du client professionnel','buyerSiren',c.buyerSiren||'','text','inputmode="numeric" maxlength="11" pattern="([0-9] *){9}" title="9 chiffres"')+
 input('N° de TVA du client professionnel','vatId',c.vatId||'','text','maxlength="40"')+'</details>'
}
function projectTerms(q,bill){
 const kinds=['Prestations de services','Livraisons de biens','Biens et services']
 return '<details class="details6"><summary>'+(bill?'Nature de l’opération et commande':'Dates, frais et conditions du devis')+'</summary><label>Nature de l’opération<select name="operation">'+kinds.map(t=>'<option '+(q?.operation===t?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
 input('N° de bon de commande éventuel','orderNumber',q?.orderNumber||'','text','maxlength="80"')+(bill?'':input('Validité du devis (jours)','validity',q?.validity||state.details.validity||60,'number','min="1" max="365" step="1" required')+input('Début prévisionnel','startDate',q?.startDate||'','date')+input('Durée estimée','duration',q?.duration||'','text','maxlength="60" placeholder="Ex. 3 jours ouvrés"')+input('Coût du devis et déplacements','fees',q?.fees||'','text','maxlength="200" placeholder="Précisez les frais et incluez-les dans les lignes"')+input('Précisions sur les travaux et déchets','waste',q?.waste||'','text','maxlength="400"'))+'</details>'
}
function documentInfo(q){
 return [q.operation,q.orderNumber?'Commande n° '+q.orderNumber:'',!q.invoice&&q.startDate?'Début prévu le '+plainDate(q.startDate):'',!q.invoice&&q.duration?'Durée estimée · '+q.duration:'',!q.invoice&&q.fees,!q.invoice&&q.waste].filter(Boolean).map(x=>'<small>'+e(x)+'</small>').join('')
}
function privacy(){
 popup('Confidentialité','<div class="privacyText"><p><b>MR Digital Solutions · Carnetéo</b></p><p>Nous utilisons votre e-mail, votre entreprise et votre métier pour créer le compte et fournir le service demandé. Ces informations sont nécessaires à l’inscription. Les sessions, codes temporaires et limitations de tentatives servent à protéger les accès, sur la base de notre intérêt légitime à sécuriser le service.</p><p><b>Dossiers de chantier</b></p><p>Les contacts, adresses, documents, photos, notes et mouvements sont traités pour votre entreprise, qui décide des informations saisies. Nous les traitons uniquement pour fournir le service, comme sous-traitant de votre entreprise. Aucun ciblage publicitaire ni revente.</p><p><b>Prestataires</b></p><p>GitHub Pages sert la page publique et reçoit les données techniques de connexion. Cloudflare traite les demandes, génère les PDF et conserve les dossiers dans une base configurée dans l’Union européenne. OVH assure les codes par e-mail. Stripe traite les abonnements et les paiements : vos coordonnées de carte ne passent jamais par Carnetéo. Les traitements techniques peuvent impliquer des prestataires hors UE. Le partage d’un PDF utilise la messagerie choisie par l’utilisateur.</p><p><b>Conservation</b></p><p>Les dossiers sont conservés pendant la vie du compte, et au moins douze mois après la fin d’un abonnement. Les codes expirent après dix minutes. Une empreinte technique de l’e-mail et du SIRET est gardée deux ans, même après suppression du compte, pour limiter l’essai gratuit à un par entreprise. Une copie hors ligne reste dans votre navigateur. Synchronisez avant de vous déconnecter sur chaque appareil ou de supprimer le compte. Des sauvegardes techniques peuvent subsister jusqu’à 30 jours. Les fichiers téléchargés restent sous votre contrôle.</p><p><b>Vos droits</b></p><p>Pour exercer vos droits d’accès, correction, effacement, limitation, opposition et portabilité selon votre situation, écrivez à <a href="mailto:contact@mrdigitalsolutions.fr">contact@mrdigitalsolutions.fr</a>. Vous pouvez également saisir la <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener">CNIL</a>.</p></div>')
}
async function revokeOthers(){
 if(!confirm('Déconnecter les autres appareils et annuler les codes en attente ? Les copies hors ligne ne sont pas effacées à distance.'))return
 const r=await post('/revoke',{}).catch(()=>null)
 alert(r?.ok?'Les autres sessions ont été fermées.':'Connexion nécessaire. Réessayez.')
}

// Export technique UBL 2.1 limité aux factures B2B françaises simples.
function xmlChecks(q){
 const p=q.issuer||{},errors=[]
 if(!q.invoice||q.draft||q.kind==='avoir'||!['directe','totale'].includes(q.kind)||q.retention||q.reverse)errors.push('Seules les factures directes ou totales validées, sans retenue ni autoliquidation, sont prises en charge.')
 if(q.customerType!=='pro'||!/^\d{9}$/.test(q.buyerSiren||''))errors.push('Le client professionnel français et son SIREN doivent être renseignés avant validation.')
 if(!p.address||!p.name||!/^\d{14}$/.test(p.siret||'')||!q.client||!q.address)errors.push('Identité ou adresse manquante sur la facture.')
 if(!q.operation)errors.push('Nature de l’opération absente.')
 if(!p.vatNumber||!q.taxes?.length||q.taxes.some(t=>t.rate<=0))errors.push('Cet export nécessite un n° de TVA fournisseur et des taux positifs.')
 if(!q.lines?.length||q.lines.some(l=>quantity(l)<=0||l.rate<=0)||sum(q.lines.map(cents))-(Core.discountOf(q)?.amount||0)!==q.ht)errors.push('Lignes incompatibles avec cet export.')
 return errors
}
function ublInvoice(q){
 if(xmlChecks(q).length)throw Error('Document hors périmètre')
 const xml=x=>e(String(x).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,''))
 const n=v=>(v/100).toFixed(2)
 const amt=(k,v)=>'<cbc:'+k+' currencyID="EUR">'+n(v)+'</cbc:'+k+'>'
 const iso=s=>s.split('/').reverse().join('-')
 const tax='<cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>'
 const category=r=>'<cbc:ID>S</cbc:ID><cbc:Percent>'+Number(r)+'</cbc:Percent>'+tax
 const address=s=>'<cbc:StreetName>'+xml(s)+'</cbc:StreetName><cac:Country><cbc:IdentificationCode>FR</cbc:IdentificationCode></cac:Country>'
 const party=(k,name,addr,siren,vat)=>'<cac:Accounting'+k+'Party><cac:Party><cac:PostalAddress>'+address(addr)+'</cac:PostalAddress>'+(vat?'<cac:PartyTaxScheme><cbc:CompanyID>'+xml(vat.replace(/\s/g,''))+'</cbc:CompanyID>'+tax+'</cac:PartyTaxScheme>':'')+'<cac:PartyLegalEntity><cbc:RegistrationName>'+xml(name)+'</cbc:RegistrationName><cbc:CompanyID schemeID="0002">'+siren+'</cbc:CompanyID></cac:PartyLegalEntity></cac:Party></cac:Accounting'+k+'Party>'
 const off=Core.discountOf(q),gross=r=>sum(q.lines.filter(l=>Number(l.vat)===r).map(cents))
 const p=q.issuer,units={'m²':'MTK','ml':'MTR','m³':'MTQ','h':'HUR','unité':'C62','forfait':'C62'}
 return '<?xml version="1.0" encoding="UTF-8"?>\n<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">'+
 '<cbc:UBLVersionID>2.1</cbc:UBLVersionID><cbc:ID>'+xml(q.id)+'</cbc:ID><cbc:IssueDate>'+iso(q.date)+'</cbc:IssueDate><cbc:DueDate>'+xml(q.due)+'</cbc:DueDate><cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode><cbc:Note>'+xml(q.operation)+'</cbc:Note><cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>'+
 (q.orderNumber?'<cac:OrderReference><cbc:ID>'+xml(q.orderNumber)+'</cbc:ID></cac:OrderReference>':'')+
 party('Supplier',p.name,p.address,p.siret.slice(0,9),p.vatNumber)+party('Customer',q.client,q.billingAddress||q.address,q.buyerSiren,q.clientVat)+
 '<cac:Delivery>'+(q.done?'<cbc:ActualDeliveryDate>'+xml(q.done)+'</cbc:ActualDeliveryDate>':'')+'<cac:DeliveryLocation><cac:Address>'+address(q.address)+'</cac:Address></cac:DeliveryLocation></cac:Delivery>'+
 (p.terms?'<cac:PaymentTerms><cbc:Note>'+xml(p.terms)+'</cbc:Note></cac:PaymentTerms>':'')+
 (off?q.taxes.filter(t=>gross(t.rate)>t.base).map(t=>'<cac:AllowanceCharge><cbc:ChargeIndicator>false</cbc:ChargeIndicator><cbc:AllowanceChargeReasonCode>95</cbc:AllowanceChargeReasonCode><cbc:AllowanceChargeReason>Remise</cbc:AllowanceChargeReason>'+amt('Amount',gross(t.rate)-t.base)+'<cac:TaxCategory>'+category(t.rate)+'</cac:TaxCategory></cac:AllowanceCharge>').join(''):'')+
 '<cac:TaxTotal>'+amt('TaxAmount',q.tax)+q.taxes.map(t=>'<cac:TaxSubtotal>'+amt('TaxableAmount',t.base)+amt('TaxAmount',t.value)+'<cac:TaxCategory>'+category(t.rate)+'</cac:TaxCategory></cac:TaxSubtotal>').join('')+'</cac:TaxTotal>'+
 '<cac:LegalMonetaryTotal>'+amt('LineExtensionAmount',q.ht+(off?.amount||0))+amt('TaxExclusiveAmount',q.ht)+amt('TaxInclusiveAmount',q.total)+(off?amt('AllowanceTotalAmount',off.amount):'')+amt('PayableAmount',q.total)+'</cac:LegalMonetaryTotal>'+
 q.lines.map((l,i)=>'<cac:InvoiceLine><cbc:ID>'+(i+1)+'</cbc:ID><cbc:InvoicedQuantity unitCode="'+(units[l.unit||'m²']||'C62')+'">'+Number(quantity(l)).toFixed(4)+'</cbc:InvoicedQuantity>'+amt('LineExtensionAmount',cents(l))+'<cac:Item><cbc:Name>'+xml(l.name)+'</cbc:Name><cac:ClassifiedTaxCategory>'+category(l.vat)+'</cac:ClassifiedTaxCategory></cac:Item><cac:Price>'+amt('PriceAmount',Math.round(l.rate*100))+'</cac:Price></cac:InvoiceLine>').join('')+'</Invoice>'
}
function exportPanel(i,k){
 const q=jobs[i].docs[k],issues=xmlChecks(q)
 popup('Facturation électronique','<p>Export de test UBL 2.1 · France</p><p>Ce fichier technique ne remplace pas une transmission via une plateforme agréée. Aucun envoi ni déclaration automatique.</p>'+(issues.length?'<h2>Export indisponible</h2>'+issues.map(x=>'<p>'+e(x)+'</p>').join(''):'<button class="wide" id="ublFile">Télécharger le XML de test</button>')+'<a class="link" target="_blank" rel="noopener" href="https://www.impots.gouv.fr/je-consulte-la-liste-des-plateformes-agreees">Consulter les plateformes agréées</a>')
 if(!issues.length)$('#ublFile').onclick=()=>{
  const a=document.createElement('a');a.download='TEST-'+q.id+'.xml';a.href=URL.createObjectURL(new Blob([ublInvoice(q)],{type:'application/xml'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
}

// Essai, abonnement et textes de vente.
const PLAN={mois:'par mois, sans engagement',engage:'par mois, engagement d’un an',an:'par an, payé en une fois'}
const dateOf=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})
const daysLeft=t=>Math.max(0,Math.ceil((t-Date.now())/86400000))
// Version gratuite, après l'essai : tout se lit, les ajouts réservés aux abonnés sont arrêtés avant la saisie.
const isFree=()=>!state.demo&&state.access?.state==='free'
function setAccess(a){if(a&&state)state.access=a;trialBadge()}
function trialBadge(){
 const el=$('#plan'),a=state?.access;if(!el)return
 const t=a?.state==='trial'?'Essai · '+daysLeft(a.until)+' j':a?.state==='free'?'Version gratuite':a?.state==='late'?'Paiement à vérifier':''
 el.textContent=t;el.hidden=!t;el.classList.toggle('alert',a?.state==='late')
}
const FREE={docs:['Vos 2 documents du mois sont utilisés','La version gratuite permet de créer 2 devis ou factures par mois. Vous pourrez en créer d’autres le mois prochain, ou dès maintenant avec un abonnement.'],
 photos:['Photos réservées aux abonnés','Vos photos déjà enregistrées restent visibles. L’abonnement permet d’en ajouter, de les annoter et d’enregistrer des mémos vocaux.'],
 visits:['Agenda réservé aux abonnés','Vos rendez-vous déjà notés restent visibles. L’abonnement permet d’en ajouter et envoie les rappels.'],
 cash:['Finances réservées aux abonnés','Les règlements de vos factures restent enregistrés. L’abonnement permet d’ajouter vos dépenses et vos autres mouvements.']}
function freeLimit(kind){popup(FREE[kind][0],'<p>'+FREE[kind][1]+'</p><p>Rien n’est effacé.</p>'+btn('Voir les formules','subscription()','wide'))}
// Vrai si l'action doit s'arrêter là.
function reserved(kind){
 if(!isFree()||kind==='docs'&&state.access.left>0)return false
 freeLimit(kind);return true
}
const newDocs=ops=>ops.flatMap(o=>o.t==='new'&&o.list==='docs'?[o.full]:o.t==='job'?o.full.docs||[]:[]).filter(d=>d.kind!=='avoir').length
function overFree(ops){
 if(!isFree())return ''
 if(newDocs(ops)>state.access.left)return 'docs'
 if(ops.some(o=>o.t==='add'&&['photos','memos'].includes(o.list)))return 'photos'
 if(ops.some(o=>o.t==='new'&&o.list==='visits'))return 'visits'
 return ops.some(o=>o.t==='new'&&o.list==='cash'&&!Core.receipt(o.full))?'cash':''
}
const openCgv=()=>window.open('/cgv.html','_blank','noopener')
function useTerms(){openCgv()}
async function subscription(session,choose=false){
 popup('Abonnement','<p>Vérification en cours…</p>')
 const ask=body=>post('/billing',body).then(async r=>({ok:r.ok,...await r.json()})).catch(()=>null)
 let b=await ask(session?{session}:{})
 // Stripe peut mettre quelques secondes à confirmer.
 for(let n=0;session&&n<4&&b?.ok&&b.access.state!=='active'&&dialog.open;n++){await new Promise(r=>setTimeout(r,1500));b=await ask({session})}
 if(!dialog.open)return
 if(!b?.ok)return popup('Abonnement','<p>Connexion nécessaire. Réessayez en ligne.</p>')
 setAccess(b.access);remember().catch(()=>{});statusBar()
 const a=b.access,price=c=>money(c).replace(',00','')
 const test=a.mode==='test'?'<p class="testPay"><b>Paiement de test</b> : aucune somme réelle ne sera prélevée.</p>':''
 if(['active','late'].includes(a.state)){
  const engaged=a.plan==='engage',tied=engaged&&a.engaged>Date.now()&&!a.first
  const when=a.state==='late'?'Le dernier paiement n’a pas abouti. Mettez à jour votre carte pour garder l’accès.':a.ending?'Résiliation enregistrée. Vous gardez l’accès complet jusqu’au '+dateOf(a.ends)+(a.ends>a.until+864e5?', avec un prélèvement chaque mois jusque-là.':', sans nouveau prélèvement.'):a.first?'Premier prélèvement le '+dateOf(a.until)+'. Rien n’est prélevé avant.':'Prochain prélèvement le '+dateOf(a.until)+'.'
  popup(session?'Merci, votre abonnement est en place':'Votre abonnement',test+'<p><b>Carnetéo · '+price(a.amount||a.offer[a.plan])+' '+PLAN[a.plan]+'</b></p><p>'+when+'</p>'+(tied&&!a.ending?'<p>Engagement jusqu’au '+dateOf(a.engaged)+'. Ensuite, même prix sans engagement.</p>':'')+
   btn(engaged?'Carte et factures':'Gérer ou résilier','openPortal()','wide')+(engaged?btn(a.ending?'Annuler ma résiliation':'Résilier','stopPlan('+a.ending+')','link'):'')+'<small>Carte et factures sont sur la page sécurisée de Stripe.</small>')
  return
 }
 const intro=a.state==='offered'?'Votre accès est offert. Aucun paiement n’est nécessaire.':a.state==='trial'?'Votre essai gratuit se termine le '+dateOf(a.until)+'. Sans abonnement, rien n’est prélevé et vous passez à la version gratuite.':(a.was?'Votre abonnement est terminé.':'Votre essai est terminé.')+' Vous êtes en version gratuite : '+(a.left?'il vous reste '+a.left+' document'+(a.left>1?'s':'')+' à créer ce mois-ci.':'vos '+a.max+' documents du mois sont utilisés.')
 if(a.state==='offered'&&!choose)return popup('Abonnement','<p>'+intro+'</p>'+btn('Voir les formules','subscription(null,true)','link'))
 const kept=a.state==='trial'&&a.until>Date.now()+49*36e5
 popup('Choisir votre formule',test+'<p>'+intro+'</p><form id="planForm"><div class="plans">'+[['engage','par mois','Engagement 1 an, payé chaque mois',price(a.offer.mois-a.offer.engage)+' de moins par mois'],['mois','par mois','Sans engagement','Arrêt à tout moment'],['an','par an','Payé en une fois, au lieu de '+price(12*a.offer.mois),'3 mois offerts']].map(([p,per,how,plus])=>'<label><input type="radio" name="plan" value="'+p+'" '+(p==='mois'?'checked':'')+'><span><b>'+price(a.offer[p])+'</b><i>'+per+'</i><em>'+how+'</em><small>'+plus+'</small></span></label>').join('')+'</div><p class="planFree"><b>Sans abonnement :</b> '+(a.max||2)+' devis ou factures par mois, gratuitement. Documents illimités, agenda avec rappels, photos et finances sont dans les trois formules.</p><p class="planInfo">'+(kept?'Vos jours d’essai sont conservés : premier prélèvement le '+dateOf(a.until)+'.':'Le premier paiement est prélevé aujourd’hui.')+' <span id="planTerms"></span> TVA non applicable, art. 293 B du CGI.</p><label class="agree"><input type="checkbox" name="terms" required><span>J’agis pour mon activité professionnelle et j’accepte les <a href="/cgv.html" target="_blank" rel="noopener">conditions générales de vente</a>.</span></label><button class="wide" '+(a.mode==='off'?'disabled':'')+'>Continuer vers le paiement</button><div role="alert">'+(a.mode==='off'?'Le paiement n’est pas encore ouvert.':'')+'</div></form>')
 const explain=()=>{const o=a.offer,p=$('#planForm').elements.plan.value;$('#planTerms').textContent=p==='an'?'Vous payez '+price(o.an)+' en une fois pour 12 mois, au lieu de '+price(12*o.mois)+' au tarif mensuel sans engagement. Renouvellement automatique chaque année, sauf résiliation avant la date anniversaire.':p==='engage'?'Vous payez '+price(o.engage)+' chaque mois pendant 12 mois au minimum ('+price(12*o.engage)+' au total). Ensuite, même prix, résiliable à tout moment.':'Vous payez '+price(o.mois)+' chaque mois. Renouvellement automatique, résiliable à tout moment.'}
 $('#planForm').onchange=explain;explain()
 $('#planForm').onsubmit=async ev=>{
  ev.preventDefault();const form=ev.target,button=form.querySelector('.wide'),out=form.querySelector('[role=alert]')
  button.disabled=true;out.textContent=''
  const r=await ask({plan:form.elements.plan.value,terms:form.elements.terms.checked})
  if(r?.ok&&stripePage(r.url))return location.assign(r.url)
  button.disabled=false;out.textContent=r?.message||'Paiement indisponible pour le moment. Réessayez dans quelques minutes.'
 }
}
const stripePage=u=>{try{const x=new URL(u);return x.protocol==='https:'&&/(^|\.)stripe\.com$/.test(x.hostname)||['localhost','127.0.0.1'].includes(location.hostname)&&x.hostname==='127.0.0.1'}catch{return false}}
async function openPortal(){
 const r=await post('/billing',{portal:true}).catch(()=>null),b=r?.ok?await r.json():null
 if(b&&stripePage(b.url))location.assign(b.url);else alert('Page Stripe indisponible. Réessayez ou écrivez à contact@mrdigitalsolutions.fr.')
}
async function stopPlan(keep){
 const a=state.access,tied=a.engaged>Date.now()&&!a.first
 if(!confirm(keep?'Annuler votre résiliation et garder votre abonnement ?':tied?'Résilier à la fin de votre engagement, le '+dateOf(a.engaged)+' ? Les prélèvements mensuels continuent jusqu’à cette date.':'Résilier votre abonnement ? Vous gardez l’accès jusqu’au '+dateOf(a.until)+'.'))return
 const r=await post('/billing',keep?{keep:true}:{stop:true}).catch(()=>null)
 if(!r?.ok)return alert('Demande impossible pour le moment. Réessayez ou écrivez à contact@mrdigitalsolutions.fr.')
 subscription()
}
// Le SIREN manque : on le demande sur place, sans perdre la facture.
function askBuyer(i,next){
 formBox('Il manque une information','<p>Pour facturer un professionnel installé en France, son SIREN est obligatoire. Votre facture est gardée en brouillon.</p>'+input('SIREN du client (9 chiffres)','siren','','text','inputmode="numeric" maxlength="20" autocomplete="off"')+'<label class="agree"><input type="checkbox" name="abroad" value="oui"><span>Ce client est installé hors de France</span></label>','Enregistrer et continuer',v=>{
  const siren=v.siren.replace(/\s/g,'').slice(0,9),abroad=v.abroad==='oui'
  if(!abroad&&!/^\d{9}$/.test(siren))return alert('Le SIREN comporte 9 chiffres.')
  save(()=>Object.assign(jobs[i],abroad?{buyerAbroad:'oui',buyerSiren:''}:{buyerSiren:siren,buyerAbroad:''}),next)
 })
}
// Deux appareils ont changé les paramètres : on réunit les deux sans rien retaper.
const SETTING={address:'Adresse',siret:'SIRET',legal:'Forme juridique',register:'Immatriculation',vatNumber:'N° de TVA',insurance:'Assurance',iban:'IBAN',terms:'Conditions de règlement',mediator:'Médiateur',regime:'Régime de TVA',logo:'Logo',prices:'Prix',goal:'Objectif',tax:'TVA par défaut',remindMail:'E-mail de rappel',remindPush:'Notifications',remindBefore:'Délai de rappel',insuranceOff:'Décennale non concernée',name:'Nom',trade:'Métier',phone:'Téléphone',mail:'E-mail affiché',payDays:'Délai de paiement',validity:'Validité des devis',studio:'Présentation avant / après'}
async function storeSettings(data,next,again=0){
 const base=state.details,r=await post('/settings',{details:data,version:state.settingsVersion||0}).catch(()=>null)
 if(r?.status===409&&again<3){
  const f=await fetch(API+'/data',{headers:{authorization:localStorage.ct}}).catch(()=>null)
  if(!f?.ok)return alert('Enregistrement impossible. Vérifiez la connexion. Votre saisie est toujours à l’écran.')
  const there=await f.json(),same=(a,b)=>JSON.stringify(a??'')===JSON.stringify(b??''),merged={...there.details}
  const mine=[...new Set([...Object.keys(data),...Object.keys(base)])].filter(k=>!same(data[k],base[k]))
  const listed={prices:mergePrices,pricesOff:mergeOff},clash=mine.filter(k=>!listed[k]&&!same(there.details[k],base[k])&&!same(there.details[k],data[k]))
  if(clash.length&&!confirm('Aussi modifié sur un autre appareil : '+clash.map(k=>SETTING[k]||k).join(', ')+'. Garder ce que vous venez de saisir ici ?'))return
  for(const k of mine)if(listed[k])merged[k]=listed[k](base[k],there.details[k],data[k]);else if(data[k]===undefined)delete merged[k];else merged[k]=data[k]
  state.details=there.details;state.settingsVersion=there.settingsVersion
  return storeSettings(merged,()=>{if(location.hash==='#/parametres'&&$('#settings')){settingsDraft=null;settings();alert('Paramètres enregistrés, avec les changements faits sur votre autre appareil.')}else next()},again+1)
 }
 if(!r?.ok)return alert(!r?'Pas de réseau : ces réglages ont besoin d’Internet. Votre saisie reste à l’écran, réessayez une fois reconnecté.':r.status===413?'Votre logo est trop lourd. Choisissez une image plus légère.':'Enregistrement impossible. Rechargez la page, puis réessayez.')
 state.settingsVersion=(await r.json()).version;state.details=data;if(data.name)state.name=data.name;if(data.trade)state.trade=data.trade;$('#company').textContent=state.name+(state.demo?' · Démo':'');if(!state.demo)$('.user').textContent=state.name.slice(0,2).toUpperCase();remember().catch(()=>{});dialog.close();next()
}
// Rappels : ajouter un rendez-vous à l'agenda du téléphone, notifications, e-mail la veille.
const CAL_ICON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18M12 14v4M10 16h4"/></svg>'
function visitEvent(i,k){
 const v=visits().find(x=>x.i===i&&x.k===k),j=jobs[i];if(!v||!j)return null
 const start=new Date(v.when),end=new Date(start.getTime()+3600000)
 return {start,end,title:v.task+' · '+j.client,place:j.address||'',note:[j.title,j.phone?'Tél. '+j.phone:''].filter(Boolean).join(' · ')+'\nCarnetéo',key:(j.uid||j.id||i)+'-'+v.when}
}
function addToCalendar(i,k){
 const ev=visitEvent(i,k);if(!ev)return
 const g=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 const google='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:ev.title,dates:g(ev.start)+'/'+g(ev.end),details:ev.note,location:ev.place})
 popup('Ajouter à mon agenda','<p>Le rendez-vous s’ajoute à l’agenda de votre téléphone, qui vous le rappellera comme les autres.</p><a class="link moreLink" href="'+e(google)+'" target="_blank" rel="noopener">Google Agenda</a>'+btn('iPhone, Outlook ou autre agenda','icsFile('+i+','+k+')','link moreLink')+'<small>Le fichier ajoute aussi un rappel 1 heure avant.</small>')
}
function icsFile(i,k){
 const ev=visitEvent(i,k);if(!ev)return
 const t=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),x=s=>String(s).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n')
 const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MR Digital Solutions//Carneteo//FR','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT','UID:'+x(ev.key)+'@carneteo.mrdigitalsolutions.fr','DTSTAMP:'+t(new Date()),'DTSTART:'+t(ev.start),'DTEND:'+t(ev.end),'SUMMARY:'+x(ev.title),'LOCATION:'+x(ev.place),'DESCRIPTION:'+x(ev.note),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+x(ev.title),'TRIGGER:-PT60M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n'
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));a.download='rendez-vous-'+ev.start.toISOString().slice(0,10)+'.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);dialog.close()
}
// Réglages des rappels, dans Paramètres
const pushReady=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&Boolean(window.CARNETEO?.vapid)
const isIphone=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)&&!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone
function remindSection(){
 const d=state.details,before=String(d.remindBefore||60)
 setTimeout(pushState)
 if(isFree())return bubble('Rappels','Réservés aux abonnés','subscription()',SI.bell)
 return fold('Rappels','E-mail la veille et notifications','bell',true)+'<section class="orgBlock remindBlock">'+
  '<label class="check"><input type="checkbox" '+(d.remindMail!==false?'checked':'')+' onchange="setReminder({remindMail:this.checked})"><span>E-mail la veille à 18 h, avec le programme du lendemain</span></label>'+
  '<label class="check"><input type="checkbox" '+(d.remindPush!==false?'checked':'')+' onchange="setReminder({remindPush:this.checked})"><span>Notification sur le téléphone avant chaque rendez-vous</span></label>'+
  '<label>Me prévenir<select onchange="setReminder({remindBefore:Number(this.value)})">'+[[15,'15 minutes avant'],[30,'30 minutes avant'],[60,'1 heure avant'],[120,'2 heures avant'],[1440,'La veille, même heure']].map(([v,t])=>'<option value="'+v+'" '+(before===String(v)?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
  '<div id="pushBox"></div><small>Chaque rendez-vous peut aussi être ajouté à l’agenda du téléphone, depuis l’Agenda.</small></section></details>'
}
function setReminder(patch){storeSettings({...state.details,...patch},()=>{const s=$('#saveStatus');if(s)s.textContent='Rappels enregistrés.'})}
async function pushState(){
 const box=$('#pushBox');if(!box)return
 if(state.demo){box.innerHTML='';return}
 if(isIphone()){box.innerHTML='<p class="pushNote">Sur iPhone, les notifications marchent quand Carnetéo est sur l’écran d’accueil : touchez Partager, puis « Sur l’écran d’accueil », et ouvrez Carnetéo depuis l’icône.</p>';return}
 if(!pushReady()){box.innerHTML='<p class="pushNote">Ce navigateur ne permet pas les notifications. Ajoutez plutôt vos rendez-vous à l’agenda du téléphone.</p>';return}
 const reg=await navigator.serviceWorker.getRegistration().catch(()=>null),sub=await reg?.pushManager.getSubscription().catch(()=>null)
 if(Notification.permission==='denied'){box.innerHTML='<p class="pushNote">Les notifications sont bloquées pour Carnetéo. Autorisez-les dans les réglages du navigateur ou du téléphone, puis revenez ici.</p>';return}
 box.innerHTML=sub?'<p class="pushOn">Notifications activées sur cet appareil.</p>'+btn('Envoyer une notification d’essai','testPush()','link')+btn('Désactiver sur cet appareil','pushOff()','link'):btn(CAL_ICON.replace('M12 14v4M10 16h4','')+'Activer les notifications sur cet appareil','pushOn()','primary pushButton')
}
async function pushOn(){
 try{
  if(await Notification.requestPermission()!=='granted')return pushState()
  const reg=await navigator.serviceWorker.ready,key=Uint8Array.from(atob(CARNETEO.vapid.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-CARNETEO.vapid.length%4)%4)),c=>c.charCodeAt(0))
  const sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key})
  const r=await post('/push',sub.toJSON());if(!r.ok)throw Error(r.status)
  oldSite('push-off')
  await pushState();testPush()
 }catch(err){alert('Activation impossible sur cet appareil. Vérifiez la connexion, puis réessayez.');pushState()}
}
async function pushOff(){
 const reg=await navigator.serviceWorker.getRegistration().catch(()=>null),sub=await reg?.pushManager.getSubscription()
 if(sub){await post('/push/off',{endpoint:sub.endpoint}).catch(()=>{});await sub.unsubscribe().catch(()=>{})}
 pushState()
}
async function testPush(){
 const r=await post('/push/test',{}).catch(()=>null),n=r?.ok?(await r.json()).sent:0
 const s=$('#pushBox');if(s&&!n)s.insertAdjacentHTML('beforeend','<p class="pushNote">La notification d’essai n’a pas pu partir. Réessayez dans un instant.</p>')
}
async function newKey(){
 if(!confirm('Remplacer la clé et fermer les autres sessions ? L’ancienne clé et les codes en attente seront annulés.'))return
 const r=await post('/newkey',{}).catch(()=>null)
 if(!r?.ok)return alert('Création impossible. Vérifiez la connexion.')
 const {secret}=await r.json()
 popup('Nouvelle clé','<p>Conservez-la avec votre e-mail. Elle ne sera affichée qu’une fois.</p><input readonly aria-label="Clé personnelle" value="'+secret+'" onclick="this.select()">'+btn('Enregistrer ma clé sur cet appareil','keepKey()','wide'))
}
function deleteAccount(){
 popup('Supprimer mon compte','<p>Tous vos chantiers, photos, devis et factures seront effacés sur tous vos appareils. C’est définitif. Un abonnement en cours est résilié immédiatement, sans remboursement de la période entamée.</p><p>Exportez d’abord vos données et vos PDF : les factures doivent être conservées dix ans.</p>'+btn('Exporter mes données','backup()','link')+'<form id="removeAccount">'+input('Tapez SUPPRIMER pour confirmer','confirm','','text','required autocomplete="off" pattern="SUPPRIMER"')+'<button class="wide danger">Supprimer définitivement</button></form>')
 $('#removeAccount').onsubmit=async ev=>{
  ev.preventDefault()
  const r=await post('/delete',{confirm:ev.target.elements.confirm.value}).catch(()=>null)
  if(!r?.ok)return alert((await r?.json().catch(()=>null))?.message||'Suppression impossible. Vérifiez la connexion.')
  queue=[];await localData('delete').catch(()=>{});await clearFiles();localStorage.removeItem('ct');dropDraft();localStorage.removeItem('ctSpace');history.replaceState(null,'','/');location.reload()
 }
}
async function linkDevice(){
 const r=await post('/link',{}).catch(()=>null)
 if(!r?.ok)return alert(r?.status===429?'Trop de codes demandés. Réessayez dans une heure.':'Code indisponible. Vérifiez la connexion.')
 const {code}=await r.json()
 popup('Connecter un autre appareil','<p>Sur l’autre appareil, ouvrez <b>'+e(location.host)+'</b>, choisissez Connexion, puis entrez :</p><p>E-mail<br><b>'+e(state.email)+'</b></p><p>Code<br><b class="linkCode">'+code.slice(0,4)+' '+code.slice(4)+'</b></p><small>Valable 10 minutes, une seule fois. Ne le communiquez à personne.</small>')
}
function aboutCarneteo(){
 dialog.close()
 popup('À propos de Carnetéo','<p>Du relevé de cotes à la facture, Carnetéo accompagne les artisans sur leurs chantiers.</p><p>Une application de <a href="#" onclick="legal();return false">MR Digital Solutions</a></p><p><a href="mailto:contact@mrdigitalsolutions.fr">contact@mrdigitalsolutions.fr</a></p><a class="link" href="#" onclick="legal();return false">Mentions légales</a>')
}
function account(){popup(e(state.name),'<p>'+e(state.demo?'Démonstration · '+(state.space==='tiles'?'Espace commun à cet ordinateur':'Votre copie personnelle'):state.email+' · '+state.trade)+'</p>'+btn('Paramètres','settings()','wide')+(state.demo?'':btn('Bibliothèque de prix','prices()','link'))+(state.demo?'':btn('Connecter un autre appareil','linkDevice()','link'))+btn('Répertoire clients','dialog.close();clients()','link')+btn('Exporter mon espace JSON','backup()','link')+btn('Donner mon avis','feedback()','link')+(state.demo&&state.space!=='tiles'?btn('Remettre la démo à zéro','resetDemo()','link'):'')+btn('À propos de Carnetéo','aboutCarneteo()','link')+btn(state.demo?'Quitter la démo':'Me déconnecter','logout()','link'))}
function dateKey(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}

function dashboard(){
 let drafts=sum(jobs.map(j=>j.docs.length))
 const first=true, j=jobs.at(-1), done=j?.docs.length
 render(title('Aujourd’hui',day(),btn(icons[0]+'Ajouter','menu()','pill'))+`<div class="grid"><div><h2>${first?'Bienvenue chez '+e(state.name):'À poursuivre'}</h2><section><article class="hero guide"><div><time>${first?'01 · Votre premier chantier':e(j.client)}</time><strong>${first?'Créer un dossier':e(j.title)}</strong><small>${first?'Commencez par un nom, un client et une adresse.':done?'Votre devis est enregistré.':j.dims.length?'Vos cotes sont prêtes pour le devis.':'Ajoutez vos premières mesures.'}</small>${btn((first?'Créer mon chantier':'Voir le chantier')+' '+icons[1],first?'newJob()':'openJob(jobs.length-1)','btn')}</div>${tiles}</article></section>
 ${first?`<section class="edit"><b>02 · Relever les cotes</b><p>Entrez la longueur et la largeur. Carnetéo calcule les surfaces.</p><b>03 · Préparer le devis</b><p>Reprenez les mesures et ajustez vos prix avant de générer le PDF.</p></section>`:quick(true)+agendaLive(true)}</div>
 <div>${first?`<h2>Vos prix · ${e(state.trade)}</h2><section><article>${state.details.prices?'Vos prix personnalisés':'Exemples à modifier selon vos tarifs'}</article>${library().slice(0,4).map(x=>'<article><div>'+e(x.name)+'</div><b>'+money(x.rate*100)+' / '+e(x.unit)+'</b></article>').join('')}${btn('Voir les '+library().length+' prix','prices()','link')}</section>`:`<h2>Chantiers en cours <span>${jobs.length}</span></h2>${list(i=>'openJob('+i+')')}<h2>Documents</h2><section>${row(drafts+' devis en brouillon','Voir les PDF','docs()')}</section><h2>À relancer</h2><aside><section>Devis en attente<strong>0</strong></section><section>Impayés<strong>0 €</strong></section></aside><small>Les envois et paiements ne sont pas suivis dans cette version.</small>`}</div></div>`,0)
}

async function resetDemo(){
 if(busy||!confirm('Effacer vos essais et retrouver la démo d’origine ?'))return
 busy=true
 try{const r=await post('/reset',{});if(!r.ok)throw 0;queue=[];await localData('delete').catch(()=>{});await clearFiles();location.hash='#/accueil';location.reload()}
 catch{alert('Remise à zéro impossible. Vérifiez la connexion.')}
 finally{busy=false}
}
const tilesBrand=''
const isLogo=src=>typeof src==='string'&&/^data:image\/(?:png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(src)
function merchantLogo(d=state.details,name=state.name,demo=state.demo){
 const src=isLogo(d.logo)?d.logo:(demo?tilesBrand:'')
 return src?'<img class="merchantLogo" alt="Logo de '+e(name)+'" src="'+src+'">':'<b class="merchantName">'+e(name)+'</b>'
}
function settings(){
 dialog.close()
 linkTo('parametres')
 const d=state.details
 render(title('Paramètres',e(state.name+' · '+state.trade))+
 `<form id="settings"><h2 class="settingsGroup">Mon entreprise</h2><div class="setList">${fold("Logo de l’entreprise",d.logo?"Ajouté sur vos devis et factures":"À afficher sur vos devis et factures","logo")}<section class="orgBlock">
 <div class="orgPreview"><div id="brandSample">${merchantLogo()}</div></div>
 <p>En-tête des devis et factures, à l’écran et en PDF.</p>
 <div class="orgButtons"><button type="button" class="primary" onclick="document.getElementById('logoFile').click()">${icons[4]}${d.logo||state.demo?'Remplacer le logo':'Choisir un logo'}</button>
 <button type="button" class="plain" id="resetLogo" ${!d.logo?'hidden':''}>${state.demo?'Rétablir Tiles Concept':'Retirer le logo'}</button></div>
 <input id="logoFile" type="file" accept="image/png,image/jpeg" hidden>
 <small>PNG ou JPEG · 400 Ko maximum · Proportions conservées</small>
 <p id="fileStatus" role="status"></p></section>
</details>${fold('Mes informations','Nom, téléphone, adresse, SIRET','company')}<section class="orgBlock">${input('Nom de l’entreprise','name',state.name,'text','required maxlength="80"')}<label>Métier<select name="trade">${Object.keys(trades).map(t=>'<option '+(t===state.trade?'selected':'')+'>'+t+'</option>').join('')}</select></label>${input('Téléphone affiché sur vos documents','phone',d.phone||'','tel','maxlength="30" autocomplete="tel"')}${input('E-mail affiché sur vos documents','mail',d.mail||'','email','maxlength="180" placeholder="'+e(state.email)+'"')}${setFields(d,['legal','address','siret','register','vatNumber'])}
 <small>SIRET et adresse sont nécessaires pour valider une facture.</small></section></details>
 ${fold('Assurance et règlement','Décennale, IBAN, conditions, médiateur','shield')}<section class="orgBlock">${setFields(d,['insurance','iban','terms','mediator'])}${input('Délai de paiement de vos factures (jours)','payDays',payDelay(),'number','min="0" max="60" step="1" required')}${input('Validité de vos devis (jours)','validity',d.validity||60,'number','min="1" max="365" step="1" required')}</section></details>
 ${fold('TVA','Régime et taux par défaut','percent')}<section class="orgBlock"> <label>Régime de TVA<select name="regime"><option value="">Je facture la TVA</option><option value="franchise" ${d.regime==='franchise'?'selected':''}>Franchise de TVA (art. 293 B)</option></select></label>
 <label>TVA par défaut<select name="tax">${vatOptions(d.tax??20)}</select></label>
</section></details></div><small class="setNote">Faites vérifier vos mentions par votre comptable. Ces réglages s’appliquent aux devis et aux prochaines factures. Une facture validée garde les informations du jour de sa validation.</small>
 <div class="settingsFoot"><button class="wide" type="submit">${icons[10]}Enregistrer les paramètres</button><span role="status" id="saveStatus"></span></div></form>${accountSections()}`,5)
 const form=$('#settings'),file=$('#logoFile'),ok=form.querySelector('button[type=submit]'),result=$('#saveStatus')
 let logo=d.logo||'',seq=0
 function previewLogo(src,message){
 logo=src;$('#brandSample').innerHTML=merchantLogo({logo});$('#resetLogo').hidden=!src
 $('#fileStatus').textContent=message;result.textContent=''
 }
 form.addEventListener('invalid',ev=>{const f=ev.target.closest('details');if(f)f.open=true},true)
 form.oninput=()=>result.textContent=''
 $('#resetLogo').onclick=()=>{seq++;ok.disabled=false;file.value='';previewLogo('','Modification à enregistrer.')}
 file.onchange=async()=>{
 const f=file.files[0];if(!f)return
 const id=++seq
 ok.disabled=true
 try{
 if(f.size>400000||!['image/png','image/jpeg'].includes(f.type))throw Error()
 const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(f)})
 const image=await photoSource(url)
 if(!image.naturalWidth||!isLogo(url))throw Error()
 if(id===seq&&form.isConnected)previewLogo(url,f.name+' · '+image.naturalWidth+' × '+image.naturalHeight+' px · À enregistrer')
 }catch{if(form.isConnected)$('#fileStatus').textContent='Fichier refusé. Choisissez une image PNG ou JPEG valide de 400 Ko maximum.'}
 finally{if(seq===id){ok.disabled=false;file.value=''}}
 }
 if(settingsDraft){for(const [k,v] of Object.entries(settingsDraft))if(form.elements[k])form.elements[k].value=v;result.textContent='Vos changements ne sont pas encore enregistrés.'}
 form.addEventListener('input',ev=>{if(ev.target.name&&ev.target.type!=='file')(settingsDraft??={})[ev.target.name]=ev.target.value;result.textContent='Changements à enregistrer.'})
 form.onsubmit=async ev=>{
 ev.preventDefault();if(ok.disabled)return
 const data={...state.details,...Object.fromEntries(new FormData(form)),logo}
 data.siret=(data.siret||'').replace(/\s/g,'')
 if(data.regime==='franchise')data.tax='0'
 data.name=data.name.trim();if(!data.name)return alert('Indiquez le nom de votre entreprise.')
 for(const [k,v] of Object.entries({name:state.name,trade:state.trade,phone:'',mail:'',payDays:'30',validity:'60'}))if(state.details[k]===undefined&&data[k]===v)delete data[k]
 if(!confirmOdd(data))return
 if(d.logo&&!logo&&!confirm('Retirer le logo personnalisé des documents ?'))return
 ok.disabled=true
 try{await storeSettings(data,()=>{settingsDraft=null;result.textContent='Paramètres enregistrés.';$('#fileStatus').textContent='';form.querySelector('.orgButtons .primary').innerHTML=icons[4]+(logo||state.demo?'Remplacer le logo':'Choisir un logo')})}
 catch{result.textContent='Enregistrement impossible. Vérifiez la connexion et le stockage local.'}
 finally{ok.disabled=false}
 }
}
function companyInfo(d=state.details){
 return [['legal',''],['address',''],['siret','SIRET '],['register',''],['vatNumber','TVA '],['insurance','Assurance '],['iban','IBAN ']].map(([k,t])=>d[k]?'<small>'+t+e(d[k])+'</small>':'').join('')
}

let version
setInterval(async()=>{
 try{const current=await (await fetch('/version',{cache:'no-store'})).json()
 if(version&&current!==version&&!$('#undos button')&&!busy&&!dialog.open&&!main.querySelector('canvas')&&!main.querySelector('form'))location.reload()
 version??=current
 }catch{}
},ONLINE?300000:2000)


const monthNow=()=>dateKey().slice(0,7)
function shiftMonth(m,n){let [y,k]=m.split('-').map(Number),d=new Date(y,k-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
const labelMonth=(m,short=false)=>new Date(m+'-01T12:00:00').toLocaleDateString('fr-FR',short?{month:'short'}:{month:'long',year:'numeric'})
function movements(){
 const rows=jobs.flatMap((j,i)=>(j.cash||[]).map((v,k)=>({...v,i,k})))

 return rows.sort((a,b)=>b.date.localeCompare(a.date))
}
function stats(rows){
 const paid=rows.filter(v=>v.val>0&&!v.refund&&!v.cancels),inc=sum(rows.filter(v=>!v.refund&&(v.val>0||v.cancels)).map(v=>v.val)),net=sum(rows.map(v=>v.val))
 const refunds=-sum(rows.filter(v=>v.refund).map(v=>v.val))
 return {inc,out:inc-net-refunds,refunds,net,avg:paid.length?money(Math.round(inc/paid.length)):'—'}
}
const monthly=(m,i=-1)=>movements().filter(v=>v.date.startsWith(m)&&(i<0||i===v.i))
function strip(s){return '<div class="cashstrip">'+['Encaissé','Dépensé','Solde du mois'].map((l,i)=>'<div><small>'+l+'</small><b>'+money([s.inc,s.out,s.net][i])+'</b></div>').join('')+'</div>'+(s.refunds?'<article>Remboursé<b>'+money(s.refunds)+'</b></article>':'')}
function finance(m=monthNow(),i=-1){
 if(!/^\d{4}-(0[1-9]|1[012])$/.test(m)||+m.slice(0,4)<1001||m>monthNow())m=monthNow()
 linkTo('finances/'+m+(i<0?'':'/'+(i+1)));const rows=monthly(m,i),s=stats(rows)
 const hist=Array.from({length:6},(_,k)=>{let key=shiftMonth(m,k-5);return {key,...stats(monthly(key,i))}})
 const max=Math.max(1,...hist.flatMap(h=>[h.inc,h.out]))
 const opts=jobs.map((j,k)=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+e(j.client+' · '+j.title)+'</option>').join('')
 const selected=()=>finance($('#period').value,+$('#scope').value)
 render((i<0?'':back(e(jobs[i].title),'openJob('+i+')'))+title('Finances',state.demo?'Démo · Données fictives':'Suivi des règlements et des dépenses',btn(icons[0]+'Ajouter',jobs.length?'cashForm()':'newJob()','pill'))+`
 <div class="filters"><label>Période<input id="period" type="month" min="1001-01" max="${monthNow()}" value="${m}"></label><label>Chantier<select id="scope"><option value="-1">Tous les chantiers</option>${opts}</select></label></div>
 <div class="grid"><div><h2>Flux du mois <span>${labelMonth(m)}</span></h2><section>${strip(s)}<article><div>Encaissement moyen<small>Par versement reçu ce mois</small></div><b>${s.avg}</b></article><article><div>Moyenne mensuelle encaissée<small>6 mois, mois affiché et mois à zéro inclus</small></div><b>${money(Math.round(sum(hist.map(h=>h.inc))/6))}</b></article></section>
 <h2>Évolution sur 6 mois</h2><section class="trend"><small><i></i> Encaissé　<i></i> Dépensé</small>${hist.map(h=>`<button onclick="finance('${h.key}',${i})" title="${money(h.out)} de dépenses"><span>${labelMonth(h.key,true)}</span><div><u style="width:${100*h.inc/max}%"></u><u style="width:${100*h.out/max}%"></u></div><b>${money(h.inc)}</b></button>`).join('')}</section></div>
 <div><h2>Mouvements <span>${rows.length} opération${rows.length>1?'s':''}</span></h2><section>${rows.map((r,n)=>`<article><div><b>${e(r.text)}</b><small>${r.date.split('-').reverse().join('/')} · ${e(jobs[r.i].client)}</small></div><b style="color:${r.val>0?'#007569':'#ae4028'}">${money(r.val)}</b>${r.val<0&&!Core.receipt(r)?btn('HT','expenseHT('+r.i+','+r.k+')','plain') : ''}${r.k===undefined||r.refund||Core.receipt(r)&&!Core.canCancel(jobs[r.i].cash,r)?'':btn(Core.receipt(r)?'Annuler':icons[11],'removeCash('+r.i+','+r.k+')','plain')}</article>`).join('')||'<article>Aucun mouvement enregistré ce mois.</article>'}</section><p class="hint">Le solde correspond aux encaissements moins les dépenses et remboursements enregistrés. Les devis et les impayés sont exclus. Ce montant ne représente pas le bénéfice net.</p>${extraFinance(m,i)}</div></div>${marginReport(i)}`,4)
 $('#period').onchange=$('#scope').onchange=selected
}
function removeCash(i,k){
 const m=$('#period').value,s=+$('#scope').value
 const v=jobs[i].cash[k]
 if(Core.receipt(v)){if(confirm('Annuler cet encaissement de '+money(v.val)+' ? Il reste visible, suivi de son annulation : la loi interdit de l’effacer.'))save(()=>jobs[i].cash.push(Core.cancelOf(v,dateKey())),()=>finance(m,s));return}
 if(confirm('Supprimer ce mouvement ?'))save(()=>jobs[i].cash.splice(k,1),()=>finance(m,s))
}
function cashForm(){
 if(reserved('cash'))return
 const m=$('#period').value,i=+$('#scope').value
 popup('Ajouter un mouvement',`<form id="cash"><label>Chantier<select required name="job">${$('#scope').innerHTML.replace(/<option[^>]*>Tous les chantiers<\/option>/,'<option value="">Choisir un chantier</option>')}</select></label><label>Opération<select name="kind" onchange="this.form.elements.cost.disabled=this.value!==&quot;-1&quot;;this.form.elements.cost.parentElement.hidden=this.value!==&quot;-1&quot;"><option value="1">Encaissement</option><option value="-1">Dépense</option></select></label><label>Catégorie<select name="cat"><option>Autres</option><option>Matériaux</option><option>Transport</option><option>Outillage</option><option>Sous-traitance</option></select></label><label id="cashBill" hidden>Facture réglée<select name="invoice"></select></label>${input('Libellé','text','','text','required maxlength="60" placeholder="Acompte, matériaux…"')}<label hidden>Coût HT (€) · facultatif<input name="cost" disabled type="number" step="0.01" min="0"></label>${input('Montant en euros','val','','text','inputmode="decimal" required')}${input('Date','date',m===monthNow()?dateKey():m+'-01','date','required min="1001-01-01" max="'+dateKey()+'"')}<button class="wide">Enregistrer</button></form>`)
 const cf=$('#cash'),bills=()=>{const j=jobs[cf.elements.job.value],list=cf.elements.kind.value==='1'&&j?j.docs.filter(q=>Core.left(j,q)>0):[];$('#cashBill').hidden=!list.length;cf.elements.invoice.innerHTML='<option value="">Aucune, autre encaissement</option>'+list.map(q=>'<option value="'+e(q.id)+'">'+e(q.id)+' · reste '+money(Core.left(j,q))+'</option>').join('')}
 cf.elements.job.addEventListener('change',bills);cf.elements.kind.addEventListener('change',bills);bills()
 cf.elements.invoice.onchange=ev=>{const j=jobs[cf.elements.job.value],q=j?.docs.find(q=>q.id===ev.target.value);if(q){cf.elements.text.value='Règlement '+q.id;cf.elements.val.value=(Core.left(j,q)/100).toFixed(2).replace('.',',')}}
 $('#cash').onsubmit=ev=>{
 ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target)),val=Math.round(Number(d.val.replace(',','.'))*100)*Number(d.kind)
 if(!/^\d{1,8}([.,]\d{1,2})?$/.test(d.val)||!val||!d.text.trim())return alert('Indiquez un libellé et un montant positif avec deux décimales au maximum.')
 const paid=val>0&&d.invoice?jobs[d.job].docs.find(q=>q.id===d.invoice):null
 if(paid&&val>Core.left(jobs[d.job],paid))return alert('Il reste '+money(Core.left(jobs[d.job],paid))+' à régler sur '+paid.id+'.')
 const costHT=val<0&&d.cost?Math.round(Number(d.cost)*100):null
 if(costHT!=null&&costHT> -val)return alert('Le coût HT dépasse la dépense.')
 save(()=>{if(state.demo)jobs[0].exampleDate??=dateKey();(jobs[d.job].cash??=[]).push({text:d.text,cat:d.cat,date:d.date,val,costHT,...(paid?{invoice:paid.id}:{})})},()=>finance(d.date.slice(0,7),i===+d.job?i:-1))
 }
}
$('nav').insertAdjacentHTML('beforeend','<div tabindex="0" role="button" onclick="finance()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 3v18h18M8 16v-4m5 4V5m5 11V9"/></svg>Finances</div><div class="settingsNav" tabindex="0" role="button" onclick="settings()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M10 2h4l.7 2.6 2 .9 2.4-1.1 2 3.5-1.9 1.9v4.4l1.9 1.9-2 3.5-2.4-1.1-2 .9L14 22h-4l-.7-2.6-2-.9-2.4 1.1-2-3.5 1.9-1.9V9.8L2.9 7.9l2-3.5 2.4 1.1 2-.9Z"/><circle cx="12" cy="12" r="3.5"/></svg>Paramètres</div>')


function moreMenu(){
 const links=[['Clients','Vos clients et leurs chantiers','clients()','<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'],
  ['Bibliothèque de prix','Vos prestations et vos prix','prices()','<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1"/>'],
  ['Finances','Encaissements, dépenses et résultat','finance()','<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>'],
  ['Paramètres','Entreprise, documents et TVA','settings()','<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>'],
  ['Abonnement','Votre formule et vos paiements','subscription()','<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>'],
  ['Mon compte','Connexion et appareils','account()','<circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/>'],
  ['Aide et mentions légales','Contact, conditions et confidentialité','helpCarneteo()','<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>']]
 popup('Plus','<div class="moreList">'+links.map(([name,sub,go,d])=>bubble(name,sub,'dialog.close();'+go,d,name==='Paramètres'?'moreGap':'')).join('')+'</div>')
}
function filters5(tab){
 const defs=[['encaisser','À encaisser','Solde restant'],['retard','Dont en retard','Échéance dépassée'],['attente','Devis en attente','Envoyés aux clients']]
 return '<div class="balances metrics5">'+defs.map(([key,name,detail])=>{
 const amount=sum(entries().filter(x=>matches5(key,x)).map(({j,q})=>key==='attente'?q.total:Core.left(j,q)))
 return '<button aria-pressed="'+(key===tab)+'" class="'+(key==='retard'&&amount?'urgent5':'')+'" onclick="docs(\''+(tab===key?'tous':key)+'\')">'+name+'<b>'+money(amount)+'</b><small>'+(!amount?'Tout est à jour':detail)+'</small></button>'
 }).join('')+'</div>'
}
function matches5(tab,{j,q}){
 switch(tab){
 case 'encaisser':return Core.left(j,q)>0
 case 'retard':return docState(j,q)==='En retard'
 case 'attente':return !q.invoice&&q.status==='Envoyé'
 case 'avoirs':return q.kind==='avoir'
 case 'devis':return !q.invoice
 case 'factures':return !!q.invoice
 default:return true
 }
}
$('nav').insertAdjacentHTML('beforeend','<button class="more5" onclick="moreMenu()"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><circle cx="3" cy="10" r="1.8"/><circle cx="10" cy="10" r="1.8"/><circle cx="17" cy="10" r="1.8"/></svg>Plus</button>')
$('nav').insertAdjacentHTML('beforeend','<button class="publisher8" onclick="aboutCarneteo()">Une application de <b>MR Digital Solutions</b></button>')
const side5=[['Clients','clients()','clients'],['Devis',"docs('devis')",'documents/devis'],['Factures',"docs('factures')",'documents/factures'],['Avoirs',"docs('avoirs')",'documents/avoirs'],['Bibliothèque de prix','prices()','prix'],['Abonnement','subscription()','abonnement'],['Mon compte','account()','compte'],['Aide','helpCarneteo()','aide']]
side5.forEach(([label,go,path],i)=>$('nav').insertAdjacentHTML('beforeend','<button class="side5 side'+i+'" data-path="'+path+'" onclick="'+go+'">'+label+'</button>'))


const plainDate=s=>s.split('-').reverse().join('/')
const afterDays=(n,d=dateKey())=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)}
function formBox(name,content,submit,fn){
 popup(name,'<form id="formBox">'+content+'<button class="wide">'+submit+'</button></form>')
 $('#formBox').onsubmit=ev=>{ev.preventDefault();fn(Object.fromEntries(new FormData(ev.target)))}
}
const options=(items,selected)=>items.map((s,i)=>'<option value="'+i+'" '+(selected===i?'selected':'')+'>'+e(s)+'</option>').join('')
function chooseJob(fn){if(!jobs.length)return newJob();popup('Choisir un chantier',list(i=>'dialog.close();select('+i+');'+fn+'()'))}
function jobForm(i=-1,clientIndex=-1,thenAction=-1){
 const j=jobs[i]||{},c=jobs[clientIndex]||j
 const entry=(k,t,v,req=true)=>input(t,k,v||'','text','maxlength="110" '+(req?'required':''))
 formBox(i<0?'Nouveau chantier':'Modifier le chantier',entry('title','Chantier',j.title)+input('Client','client',c.client||'','text','maxlength="110" required list="clientNames" autocomplete="off"')+clientList()+entry('address','Adresse du chantier',j.address)+
 '<div class="pair">'+input('Téléphone','phone',c.phone||'','tel','maxlength="25" '+phoneRule)+input('E-mail','email',c.email,'email','maxlength="120"')+'</div>'+entry('source','Origine du contact',c.source,false)+customerFields(c)+input('Avancement (%)','percent',j.percent||0,'number','required min="0" max="100"')+'<label class="stopChoice"><input name="stopped" type="checkbox" value="yes" '+(j.stopped?'checked':'')+'><span>Chantier arrêté<small>Décocher pour reprendre au même avancement.</small></span></label>',i<0?'Créer le chantier':'Enregistrer',v=>{
 if(['client','title','address'].some(k=>!v[k].trim()))return alert('Indiquez un chantier, un client et une adresse.')
 v.percent=Number(v.percent);v.stopped=v.stopped==='yes';v.buyerSiren=(v.buyerSiren||'').replace(/\s/g,'');v.buyerAbroad=v.customerType==='abroad'?'oui':'';if(v.buyerAbroad){v.customerType='pro';v.buyerSiren=''}if(v.customerType!=='pro'){v.vatId='';v.buyerSiren=''}
 v.client=v.client.trim()
 const same=i<0&&clientIndex<0?knownClient(v.client):null,link=same&&confirm('« '+same.client+' » est déjà dans vos clients. Rattacher ce chantier à ce client ?')?same:null
 if(link)for(const k of ['phone','email','source','customerType','vatId','buyerSiren','billingAddress','buyerAbroad'])v[k]||=link[k]||''
 const uid=i<0?crypto.randomUUID():j.uid
 save(()=>{if(i<0)jobs.push({...v,uid,clientId:link?(link.clientId??=crypto.randomUUID()):c.clientId||crypto.randomUUID(),notes:[],photos:[],dims:[],docs:[]});else{Object.assign(j,v);if(j.clientId)for(const o of jobs)if(o!==j&&o.clientId===j.clientId)for(const k of ['client','phone','email','source'])o[k]=v[k]||''}},()=>{const target=jobs.findIndex(x=>x.uid===uid);if(thenAction<0)return openJob(target);select(target);if(thenAction<3)sheet();action(thenAction)})
 })
}
let directory6={q:'',order:'az',size:10,page:1,open:null}
function clients(){
 linkTo('clients')
 const groups=new Map(),d=directory6
 const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s.()+-]/g,'')
 jobs.forEach((j,i)=>{
  const key=j.clientId||j.uid||'job-'+i
  if(!groups.has(key))groups.set(key,{key,index:i,ids:[],client:j.client||'',content:[]})
  const g=groups.get(key)
  g.ids.push(i);g.content.push(...[j.client,j.phone,j.email,j.title,j.address,j.source,j.billingAddress].map(fold))
 })
 const all=[...groups.values()]
 render(title('Clients',all.length+' client'+(all.length===1?'':'s')+' · '+jobs.length+' chantier'+(jobs.length===1?'':'s'),btn(icons[0]+'Créer un chantier','newJob()'))+
 '<div class="dirTools"><input id="search" aria-label="Rechercher dans tous les clients" type="search" placeholder="Nom, téléphone, e-mail, chantier ou ville…" value="'+e(d.q)+'"><select id="dirOrder" aria-label="Trier les clients"><option value="az">Nom A – Z</option><option value="za">Nom Z – A</option><option value="count">Plus de chantiers</option></select><select id="dirLimit" aria-label="Clients par page">'+[10,25,50].map(n=>'<option value="'+n+'">'+n+' par page</option>').join('')+'</select></div><section id="dirResults"></section><div id="dirPager"></div>',-1)
 $('#dirLimit').value=String(d.size);$('#dirOrder').value=d.order
 function show(){
  const q=fold(d.q)
  const sorted=all.filter(g=>!q||g.content.some(x=>x.includes(q))).sort((a,b)=>(d.order==='count'?b.ids.length-a.ids.length:0)||(d.order==='za'?-1:1)*a.client.localeCompare(b.client,'fr',{sensitivity:'base',numeric:true}))
  const total=sorted.length,pages=Math.ceil(total/d.size)
  d.page=Math.max(1,Math.min(pages,d.page))
  const from=(d.page-1)*d.size,current=sorted.slice(from,from+d.size)
  const contents=current.map(({index:i,key,ids,client})=>{
   const j=jobs[i],expanded=d.open===key
   const initials=client.trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()
   const phone=String(j.phone||'').replace(/[^\d+]/g,'')
   const info=(phone?'<a href="tel:'+phone+'">'+e(j.phone)+'</a>':'')+(j.email?'<a href="mailto:'+encodeURIComponent(j.email).replace('%40','@')+'">'+e(j.email)+'</a>':'')
   return '<div class="dirItem"><button class="dirRow" aria-expanded="'+expanded+'" data-id="'+i+'"><span class="dirPerson"><i>'+e(initials)+'</i><b>'+e(client)+'</b></span><span class="dirPhone">'+e(j.phone||j.email||'—')+'</span><span class="dirJob">'+e(j.title)+(ids.length>1?' · +'+(ids.length-1):'')+'</span><span class="dirCount">'+ids.length+'<span> chantier'+(ids.length===1?'':'s')+'</span></span><span class="dirArrow" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button>'+
   (expanded?'<div class="dirDetail"><div class="dirActions">'+info+btn('Coordonnées','contact('+i+')','link')+btn(icons[0]+'Autre chantier','jobForm(-1,'+i+')','link')+'</div>'+ids.map(k=>'<button class="dirProject" onclick="openJob('+k+')"><span><b>'+e(jobs[k].title)+'</b><small>'+e(jobs[k].address)+'</small></span>'+badge(jobStatus(jobs[k]))+'</button>').join('')+'</div>':'')+'</div>'
  }).join('')
  $('#dirResults').innerHTML=total?'<div class="dirRow dirHeader"><span>Client</span><span>Contact</span><span>Chantier</span><span>Dossiers</span></div>'+contents:'<article>'+(all.length?'Aucun client trouvé. <button class="link" id="clearDir">Effacer la recherche</button>':'Créez un premier chantier pour ajouter un client.')+'</article>'
  if($('#clearDir'))$('#clearDir').onclick=()=>{$('#search').value='';$('#search').oninput();$('#search').focus()}
  $('#dirPager').innerHTML=total?'<span role="status">'+(from+1)+' – '+(from+current.length)+' sur '+total+'</span>'+(pages>1?'<button aria-label="Page précédente" '+(d.page===1?'disabled':'')+'>‹</button><b>'+d.page+' / '+pages+'</b><button aria-label="Page suivante" '+(d.page===pages?'disabled':'')+'>›</button>':''):''
  $('#dirPager').querySelectorAll('button').forEach((el,k)=>el.onclick=()=>{d.page+=k?1:-1;d.open=null;show();window.scrollTo(0,0)})
  $('#dirResults').querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>{
   const key=all.find(g=>g.index===+el.dataset.id).key
   d.open=d.open===key?null:key;show()
   const selected=$('#dirResults [data-id="'+el.dataset.id+'"]')
   selected.focus({preventScroll:true})
   if(d.open&&selected.getBoundingClientRect().top>innerHeight*.6)selected.scrollIntoView({block:'center'})
  })
 }
 $('#search').oninput=$('#dirLimit').onchange=$('#dirOrder').onchange=()=>{
  Object.assign(d,{q:$('#search').value,order:$('#dirOrder').value,size:Number($('#dirLimit').value),page:1,open:null});show()
 }
 show()
}


function contact(i){
 const c=jobs[i]
 formBox('Coordonnées',input('Client','client',c.client,'text','required')+input('Téléphone','phone',c.phone,'tel',phoneRule)+input('E-mail','email',c.email,'email')+input('Origine du contact','source',c.source),'Enregistrer',v=>!v.client.trim()?alert('Indiquez le nom du client.'):save(()=>jobs.filter(j=>j===c||c.clientId&&j.clientId===c.clientId).forEach(j=>Object.assign(j,v)),clients))
}
function visits(){
 return jobs.flatMap((j,i)=>[...(j.when?[{when:j.when,task:j.task}]:j.time&&state.demo&&!j.visits?[{when:dateKey()+'T'+j.time,task:j.task}]:[]),...(j.visits||[])].map((v,k)=>({...v,i,k}))).sort((a,b)=>a.when.localeCompare(b.when))
}
function visitForm(i=idx,k=-1,date=dateKey()){
 if(!jobs.length)return newJob()
 if(k<0&&reserved('visits'))return
 const j=jobs[i]||jobs[0],v=visits().find(x=>x.i===i&&x.k===k)
 formBox(v?'Modifier le rendez-vous':'Nouveau rendez-vous','<label>Chantier<select name="i" required '+(v?'disabled':'')+'>'+(i<0&&jobs.length>1?'<option value="">Choisir un chantier</option>':'')+options(jobs.map(x=>x.client+' · '+x.title),i)+'</select></label>'+input('Objet','task',v?.task||'Relevé de cotes','text','required maxlength="90"')+input('Date et heure','when',v?.when||date+'T09:00','datetime-local','required')+(v?btn('Retirer ce rendez-vous','event.preventDefault();cancelVisit('+i+','+k+')','link'):''),'Enregistrer',data=>{
 const a=Number(data.i??i)
 if(data.when!==v?.when&&data.when<dateKey()&&!confirm('Cette date est passée. Enregistrer quand même ?'))return
 save(()=>{const h=jobs[a],items=visits().filter(x=>x.i===a).sort((a,b)=>a.k-b.k).map(({task,when,uid})=>({task,when,uid}));items[k<0?items.length:k]={task:data.task,when:data.when,uid:v?.uid};h.visits=items;delete h.when},()=>calendar(data.when.slice(0,10)))
 })
}
function cancelVisit(i,k){if(confirm('Retirer ce rendez-vous ?'))save(()=>{const j=jobs[i];j.visits=visits().filter(v=>v.i===i&&v.k!==k).map(({task,when,uid})=>({task,when,uid}));delete j.when},calendar)}
function calendar(daySelected=dateKey()){
 linkTo('agenda/'+daySelected)
 const m=daySelected.slice(0,7),first=m+'-01',n=(new Date(first+'T12:00:00').getDay()+6)%7,days=new Date(Number(m.slice(0,4)),Number(m.slice(5)),0).getDate(),events=visits()
 const selected=events.filter(x=>x.when.startsWith(daySelected)),today=dateKey()
 const dateText=d=>new Date(d+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})
 const monthEvents=events.filter(v=>v.when.startsWith(m))
 let cells='<span></span>'.repeat(n)
 for(let z=1;z<=days;z++){
 const d=m+'-'+String(z).padStart(2,'0'),amount=monthEvents.filter(v=>v.when.startsWith(d)).length
 cells+=`<button aria-label="${dateText(d)}, ${amount} rendez-vous" aria-pressed="${daySelected===d}" class="${daySelected===d?'picked ':today===d?'current ':''}${amount?'marked':''}" onclick="calendar('${d}')">${z}</button>`
 }
 const visitsToday=selected.map(v=>{
 const j=jobs[v.i]
 return `<div class="visitItem"><button class="visitInfo" aria-label="Modifier le rendez-vous de ${e(v.when.slice(11))} · ${e(v.task)}" onclick="visitForm(${v.i},${v.k})"><time>${e(v.when.slice(11))}</time><span class="visitText"><b>${e(v.task)}</b><span>${e(j.client)} · ${e(j.title)}</span><small>${icons[9]}${e(j.address)}</small></span></button>
 <div class="visitActions">${btn('Ouvrir le chantier '+icons[1],'openJob('+v.i+')','openVisit')}<button class="editVisit" aria-label="Ajouter à mon agenda" title="Ajouter à mon agenda" onclick="addToCalendar(${v.i},${v.k})">${CAL_ICON}</button><button class="editVisit" aria-label="Modifier la visite" title="Modifier la visite" onclick="visitForm(${v.i},${v.k})">${icons[3]}</button></div></div>`
 }).join('')
 render(`<div class="agendaView">${title('Agenda',monthEvents.length+' rendez-vous ce mois-ci',btn(icons[0]+'<span><span class="visitVerb">Ajouter un </span>rendez-vous</span>',"visitForm(0,-1,'"+daySelected+"')"))}
 <div class="agendaGrid"><section class="monthCard"><div class="row"><button aria-label="Mois précédent" onclick="calendar('${shiftMonth(m,-1)}-01')">${icons[2]}</button><b>${labelMonth(m)}</b><button aria-label="Mois suivant" onclick="calendar('${shiftMonth(m,1)}-01')">${icons[2]}</button></div>
 <div class="cal">${['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(x=>'<small>'+x+'</small>').join('')+cells}</div>
 <div class="monthFoot"><small>Jour avec rendez-vous</small>${btn('Aujourd’hui','calendar()','plain')}</div></section>
 <section class="visitList"><div class="visitHeader"><h2>${dateText(daySelected)}</h2><span class="badge">${selected.length} rendez-vous</span></div>
 ${visitsToday||'<article>Aucun rendez-vous prévu ce jour.</article>'}</section></div></div>`,2)
}


function todayList(){
 // Le prochain rendez-vous est mis en avant ; ceux qui sont passés depuis plus d'une heure descendent.
 const limit=dateKey()+'T'+new Date(Date.now()-36e5).toLocaleTimeString('fr-FR',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit'}),early=new Date(Date.now()-36e5).toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'})<dateKey()
 const all=visits().filter(v=>v.when.startsWith(dateKey())),past=v=>!early&&v.when<limit,next=all.filter(v=>!past(v)),done=all.filter(past)
 const line=v=>{const j=jobs[v.i];return [e(v.when.slice(11)+' · '+v.task),e(j.client+' · '+j.address.split(', ').at(-1)),'openJob('+v.i+')']}
 const hero=v=>{const [,sub,open]=line(v);return '<article class="hero guide"><div><time>'+v.when.slice(11)+'</time><strong>'+e(v.task)+'</strong><small>'+sub+'</small>'+btn('Voir le chantier '+icons[1],open,'btn')+'</div>'+tiles+'</article>'}
 return '<h2>Rendez-vous <span>'+(next.length?next.length+' à venir':done.length?'Terminé pour aujourd’hui':'Aucun aujourd’hui')+'</span></h2><section>'+(all.length?(next.length?hero(next[0]):'')+next.slice(1).map(v=>row(...line(v))).join('')+done.map(v=>'<div class="past8">'+row(...line(v))+'</div>').join(''):btn('Planifier un rendez-vous','visitForm(-1)','link'))+'</section>'
}
function overview(){
 if(!state)return welcome()
 if(!jobs.length)return dashboard()
 let active=jobs.map((j,i)=>({j,i})).filter(({j})=>!j.stopped&&j.percent<100&&(!j.prospect||j.percent>0)&&(j.percent>0||!j.docs.length||j.docs.some(q=>q.invoice||q.status==='Accepté'||!q.status||q.status==='Brouillon')))
 render(title('Aujourd’hui',day(),btn(icons[0]+'Ajouter','menu()','pill'))+'<div class="grid"><div>'+todayList()+quick(true)+'</div><div><h2>Chantiers en cours <span>'+active.length+(active.length>1?' actifs':' actif')+'</span></h2><section>'+(active.map(({j,i})=>'<article role="button" tabindex="0" onclick="openJob('+i+')"><div><div class="row"><b>'+e(j.title)+' · '+short(j)+'</b><small>'+j.percent+' %</small></div><progress max="100" value="'+j.percent+'"></progress></div>'+icons[2]+'</article>').join('')||'<article>Aucun chantier en cours</article>')+'</section>'+reminders()+'</div></div>',0)
}
function entries(){return jobs.flatMap((j,i)=>j.docs.map((q,k)=>({q,i,k,j})))}
const paidOn=Core.paidOn
function docState(j,q){
 if(!q.invoice)return q.status||'Brouillon'
 if(q.draft)return 'Brouillon'
 if(q.kind==='avoir')return 'Émis'
 const left=Core.left(j,q),credited=Core.credits(j,q).length>0
 if(left<0)return 'À rembourser'
 if(!left&&(j.cash||[]).some(v=>v.invoice===q.id&&v.refund))return 'Remboursée'
 if(credited&&Core.netOf(j,q)===0)return 'Annulée'
 if(left>0)return q.due<dateKey()?'En retard':'À encaisser'
 return Core.held(j,q)?'Retenue en cours':'Réglée'
}
function reminders(){
 const pending=entries().filter(({q})=>q.status==='Envoyé'),late=entries().filter(({j,q})=>docState(j,q)==='En retard')
 const tile=(a,label,urgent)=>'<section class="'+(urgent&&a.length?'late':'neutral')+'" role="button" tabindex="0" onclick="docs(\''+(urgent?'retard':'attente')+'\')">'+label+'<strong>'+a.length+'</strong><small>'+e(a.map(x=>x.j.client).join(', ')||'Tout est à jour')+'</small></section>'
 return '<h2>À relancer</h2><aside>'+tile(pending,'Devis en attente')+tile(late,'Factures en retard',true)+'</aside>'
}
function documents(j,i){
 return j.docs.map((q,k)=>row(docName(q)+' '+e(q.id)+' · '+money(q.total),e(j.client+' · '+q.date+' · '+docState(j,q)),'manageDoc('+i+','+k+')')).reverse().join('')
}

// Prépare un brouillon calculé par les règles partagées, avec un aperçu du montant.
function prepare(i,name,intro,content,make){
 const j=jobs[i]
 const read=()=>{const d=make(Object.fromEntries(new FormData($('#formBox')))),made=Core.build(j,d);return Object.assign(d,made,{retention:Core.retentionOf(made.total,d.retention)})}
 formBox(name,intro+content+'<output class="billPreview" role="status"></output>','Préparer le brouillon',()=>{
  let d;try{d=read()}catch(err){return alert(err.message)}
  d.history=[{date:d.date,text:'Création du brouillon'}]
  save(()=>jobs[i].docs.push(d),()=>openDoc(d.uid))
 })
 const out=$('.billPreview'),show=()=>{
  const kind=$('#formBox [name=kind]').value;$('#percentBox').hidden=!['acompte','situation','avoir'].includes(kind)
  try{const d=read();out.textContent=money(d.total)+' TTC · '+money(d.ht)+' HT'+(d.retention?' · Net à payer '+money(d.total-d.retention.amount):'')}catch(err){out.textContent=err.message}
 }
 $('#formBox').oninput=show;show()
}
const newBill=(j,o)=>({uid:crypto.randomUUID(),id:draftNumber(),invoice:true,draft:true,status:'Brouillon',date:plainDate(dateKey()),client:j.client,address:j.address,...o})
const percentInput=v=>'<div id="percentBox">'+input('Pourcentage','value',v,'number','min="0.01" max="100" step="0.01" required')+'</div>'
function invoice(i,k){
 if(reserved('docs'))return
 const j=jobs[i],q=j.docs[k],p=Core.progress(j,q)
 if(!['Accepté','Facturé'].includes(q.status))return
 const kinds=p.billed?[['solde','Solde · tout ce qui reste'],['situation','Situation · avancement cumulé des travaux'],['acompte','Acompte · % du devis']]:[['totale','Facture totale'],['acompte','Acompte · % du devis'],['situation','Situation · avancement des travaux']]
 prepare(i,'Créer une facture','<p>'+e(q.id)+' · Reste à facturer '+money(p.rest)+'</p>','<label>Type de facture<select name="kind">'+kinds.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')+'</select></label>'+percentInput(30)+input('Date de la prestation','done',dateKey(),'date','required min="'+afterDays(-3650)+'" max="'+afterDays(366)+'"')+input('Date limite de paiement','due',afterDays(payDelay()),'date','required min="'+dateKey()+'"')+'<label>Retenue de garantie<select name="retention"><option value="0">Aucune</option><option value="5">5 %</option></select></label>',
 d=>newBill(j,{kind:d.kind,quote:q.uid,source:q.id,service:q.service,reverse:Boolean(q.reverse),due:d.due,done:d.done,retention:Number(d.retention),...(['acompte','situation'].includes(d.kind)?{value:Number(d.value)}:{})}))
}
function creditNote(i,k){
 const j=jobs[i],q=j.docs[k]
 prepare(i,'Créer un avoir','<p>Corrige la facture '+e(q.id)+' sans la modifier. 100 % annule tout ce qui reste.</p>','<input type="hidden" name="kind" value="avoir">'+percentInput(100),
 d=>newBill(j,{kind:'avoir',creditOf:q.uid,source:q.id,service:q.service,reverse:Boolean(q.reverse),value:Number(d.value)}))
}
function releaseHeld(i,k){
 const q=jobs[i].docs[k]
 if(confirm('Réclamer la retenue de garantie de '+money(q.retention.amount)+' ?'))save(()=>(jobs[i].released??=[]).push({invoice:q.uid,date:dateKey()}),()=>openDoc(q.uid))
}
function refund(i,k){
 const j=jobs[i],q=j.docs[k],max=-Core.left(j,q),id=crypto.randomUUID()
 if(max<=0)return
 formBox('Enregistrer un remboursement','<p>'+e(q.id)+' · '+money(max)+' à rembourser</p>'+input('Montant remboursé (€)','amount',max/100,'number','min="0.01" step="0.01" required max="'+max/100+'"')+input('Date','date',dateKey(),'date','required max="'+dateKey()+'"')+'<label>Mode de remboursement<select name="method"><option>Virement</option><option>Carte</option><option>Chèque</option><option>Espèces</option></select></label><small>Note uniquement une opération déjà réalisée. Aucun virement ne sera effectué.</small>','Enregistrer',async d=>{
  if(busy||queue.length||offline)return alert('Attendez la synchronisation pour enregistrer un remboursement.')
  busy=true
  try{
   const r=await post('/refund',{...d,uid:q.uid,id,val:Math.round(Number(d.amount)*100)})
   if(!r.ok)return alert('Remboursement refusé. Actualisez la facture et vérifiez le montant.')
   const x=await r.json();state.revision=x.revision;adopt(x.jobs);await remember().catch(()=>{})
   dialog.close();openDoc(q.uid)
  }catch{alert('Connexion interrompue. Vérifiez l’historique avant de réessayer.')}
  finally{busy=false}
 })
}
function marginReport(i){
 return '<div class="profitBlock"><h2>Rentabilité par chantier</h2><p class="hint">Toutes dates · Factures HT, avoirs déduits, moins les dépenses HT saisies. Avant main-d’œuvre et autres charges.</p><div class="profitGrid">'+jobs.map((j,k)=>{
  if(i>=0&&i!==k)return ''
  const expenses=(j.cash||[]).filter(v=>v.val<0&&!Core.receipt(v))
  const missing=expenses.filter(x=>x.costHT==null),hours=sum((j.hours||[]).map(v=>v.h))
  const billed=sum(j.docs.filter(Core.issued).map(q=>q.ht)),cost=sum(expenses.map(x=>x.costHT||0)),margin=billed-cost
  return '<section class="margins"><article><div><b>'+e(j.client)+'</b><small>'+e(j.title)+'</small></div>'+btn('Chantier ↗','openJob('+k+')','link')+'</article><article>Facturé HT<b>'+money(billed)+'</b></article>'+
  (missing.length?missing.map(x=>btn('Préciser le HT · '+e(x.text)+' ('+money(-x.val)+')','expenseHT('+k+','+j.cash.indexOf(x)+')','link')).join(''):'<article>Dépenses HT<b>'+money(cost)+'</b></article><article><b>Marge estimée</b><strong>'+money(margin)+'</strong></article><article>Marge par heure · '+num(hours)+' h<b>'+(hours?money(Math.round(margin/hours)):'Temps à saisir')+'</b></article>')+'</section>'
 }).join('')+'</div></div>'
}
function expenseHT(i,k){
 const v=jobs[i].cash[k],m=$('#period').value,n=+$('#scope').value
 formBox('Dépense · '+e(v.text),input('Montant HT (€)','cost',(v.costHT??-v.val)/100,'number','min="0" step="0.01" required max="'+(-v.val/100)+'"'),'Enregistrer',d=>save(()=>v.costHT=Math.round(Number(d.cost)*100),()=>finance(m,n)))
}

function pay(i,k){
 const j=jobs[i],q=j.docs[k],left=Core.left(j,q)
 formBox('Saisir un règlement',input('Montant reçu (€)','amount',left/100,'number','min="0.01" step="0.01" max="'+left/100+'" required')+input('Date','date',dateKey(),'date','required max="'+dateKey()+'"'),'Enregistrer',d=>{
 const val=Math.round(100*Number(d.amount));if(val<=0||val>left)return
 save(()=>(jobs[i].cash??=[]).push({text:'Règlement '+q.id,invoice:q.id,date:d.date,val}),()=>openDoc(q.uid))
 })
}

function toolsBox(){
 return '<h2>Outils du chantier</h2><section>'+row('Croquis et annotations','Dessiner ou annoter une photo','sketch()')+row('Matériaux et achats','Estimer les quantités et préparer la liste','materials()')+row('Temps passé',num(sum((job.hours||[]).map(x=>x.h)))+' h enregistrées','hours()')+row('Avant / après','Une image à votre logo, prête à publier','studio()')+'</section>'
}
function hours(){
 formBox('Temps de travail',(job.hours||[]).map((x,k)=>'<div class="lineRow"><span>'+plainDate(x.date)+' · '+num(x.h)+' h</span>'+btn(icons[11],'event.preventDefault();dropHour('+k+')','plain')+'</div>').join('')+input('Jour','date',dateKey(),'date','required max="'+dateKey()+'"')+input('Durée (heures)','h','','number','required step="0.01" min="0.01" max="24"'),'Ajouter',d=>save(()=>(job.hours??=[]).push({...d,h:Number(d.h)}),sheet))
}
function materials(){linkTo('chantiers/'+(idx+1)+'/materiaux');

 const t=total(job.dims),items=job.items||[]
 render(back('Chantier','sheet()')+title('Matériaux',e(job.title)+' · '+num(t)+' m²')+`<div class="grid"><section class="edit"><label>Calcul<select id="type"><option>Carrelage</option><option>Peinture</option><option>Conditionnement au m²</option></select></label><div id="variables"></div><output id="result"></output>${btn('Ajouter à la liste','addItem()','wide')}<small>Valeurs indicatives à adapter aux produits et aux découpes.</small></section><div><h2>Liste d’achats</h2><section>${items.map((x,k)=>'<div class="lineRow'+(x.ok?' done':'')+'"><button class="buy" onclick="toggleItem('+k+')"><b>'+(x.ok?'✓ ':'')+e(x.name)+'</b><small>'+(x.ok?'Acheté':'À acheter · toucher quand c’est fait')+'</small></button>'+btn(icons[11],'dropItem('+k+')','plain')+'</div>').join('')}${btn('+ Article libre','freeItem()','link')}</section></div></div>`)
 const fields=[[['Longueur du carreau (cm)',60],['Largeur (cm)',60],['Carreaux par boîte',4],['Pertes (%)',10]],[['Rendement (m²/L)',10],['Couches',2],['Litres par pot',5]],[['Surface par paquet (m²)',2],['Pertes (%)',10]]]
 const calc=()=>{
 let [s,a,b,c,d]=Array.from(document.querySelectorAll('#variables input'),x=>Number(x.value))
 const type=$('#type').selectedIndex
 const ok=[...document.querySelectorAll('#variables input')].every(x=>x.value&&x.validity.valid)
 let n=Math.ceil(s*(100+(d||0))*100/(a*b)-1e-10)
 $('#result').textContent=!ok?'':type===0?n+' carreaux · '+Math.ceil(n/c)+' boîtes':type===1?num(Math.ceil(s*b/a*100)/100)+' L · '+Math.ceil(s*b/a/c-1e-10)+' pots':Math.ceil(s*(1+b/100)/a-1e-10)+' paquets'
 }
 $('#type').onchange=()=>{let type=$('#type').selectedIndex
 $('#variables').innerHTML=[['Surface (m²)',t],...fields[type]].map(([l,x])=>input(l,'v',x,'number','required min="'+(l.includes('Pertes')?0:/Couches|boîte/.test(l)?1:0.0001)+'" step="'+(/Couches|boîte/.test(l)?1:'any')+'"')).join('');calc()}
 $('#variables').oninput=calc;$('#type').selectedIndex=state.trade==='Peintre'?1:0;$('#type').onchange()
}
function addItem(){const value=$('#result').textContent,type=$('#type').selectedIndex,typed=[...document.querySelectorAll('#variables input')].map(x=>x.value);if(!value)return toast('Indiquez une surface et des valeurs positives.');save(()=>(job.items??=[]).push({name:$('#type').value+' · '+value}),()=>{materials();$('#type').selectedIndex=type;$('#type').onchange();document.querySelectorAll('#variables input').forEach((x,n)=>x.value=typed[n]);$('#variables').oninput();toast('Ajouté à la liste')})}
function toggleItem(i){save(()=>job.items[i].ok=!job.items[i].ok,materials)}
function freeItem(){formBox('Article',input('Article et quantité','name','','text','required'),'Ajouter',d=>save(()=>(job.items??=[]).push(d),materials))}
async function photoSource(src){if(isRef(src))try{src=await fileUrl(src)}catch(err){alert('Photo indisponible sans réseau.');throw err}return new Promise((ok,fail)=>{let im=new Image();im.onload=()=>ok(im);im.onerror=fail;im.src=src})}
function imageDownload(c,name){let a=document.createElement('a');a.href=c.toDataURL('image/jpeg',.92);a.download=name+'.jpg';a.click()}
async function sketch(i=-1){
 if(reserved('photos'))return
 linkTo('chantiers/'+(idx+1)+'/croquis'+(i<0?'':'/'+(i+1)));

 dialog.close()
 render(back('Chantier','sheet()')+title('Croquis',e(job.title)+' · Dessin libre ou cote annotée')+`<div class="drawing"><div class="row"><select id="tool"><option>Trait libre</option><option>Droite</option><option>Rectangle</option><option>Texte / cote</option></select><input aria-label="Couleur" id="ink" type="color" value="${i<0?'#0c2442':'#ff5426'}">${btn('Annuler','undoDraw()','plain')}</div><input id="label" placeholder="Texte à placer, ex. 3,50 m" hidden><canvas></canvas>${btn('Enregistrer une copie dans Photos','saveDraw()','wide')}${btn('Télécharger le JPEG',"imageDownload($('canvas'),'Croquis')",'link')}</div>`)
 const c=$('canvas'),ctx=c.getContext('2d'),im=i>=0?await photoSource(job.photos[i]):null
 c.width=1100;c.height=im?Math.round(c.width*im.height/im.width):940
 ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height)
 if(im)ctx.drawImage(im,0,0,c.width,c.height)
 else{ctx.fillStyle='#cedbe5';for(let x=20;x<c.width;x+=36)for(let y=20;y<c.height;y+=36)ctx.fillRect(x,y,3,3)}
 const history=[];let start
 window.undoDraw=()=>{if(history.length)ctx.putImageData(history.pop(),0,0)}
 window.saveDraw=()=>save(()=>job.photos.unshift(c.toDataURL('image/jpeg',.87)),sheet)
 $('#tool').onchange=()=>$('#label').hidden=$('#tool').selectedIndex!==3
 const point=ev=>[ev.offsetX*c.width/c.clientWidth,ev.offsetY*c.height/c.clientHeight]
 c.onpointerdown=ev=>{
 if(start)return
 if($('#tool').selectedIndex===3&&!$('#label').value.trim())return toast('Écrivez d’abord le texte à placer.')
 c.setPointerCapture(ev.pointerId);history.push(ctx.getImageData(0,0,c.width,c.height));if(history.length>8)history.shift()
 ctx.lineWidth=6;ctx.strokeStyle=ctx.fillStyle=$('#ink').value;ctx.lineCap='round'
 start=point(ev);ctx.beginPath();ctx.moveTo(...start)
 if($('#tool').selectedIndex===3){ctx.font='bold 44px Arial';const t=$('#label').value.trim(),w=Math.min(c.width-24,ctx.measureText(t).width);ctx.fillText(t,Math.max(12,Math.min(start[0],c.width-w-12)),Math.max(46,Math.min(start[1],c.height-14)),c.width-24);start=null}
 }
 c.onpointermove=ev=>{
 if(!start)return
 const mode=$('#tool').selectedIndex,[x,y]=point(ev)
 if(mode){ctx.putImageData(history.at(-1),0,0);ctx.beginPath();ctx.moveTo(...start)}
 if(mode===2)ctx.strokeRect(...start,x-start[0],y-start[1]);else{ctx.lineTo(x,y);ctx.stroke()}
 }
 c.onpointerup=c.onpointercancel=()=>start=null
}
function extraFinance(m,i){
 const hist=movements().filter(v=>v.date.startsWith(m)&&(i===-1||i===v.i))
 const cats=new Map()
 for(const v of hist.filter(v=>v.val<0&&!Core.receipt(v))){let name=v.cat||'Autres';cats.set(name,(cats.get(name)||0)-v.val)}
 const s=stats(hist),last=stats(monthly(shiftMonth(m,-12),i)),goal=Number(state.details.goal||0)
 return '<h2>Analyse mensuelle</h2><section><article><div>Encaissé un an plus tôt<small>'+labelMonth(shiftMonth(m,-12))+'</small></div>'+money(last.inc)+'</article>'+
 (i<0&&!state.demo?'<article><div>Objectif mensuel<small>'+(goal?money(goal)+' · '+Math.round(s.inc*100/goal)+' %':'À définir')+'</small></div>'+btn('Modifier','goalForm()','plain')+'</article>':'')+
 [...cats].map(([k,v])=>'<article><div>'+e(k)+'</div>'+money(v)+'</article>').join('')+'</section>'+btn('Exporter les mouvements du mois (CSV)','exportCash()','link')+btn('Exporter les factures de l’année (CSV)','exportBills()','link')+
 (i>=0?btn('Estimer le coût du temps','estimate()','link'):'')
}
function goalForm(){let m=$('#period').value;formBox('Objectif mensuel',input('Encaissements visés (€)','value',Number(state.details.goal||0)/100,'number','min="0" step=".01" required'),'Enregistrer',v=>storeSettings({...state.details,goal:Math.round(Number(v.value)*100)},()=>finance(m)))}
function exportCash(){
 const m=$('#period').value,rows=monthly(m,Number($('#scope').value))
 const safe=x=>'"'+String(x).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"'
 const csv=['Date;Client;Chantier;Libellé;Catégorie;Montant EUR',...rows.map(r=>[r.date,safe(jobs[r.i].client),safe(jobs[r.i].title),safe(r.text),safe(r.cat||''),(r.val/100).toFixed(2).replace('.',',')].join(';'))].join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='Mouvements-'+m+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}


// Photos et mémos : le chantier garde une référence, le fichier est rangé à part sur l'appareil et sur le serveur.
let filesOn=localStorage.ctFiles==='1',filesFull=false,filesLeft=0,spaceFull=false,sendingFiles=null
const FILE_LISTS=['photos','memos'],fileUrls=new Map(),isRef=v=>typeof v==='string'&&/^f:[0-9a-f]{64}$/.test(v),isData=v=>typeof v==='string'&&v.startsWith('data:')
const refsOf=list=>new Set((list||[]).flatMap(j=>FILE_LISTS.flatMap(k=>(j[k]||[]).filter(isRef))))
const fileKey=id=>(state?.space||localStorage.ctSpace||'')+'|'+id
// « files » : les fichiers. « todo » : ceux que le serveur n'a pas encore.
function fileBox(mode,fn){
 return new Promise((ok,fail)=>{
  const r=indexedDB.open('carneteo-files',1);r.onupgradeneeded=()=>{r.result.createObjectStore('files');r.result.createObjectStore('todo')};r.onerror=()=>fail(r.error)
  r.onsuccess=()=>{const db=r.result,tx=db.transaction(['files','todo'],mode),q=fn(tx.objectStore('files'),tx.objectStore('todo'));tx.oncomplete=()=>{db.close();ok(q?.result)};tx.onabort=()=>{db.close();fail(tx.error)}}
 })
}
const clearFiles=()=>fileBox('readwrite',(f,t)=>{f.clear();t.clear()}).catch(()=>{})
const todoFiles=()=>fileBox('readonly',(f,t)=>t.getAllKeys()).then(l=>(l||[]).filter(k=>k.startsWith(fileKey('')))).catch(()=>[])
async function fileId(text){return 'f:'+[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))].map(b=>b.toString(16).padStart(2,'0')).join('')}
// Avant l'enregistrement : une photo ajoutée est mise de côté et remplacée par sa référence.
async function liftFiles(){
 if(!filesOn)return
 const known=new Set(base.flatMap(j=>FILE_LISTS.flatMap(k=>j[k]||[])))
 for(const j of jobs)for(const k of FILE_LISTS)for(const [n,v] of (j[k]||[]).entries())if(isData(v)&&!known.has(v)){
  try{const id=await fileId(v);await fileBox('readwrite',(f,t)=>{f.put({data:v},fileKey(id));t.put(1,fileKey(id))});j[k][n]=id}catch{}
 }
}
// Envoie les fichiers en attente. Faux seulement si le réseau manque : un espace plein ne bloque jamais le reste.
function sendFiles(){return sendingFiles??=sendAll().finally(()=>sendingFiles=null)}
async function sendAll(){
 if(!filesOn)return true
 const want=refsOf(jobs);let left=0,full=false
 for(const key of await todoFiles()){
  const id=key.slice(key.indexOf('|')+1)
  if(!want.has(id)&&undoable.has(id))continue
  if(!want.has(id)){await fileBox('readwrite',(f,t)=>{f.delete(key);t.delete(key)}).catch(()=>{});continue}
  if(full){left++;continue}
  const file=await fileBox('readonly',f=>f.get(key)).catch(()=>null);if(!file?.data)continue
  const r=await post('/file',{id,data:file.data}).catch(()=>null)
  if(!r){filesLeft=left+1;return false}
  if(r.ok){const blob=await (await fetch(file.data)).blob();await fileBox('readwrite',(f,t)=>{f.put({blob},key);t.delete(key)}).catch(()=>{});continue}
  left++;if(r.status===413)full=true;else break
 }
 filesLeft=left;filesFull=full
 return true
}
async function fileBlob(id){
 const key=fileKey(id),mine=await fileBox('readonly',f=>f.get(key)).catch(()=>null)
 if(mine)return mine.blob||(await fetch(mine.data)).blob()
 const r=await fetch(API+'/file/'+id.slice(2),{headers:{authorization:localStorage.ct}});if(!r.ok)throw Error('Photo indisponible')
 const blob=await r.blob();await fileBox('readwrite',f=>{f.put({blob},key)}).catch(()=>{})
 return blob
}
function fileUrl(id){
 if(!fileUrls.has(id)){const p=fileBlob(id).then(b=>URL.createObjectURL(b));p.catch(()=>fileUrls.delete(id));fileUrls.set(id,p)}
 return fileUrls.get(id)
}
const fileSrc=v=>isRef(v)?'data-file="'+v+'"':'src="'+e(v)+'"'
function showFiles(){
 for(const el of document.querySelectorAll('[data-file]:not([data-seen])')){
  el.dataset.seen='1'
  fileUrl(el.dataset.file).then(u=>{el.src=u},()=>{el.classList.add('noFile');el.alt='Photo indisponible sans réseau'})
 }
}
new MutationObserver(showFiles).observe(document.body,{childList:true,subtree:true})
// À l'ouverture : le serveur déplace les anciennes photos s'il ne l'a pas encore fait, puis on garde celles des chantiers en cours pour travailler sans réseau.
async function startFiles(){
 const r=await fetch(API+'/files',{headers:{authorization:localStorage.ct}}).catch(()=>null)
 if(r?.status===404){filesOn=false;delete localStorage.ctFiles;return}
 if(!r?.ok)return
 filesOn=true;localStorage.ctFiles='1'
 await refresh()
 if((await todoFiles()).length){await sendFiles();statusBar()}
 if(navigator.connection?.saveData)return
 const have=new Set(await fileBox('readonly',f=>f.getAllKeys()).catch(()=>[]))
 for(const id of [...refsOf(jobs.filter(j=>!(j.percent>=100)))].slice(0,150)){if(!localStorage.ct||offline)return;if(!have.has(fileKey(id)))await fileBlob(id).catch(()=>{})}
}
async function backup(){
 const r=await fetch(API+'/journal',{headers:{authorization:localStorage.ct}}).catch(()=>null)
 const registre=r?.ok?await r.json():null
 if(!registre&&!confirm('Hors ligne : le registre des encaissements ne sera pas inclus. Exporter quand même ?'))return
 const refs=[...refsOf(jobs)],parts=[JSON.stringify({exporte:new Date().toISOString(),...state,registre}).slice(0,-1)+',"fichiers":{'];let first=true,missing=0
 for(const [n,id] of refs.entries()){
  if(refs.length>5)statusBar('Préparation de l’export · photo '+(n+1)+' sur '+refs.length)
  try{const b=await fileBlob(id),text=await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(b)});parts.push(new Blob([(first?'':',')+JSON.stringify(id)+':'+JSON.stringify(text)]));first=false}catch{missing++}
 }
 parts.push('}}');statusBar()
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(parts,{type:'application/json'}));a.download='Carneteo-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 if(missing)alert(missing+' photo'+(missing>1?'s manquent':' manque')+' dans cet export. Recommencez avec une bonne connexion.')
}
// Adresse e-mail à confirmer.
async function askVerify(){
 const r=await post('/verify',{}).catch(()=>null),d=await r?.json().catch(()=>null)
 if(!r?.ok)return alert(r?.status===429?'Trop de codes demandés. Réessayez dans une heure.':d?.message||'Envoi impossible. Vérifiez la connexion.')
 if(d.verified){state.verified=true;return statusBar()}
 formBox('Confirmer mon e-mail','<p>Un code vient d’être envoyé à <b>'+e(d.email)+'</b>. Pensez aux courriers indésirables.</p>'+input('Code à 8 chiffres','code','','text','required inputmode="numeric" autocomplete="one-time-code" maxlength="12"')+'<button type="button" class="link" onclick="fixMail()">Ce n’est pas la bonne adresse</button>','Confirmer',async v=>{
  const r=await post('/verify',{code:v.code}).catch(()=>null)
  if(!r?.ok)return alert((await r?.json().catch(()=>null))?.message||'Vérification impossible. Réessayez.')
  state.verified=true;remember().catch(()=>{});dialog.close();statusBar()
 })
}
function fixMail(){
 dialog.close()
 formBox('Corriger mon e-mail',input('E-mail','email',state.email,'email','required maxlength="180"'),'Envoyer un code',async v=>{
  const r=await post('/verify',{email:v.email}).catch(()=>null),d=await r?.json().catch(()=>null)
  if(!r?.ok)return alert(r?.status===429?'Trop de codes demandés. Réessayez dans une heure.':d?.message||'Modification impossible. Vérifiez la connexion.')
  state.email=d.email;dialog.close();askVerify()
 })
}
// Rappels en haut d'un devis ou d'une facture : régime de TVA jamais choisi, décennale absente.
function docHints(){
 if(state.demo)return ''
 const d=state.details,box=(t,s,a)=>'<section class="docHint"><b>'+t+'</b><small>'+s+'</small><div>'+a.map(([l,f])=>'<button type="button" class="link" onclick="'+f+'">'+l+'</button>').join('')+'</div></section>'
 return (Object.hasOwn(d,'regime')?'':box('Facturez-vous la TVA ?','Les lignes sont à '+num(Number(d.tax??20))+' % tant que vous n’avez pas répondu. En micro-entreprise, la TVA n’est souvent pas facturée.',[['Oui, je la facture',"setRegime('')"],['Non, je ne la facture pas',"setRegime('franchise')"]]))+
 (d.insurance||d.insuranceOff?'':box('Assurance décennale','Elle n’apparaît pas encore sur vos documents. Indiquez-la si vos travaux y sont soumis.',[['Ajouter mon assurance','setInsurance()'],['Je ne suis pas concerné','noInsurance()']]))
}
const drawHints=()=>{const el=$('#hints');if(el)el.innerHTML=docHints()}
function setInsurance(){formBox('Assurance décennale',input('Assureur, numéro de contrat, zone couverte','insurance','','text','required maxlength="200"'),'Enregistrer',v=>storeSettings({...state.details,insurance:v.insurance.trim()},drawHints))}
function noInsurance(){storeSettings({...state.details,insuranceOff:'1'},drawHints)}

// Chaque modification part dans une file conservée sur l'appareil, puis vers le serveur.
let dirtyPeer=false
window.addEventListener('storage',e=>{if(e.key==='ctChanges')dirtyPeer=true})
let queue=[],base=[],offline=false,expired=false
// Une transaction par espace. Un onglet ne peut retirer que les lots confirmés par le serveur.
async function localData(method,data,added,acked=[]){
 const space=state?.space||localStorage.ctSpace,id='space-'+space
 return new Promise((ok,fail)=>{
 const r=indexedDB.open('carneteo-field',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('spaces')
 r.onerror=()=>fail(r.error)
 r.onsuccess=()=>{
  const db=r.result,tx=db.transaction('spaces','readwrite'),store=tx.objectStore('spaces')
  const q=store.get(id)
  let result
  q.onsuccess=()=>{
   const old=q.result
   if(method==='get'){result=old;return}
   if(method==='delete'){store.delete(id);return}
   const previous=old?.queue||[],removed=new Set(acked)
   const pending=previous.filter(b=>!removed.has(b.id))
   const newer=old&&old.state.revision>data.state.revision
   const options={uid:()=>crypto.randomUUID(),today:plainDate(dateKey())}
   if(added){
    if(old&&(newer||previous.length||old.state.revision===data.state.revision)){
     if(!previous.some(b=>b.id===added.id))Core.apply(old.state.jobs,added.ops,options)
     result={state:old.state,queue:[...pending,added]}
    }else result=data
   }else if(newer||old&&previous.length&&!acked.length&&old.state.revision===data.state.revision){
    result={state:old.state,queue:pending}
    if(!newer)result.state.details=data.state.details
   }else{
    result={state:data.state,queue:pending}
    for(const b of pending)Core.apply(result.state.jobs,b.ops,options)
   }
   store.put(result,id)
  }
  tx.oncomplete=()=>{ok(result);db.close()};tx.onabort=()=>{fail(tx.error);db.close()}
 }
 })
}

function statusBar(message){
 const todo=(jobs||[]).findIndex(j=>j.conflicts?.length)
 let el=$('#sync')
 if(!el){el=document.createElement('div');el.id='sync';main.before(el)}
 el.textContent=message||(expired?'Session expirée · Vos modifications sont conservées sur cet appareil. ':offline?'Hors ligne · '+(queue.length?'Modifications conservées sur cet appareil. Envoi à la reconnexion.':'Copie locale de vos dossiers.'):spaceFull?'Espace plein : vos derniers changements restent sur cet appareil. Écrivez à contact@mrdigitalsolutions.fr. ':filesFull?'Espace photos plein : '+filesLeft+' photo'+(filesLeft>1?'s ou mémos restent':' ou mémo reste')+' seulement sur cet appareil. Supprimez des photos anciennes. ':todo>=0?'Une information a été modifiée sur deux appareils. ':isFree()&&!state.access.left?'Version gratuite : vos '+state.access.max+' documents du mois sont utilisés. ':state?.access?.state==='late'?'Votre paiement n’a pas abouti. ':state?.access?.state==='trial'&&daysLeft(state.access.until)<=7?'Votre essai se termine dans '+daysLeft(state.access.until)+' jour'+(daysLeft(state.access.until)>1?'s':'')+'. ':state?.verified===false?'Confirmez votre e-mail pour recevoir vos rappels. ':'')
 const mailOnly=!message&&el.textContent.startsWith('Confirmez votre e-mail'),told=spaceFull||filesFull
 el.hidden=!el.textContent
 if(!message&&expired)el.insertAdjacentHTML('beforeend',btn('Me reconnecter','signAgain()','link'))
 else if(mailOnly)el.insertAdjacentHTML('beforeend',btn('Confirmer','askVerify()','link'))
 else if(!message&&!offline&&!told&&todo<0&&!el.hidden)el.insertAdjacentHTML('beforeend',btn(state.access.state==='late'?'Mettre à jour ma carte':'Voir les formules','subscription()','link'))
 else if(!message&&!offline&&!told&&todo>=0)el.insertAdjacentHTML('beforeend',btn('Vérifier','openJob('+todo+')','link'))
}
function signAgain(){localStorage.removeItem('ct');location.hash='#/connexion';location.reload()}
async function remember(added,acked){return localData('put',structuredClone({state,queue}),added,acked)}
// Reprend le dossier du serveur en gardant l'écran et le document ouverts.
function adopt(remote){
 const [page,id]=location.hash.slice(2).split('/'),doc=['devis','factures'].includes(page)?entries().find(x=>x.q.id===id&&Boolean(x.q.invoice)===(page==='factures'))?.q.uid:null
 const current=job?.uid
 state.jobs=jobs=Core.arrange(jobs,remote);base=structuredClone(jobs)
 const n=jobs.findIndex(j=>j.uid===current);if(n>=0)idx=n;job=jobs[idx]
 const now=doc&&entries().find(x=>x.q.uid===doc)?.q
 if(now&&now.id!==id)history.replaceState(null,'',location.hash.replace('/'+id,'/'+now.id))
}
// Vrai si le serveur a renvoyé une version différente.
async function flush(){
 if(!queue.length)return false
 if(!await sendFiles()){offline=true;statusBar();return false}
 let r
 try{r=await post('/sync',{revision:state.revision,batches:queue},20000)}catch{}
 if(!r||r.status>=500){offline=true;statusBar();return false}
 offline=false
 if(r.status===401){expired=true;statusBar();return false}

 spaceFull=r.status===413
 if(!r.ok)statusBar()
 if(!r.ok)throw Error(spaceFull?'Votre espace est plein. Vos derniers changements restent sur cet appareil. Écrivez à contact@mrdigitalsolutions.fr.':'Enregistrement refusé par le serveur.')
 const d=await r.json().catch(()=>null)
 if(!d){offline=true;statusBar();return false}
 const acked=queue.map(b=>b.id)
 queue=[];state.revision=d.revision;setAccess(d.access);if(d.jobs)adopt(d.jobs)
 const latest=await remember(null,acked).catch(()=>null)
 if(latest&&(latest.queue.length||latest.state.revision>d.revision)){queue=latest.queue;state.revision=latest.state.revision;adopt(latest.state.jobs)}
 if(filesLeft)await sendFiles()
 statusBar()
 return Boolean(d.jobs)
}
async function persist(){
 await liftFiles()
 Core.stamp(jobs,()=>crypto.randomUUID())
 const ops=Core.diff(base,jobs);if(!ops.length)return
 const stop=overFree(ops);if(stop)throw Object.assign(Error(FREE[stop][0]),{free:stop})
 const before=base,lot={id:crypto.randomUUID(),ops}
 const undo=async()=>{queue=queue.filter(x=>x!==lot);base=before;state.jobs=structuredClone(before);await remember(null,[lot.id]).catch(()=>{})}
 if(isFree())state.access.left-=newDocs(ops)
 queue.push(lot);base=structuredClone(jobs)
 const cached=await remember(lot).catch(()=>null),kept=!!cached
 if(cached){try{localStorage.ctChanges=lot.id}catch{}queue=cached.queue;if(cached.state.revision>=state.revision){state.revision=cached.state.revision;adopt(cached.state.jobs)}}
 try{await flush()}catch(err){await undo();throw err}
 if(queue.length&&!kept){await undo();throw Error('Hors ligne et stockage de l’appareil indisponible : modification non enregistrée.')}
}
// Envoie ce qui attend et récupère les changements des autres appareils, jamais pendant une saisie.
async function refresh(){
 if(busy||expired||!state||!routeReady||document.hidden||typing()||$('#undos button'))return
 busy=true
 let changed=false
 try{
  if(!queue.length&&dirtyPeer){
   dirtyPeer=false;const cached=await localData('get').catch(()=>null)
   if(cached?.queue.length){queue=cached.queue;state.revision=cached.state.revision;adopt(cached.state.jobs);changed=true}
  }
  if(!queue.length&&filesLeft&&Date.now()-(refresh.files||0)>300000){refresh.files=Date.now();await sendFiles();statusBar()}
  if(queue.length)changed=await flush()||changed
  else{
   const get=url=>fetch(API+url,{headers:{authorization:localStorage.ct},signal:AbortSignal.timeout(20000)}),was=offline
   const r=await get('/rev').catch(()=>null)
   if(!r||r.status>=500)offline=true
   else if(r.status===401){offline=false;expired=true}
   else{
    offline=false
    const rev=await r.json(),mode=state.access?.state;setAccess(rev.access);if(mode!==state.access?.state){await remember().catch(()=>{});statusBar()}
     if(rev.revision!==state.revision||rev.settingsVersion!==state.settingsVersion){
     const full=await get('/data')
     if(full.ok&&!typing()&&!saveWaits){const d=await full.json();state.revision=d.revision;state.settingsVersion=d.settingsVersion;state.details=d.details;adopt(d.jobs);await remember().catch(()=>{});changed=true}
    }
   }
   if(was!==offline||expired||changed)statusBar()
  }
 }catch{}
 finally{busy=false}
 if(changed&&!typing())dispatch()
}
setInterval(refresh,8000)
window.addEventListener('online',refresh)
document.addEventListener('visibilitychange',refresh)
// L'application était à l'adresse de la vitrine : au premier passage, reprendre la connexion et les dossiers de cet appareil.
const OLD_SITE='https://carneteo.mrdigitalsolutions.fr'
let oldFrame=null
function oldSite(ask){
 if(location.hostname!=='app.carneteo.mrdigitalsolutions.fr')return Promise.resolve(null)
 oldFrame??=new Promise(ok=>{const f=document.createElement('iframe');f.hidden=true;f.title='Ancienne adresse';f.onload=()=>ok(f);f.src=OLD_SITE+'/passage.html';document.body.append(f)})
 return new Promise(ok=>{
  const end=v=>{removeEventListener('message',hear);clearTimeout(timer);ok(v)}
  const hear=e=>{if(e.origin===OLD_SITE&&e.data?.carneteo===ask)end(e.data.failed?null:e.data)}
  const timer=setTimeout(()=>end(null),5000)
  addEventListener('message',hear)
  oldFrame.then(f=>f.contentWindow.postMessage({ask},OLD_SITE))
 })
}
async function moveIn(){
 if(localStorage.ctMoved||!navigator.onLine)return
 const old=await oldSite('take');if(!old)return
 try{
  if(old.list.length)await new Promise((ok,fail)=>{const r=indexedDB.open('carneteo-field',1);r.onupgradeneeded=()=>r.result.createObjectStore('spaces');r.onerror=()=>fail(r.error);r.onsuccess=()=>{const db=r.result,tx=db.transaction('spaces','readwrite'),s=tx.objectStore('spaces');for(const [k,v] of old.list){const q=s.get(k);q.onsuccess=()=>{if(!q.result)s.put(v,k)}}tx.oncomplete=()=>{db.close();ok()};tx.onabort=()=>{db.close();fail(tx.error)}}})
  if(old.space)localStorage.ctSpace=old.space
  localStorage.ctMoved='1'
  if(old.ct)localStorage.ct=old.ct
 }catch{return}
 if(old.ct||old.list.length)await oldSite('done')
}

async function loadSpace(){
 if(!localStorage.ct)await moveIn()
 if(!localStorage.ct){routeReady=true;return welcome(location.hash&&location.hash!=='#/inscription'?'login':'signup')}
 if(!main.children.length)main.innerHTML='<p class="loading" role="status">Chargement de votre espace…</p>'
 const early=await localData('get').catch(()=>null),r=await fetch(API+'/data',{headers:{authorization:localStorage.ct},...(early?{signal:AbortSignal.timeout(8000)}:{})}).catch(()=>null)
 if(r?.status===401){routeReady=true;localStorage.removeItem('ct');return welcome('login')}
 const server=r?.ok?await r.json():null
 if(server)localStorage.ctSpace=server.space
 const saved=await localData('get').catch(()=>null)
 if(!server&&!saved)throw Error('Serveur inaccessible')
 offline=!server;expired=false;queue=saved?.queue||[]
 state=server||saved.state
 trialBadge()
 if(queue.length){state.jobs=saved.state.jobs;state.revision=saved.state.revision}
 jobs=state.jobs;base=structuredClone(jobs)
 if(server&&state.space==='tiles'&&localStorage['ct.tiles.preview']){
  if(!Object.keys(state.details).length)try{const d=JSON.parse(localStorage['ct.tiles.preview']);if((await post('/settings',{details:d,version:0})).ok){state.details=d;state.settingsVersion=1}}catch{}
  localStorage.removeItem('ct.tiles.preview')
 }
 if(server&&!queue.length)await remember().catch(()=>{})
 document.body.className='';$('#company').textContent=state.name+(state.demo?' · Démo':'')
 $('.user').textContent=state.demo?'RC':state.name.slice(0,2).toUpperCase()
 routeReady=true;statusBar();dispatch();if(server)setTimeout(startFiles,10)
}
async function logout(){
 if(queue.length||busy||(await localData('get').catch(()=>null))?.queue.length)return alert('Attendez la synchronisation avant de quitter.')
 const waiting=(await todoFiles()).length;if(waiting&&!confirm(waiting+' photo'+(waiting>1?'s ou mémos ne sont':' ou mémo n’est')+' que sur cet appareil et sera perdu si vous vous déconnectez. Continuer ?'))return
 try{await post('/logout',{})}catch{return alert('Reconnectez-vous au serveur pour quitter.')}
 await localData('delete').catch(()=>{});await clearFiles();localStorage.removeItem('ct');dropDraft();sessionStorage.removeItem('ct');history.replaceState(null,'','/');location.reload()
}


function docText(i,k){
 const j=jobs[i],q=j.docs[k]
 popup('Préparer une relance','<p>Message à vérifier et à envoyer vous-même.</p><textarea rows="7">'+e('Bonjour '+j.client+',\n'+(q.invoice?'Je vous contacte pour la facture '+q.id+' dont le solde restant est de '+money(Core.left(j,q))+' (échéance du '+plainDate(q.due)+').':'Avez-vous pu consulter le devis '+q.id+' pour '+j.title+' ? Je reste disponible pour vos questions.')+'\nMerci,\n'+state.name)+'</textarea>'+btn('Copier le message','copyReminder('+i+','+k+')','wide'))
}
function signature(i,k){
 const q=jobs[i].docs[k]
 popup('Signature du client','<p>'+e(q.id)+' · '+money(q.total)+' TTC</p><p>Bon pour accord · Tracer la signature ici</p><canvas width="640" height="270"></canvas>'+btn('Effacer','signature('+i+','+k+')','link')+btn('Enregistrer l’accord','signNow()','wide'))
 const c=$('dialog canvas'),ctx=c.getContext('2d')
 let down=false,ink=false;ctx.strokeStyle='#0c2442';ctx.lineWidth=3
 c.onpointerdown=v=>{down=true;ctx.beginPath();ctx.moveTo(v.offsetX*640/c.clientWidth,v.offsetY*270/c.clientHeight)}
 c.onpointermove=v=>{if(down){ink=true;ctx.lineTo(v.offsetX*640/c.clientWidth,v.offsetY*270/c.clientHeight);ctx.stroke()}}
 c.onpointerup=c.onpointercancel=c.onpointerleave=()=>down=false
 window.signNow=()=>{if(!ink)return alert('Tracez la signature.');save(()=>{q.sign=c.toDataURL();q.by=signedBy();q.status='Accepté';q.agreed=plainDate(dateKey());record(q,'Signature du client')},()=>{manageDoc(i,k)})}
}
function recordNote(index=-1){
 if(reserved('photos'))return
 if(!navigator.mediaDevices||!window.MediaRecorder)return alert('Microphone non disponible dans ce navigateur.')
 popup('Mémo vocal','<p>Le son sera conservé avec le chantier, sans transcription.</p>'+btn('Démarrer','startMic()','wide'))
 const target=job,dialogButton=$('dialog .wide')
 window.startMic=async()=>{
 let stream
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!dialog.open||!dialogButton.isConnected){stream.getTracks().forEach(t=>t.stop());return}
 const rec=new MediaRecorder(stream),parts=[];let keep=false
 const stop=()=>{dirtyBox=false;$('.recTime')?.remove();dialogButton.disabled=true;if(rec.state!=='inactive')rec.stop();stream.getTracks().forEach(t=>t.stop())}
 rec.ondataavailable=ev=>parts.push(ev.data)
 rec.onstop=()=>{clearTimeout(timer);if(!keep)return;const reader=new FileReader()
 reader.onload=()=>{
 if(!dialog.open||!dialogButton.isConnected||job!==target)return
 if(index>=0&&!confirm('Remplacer cet enregistrement ?')){dialog.close();return}
 save(()=>{if(index<0)(target.memos??=[]).push(reader.result);else target.memos[index]=reader.result},sheet)
 }
 reader.readAsDataURL(new Blob(parts,{type:rec.mimeType}))}
 rec.start();dirtyBox=true;dialogButton.insertAdjacentHTML('beforebegin','<p class="recTime" role="timer"><i></i><span>0:00</span></p>');const began=Date.now(),clock=setInterval(()=>{const el=$('.recTime span');if(!el)return clearInterval(clock);const t=Math.min(60,Math.floor((Date.now()-began)/1000));el.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')},250);const timer=setTimeout(()=>{if(rec.state!=='inactive'){keep=true;stop()}},60000)
 dialog.addEventListener('close',stop,{once:true})
 $('dialog .wide').textContent='Arrêter et sauvegarder · 60 s maximum'
 $('dialog .wide').onclick=()=>{keep=true;stop()}
 }catch{stream?.getTracks().forEach(t=>t.stop());alert('Accès au microphone indisponible.')}
 }
}
function estimate(){
 const j=jobs[Number($('#scope').value)],h=sum((j.hours||[]).map(x=>x.h)),s=stats(movements().filter(v=>v.i===jobs.indexOf(j)))
 formBox('Estimer le coût du temps','<p>'+e(j.client)+' · '+num(h)+' h sur ce chantier</p>'+input('Coût d’une heure (€)','rate','','number','step=".01" min="0" required')+'<small>Estimation sur toutes les dates. Évitez de compter deux fois une dépense déjà saisie.</small>','Calculer',d=>popup('Solde après coût du temps','<p>Solde de trésorerie · '+money(s.net)+'</p><p>Temps estimé · '+money(Math.round(d.rate*h*100))+'</p><strong>'+money(s.net-Math.round(d.rate*h*100))+'</strong><small>Estimation avant les autres charges et taxes.</small>'))
}

const LABELS={title:'Nom du chantier',client:'Client',address:'Adresse',phone:'Téléphone',email:'E-mail',source:'Origine du contact',stopped:'Chantier arrêté',percent:'Avancement (%)',vatId:'N° de TVA',customerType:'Type de client',buyerSiren:'SIREN',buyerAbroad:'Client hors de France',billingAddress:'Adresse de facturation',name:'Désignation',l:'Longueur',w:'Largeur',task:'Objet du rendez-vous',when:'Date du rendez-vous',h:'Heures',val:'Montant',text:'Libellé',date:'Date',ok:'Achat'}
const shown=(f,v)=>v==null||v===''?'vide':f==='val'?money(v):f==='ok'?(v?'acheté':'à acheter'):f==='when'?plainDate(v.slice(0,10))+' '+v.slice(11):typeof v==='object'?'autre version':String(v)
function conflictBox(j){
 return (j.conflicts||[]).length?'<section class="edit conflicts" role="status"><b>Modifié sur deux appareils</b><p>Les deux valeurs sont conservées. Choisissez la bonne.</p>'+j.conflicts.map((c,n)=>'<div class="conflict"><small>'+e(LABELS[c.field]||c.field)+'</small>'+btn('Garder « '+e(shown(c.field,c.kept))+' »','settle('+n+',false)','secondary')+btn('Reprendre « '+e(shown(c.field,c.other))+' »','settle('+n+',true)','secondary')+'</div>').join('')+'</section>':''
}
function settle(n,other){
 save(()=>{
  const c=job.conflicts[n],target=c.list?(job[c.list]||[]).find(x=>x.uid===c.item):job
  if(other&&target){if(c.other==null)delete target[c.field];else target[c.field]=c.other}
  job.conflicts.splice(n,1)
 },()=>{statusBar();sheet()})
}
const jobStatus=j=>j.stopped?'Arrêté':j.percent>=100?'Terminé':j.percent>0?'En cours':'À démarrer'
const badge=t=>{
 const phase=t==='Arrêté'?'stopped':t==='À démarrer'?'planned':t==='En cours'?'underway':t==='Terminé'?'finished':''
 const tone=phase|| (t==='En retard'?'urgent':['Accepté','Réglée'].includes(t)?'good':'')
 return '<span class="badge '+tone+'">'+(phase?'<i aria-hidden="true"></i>':'')+e(t)+'</span>'
}
function sheet(){
 linkTo('chantiers/'+(idx+1))
 const j=job,phone=(j.phone||'').replace(/[^+0-9]/g,'')
 render(back('Chantiers','allJobs()')+title(e(j.title),e(j.client),btn(icons[3]+'Modifier','jobForm(idx)'))+conflictBox(j)+`
 <div class="grid"><div><section class="edit jobcard"><div class="row">${badge(jobStatus(j))}<b>${j.percent} %</b></div>
 <progress max="100" value="${j.percent}"></progress><p>${e(j.address)}</p>
 <div class="contactbar">${phone?'<a href="tel:'+phone+'">'+e(j.phone)+'</a>':btn('Ajouter le téléphone','jobForm(idx)','plain')}<a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(j.address)}">Itinéraire ↗</a></div>
 <div class="actions">${btn('Rendez-vous','visitForm(idx)','secondary')}${btn('Finances','finance(monthNow(),idx)','secondary')}</div></section>
 ${quick(false)}<h2>Notes <span>${j.notes.length}</span></h2><section>${j.notes.map((n,k)=>'<article class="editableNote"><div class="note">'+e(n)+'</div>'+editButtons('notes',k)+'</article>').join('')||'<article>Aucune note</article>'}${btn('Mémo vocal','recordNote()','link')}${(j.memos||[]).map((x,k)=>'<article class="editableMemo"><audio controls style="width:100%" '+fileSrc(x)+'></audio>'+editButtons('memos',k)+'</article>').join('')}</section>
 <h2>Photos <span>${j.photos.length}</span></h2><section>${j.photos.length?'<div class="pics">'+j.photos.map((src,i)=>'<button onclick="preview('+i+')"><img alt="Photo du chantier" '+fileSrc(src)+'></button>').join('')+'</div>':'<article>Aucune photo</article>'}</section></div>
 <div><h2>Cotes <span>${num(total(j.dims))} m²</span></h2><section>${j.dims.map(d=>row(e(d.name),num(d.l)+' × '+num(d.w)+' m · '+num(area(d))+' m²','measure()')).join('')||'<article>Aucune surface relevée</article>'}</section>
 <h2>Documents</h2><section>${documents(j,idx)||'<article>Aucun document</article>'}</section>${toolsBox()}</div></div>`)
}
function allJobs(){registry(false)}
function docs(tab="tous"){registry(true,tab)}
function registry(isDoc,tab='tous'){
 if(!['tous','devis','factures','encaisser','retard','attente','avoirs'].includes(tab))tab='tous'
 linkTo(isDoc?'documents'+(tab==='tous'?'':'/'+tab):'chantiers')
 const data=isDoc?entries().filter(x=>matches5(tab,x)).map(({q,j,i,k})=>({name:docName(q)+' '+q.id,client:j.client,detail:j.title,status:docState(j,q),sum:q.total,sub:q.date,open:'manageDoc('+i+','+k+')'})):
 jobs.map((j,i)=>({name:j.title,client:j.client,detail:j.address,status:jobStatus(j),sub:j.percent+' %',sum:sum(j.docs.filter(x=>x.invoice&&!x.draft).map(x=>x.total)),open:'openJob('+i+')'}))
 const headers=[isDoc?'Document':'Chantier','Client',isDoc?'Chantier':'Adresse',isDoc?'Émis le':'Avancement','Statut',isDoc?'Total TTC':'Facturé TTC']
 render(title(isDoc?'Documents':'Chantiers',isDoc?'Devis et factures':jobs.length+' dossiers',isDoc?creationTabs():btn(icons[0]+'Créer un chantier','newJob()'))+(isDoc?docHeading(tab):'')+
 '<div class="controls"><input type="search" aria-label="Recherche" placeholder="Rechercher…" id="query"><select id="filter" aria-label="Statut"><option value="">Tous les statuts</option>'+[...new Set(data.map(r=>r.status))].map(s=>'<option>'+e(s)+'</option>').join('')+'</select><select id="sort" aria-label="Tri"><option value="">Trier par…</option>'+headers.map((h,n)=>'<option value="'+n+'">'+h+' ↑</option><option value="-'+(n+1)+'">'+h+' ↓</option>').join('')+'</select>'+(isDoc?'':btn('Répertoire clients','clients()','plain'))+'</div><section id="registry"></section>',isDoc?3:1)
 function draw(){
 const search=searchText($('#query').value).split(' ').filter(Boolean),filter=$('#filter').value,key=$('#sort').value,n=Number(key),k=n<0?-n-1:n
 const parts=r=>[r.name,r.client,r.detail,r.sub,r.status,r.sum]
 const rows=data.filter(r=>(!filter||r.status===filter)&&(t=>search.every(w=>t.includes(w)))(searchText([...parts(r),money(r.sum)].join(' '))))
 const value=r=>k===3&&isDoc?r.sub.split('/').reverse().map(v=>v.padStart(2,'0')).join(''):parts(r)[k]
 if(key!=='')rows.sort((a,b)=>(n<0?-1:1)*(k===5?value(a)-value(b):String(value(a)).localeCompare(String(value(b)),'fr',{numeric:true})))
 $('#registry').innerHTML='<div class="regrow headings">'+headers.map(h=>'<span>'+h+'</span>').join('')+'</div>'+ (rows.map(r=>'<button class="regrow" onclick="'+r.open+'"><b>'+e(r.name)+'</b><span>'+e(r.client)+'</span><span>'+e(r.detail)+'</span><span>'+e(r.sub)+'</span><span>'+badge(r.status)+'</span><b>'+money(r.sum)+'</b></button>').join('')||(data.length?'<article>Aucun résultat</article>':'<article class="none8"><div><b>'+(isDoc?'Aucun document pour le moment':'Aucun chantier pour le moment')+'</b><small>'+(isDoc?'Vos devis et factures apparaîtront ici.':'Créez votre premier chantier avec le bouton ci-dessus.')+'</small></div></article>'))
 }
 if(isDoc)$('#sort').value='-4'
 $('#query').oninput=$('#filter').onchange=$('#sort').onchange=draw;draw()
}

const editable=q=>!q.invoice&&!q.sign&&!q.ref&&!jobs.some(j=>billsOf(j,q).length)&&!['Facturé','Accepté'].includes(q.status)
function nextNumber(invoice){
 const prefix=invoice?'F-':'D-'
 let n=state.demo&&!invoice?23:1
 while(entries().some(({q})=>q.id===prefix+String(n).padStart(3,'0')))n++
 return prefix+String(n).padStart(3,'0')
}
function record(q,text){(q.history??=[{date:q.date,text:'Création'}]).push({date:plainDate(dateKey()),text})}
const quantity=d=>d.qty??area(d)
const vatOptions=x=>[0,5.5,10,20].map(v=>'<option value="'+v+'" '+(v===Number(x)?'selected':'')+'>'+num(v)+' %</option>').join('')
const amounts=Core.amounts
function totals(q){
 const line=(a,b)=>'<p class="row"><span>'+a+'</span><b>'+b+'</b></p>'
 const off=Core.discountOf(q)
 return (off?line('Total HT avant remise',money(q.ht+off.amount))+line(discountLabel(off,q),money(-off.amount)):'')+'<div class="row"><b>Total HT</b><b>'+money(q.ht)+'</b></div>'+(q.reverse?line('TVA · autoliquidation',money(0)):Core.taxesOf(q).map(t=>line('TVA '+num(t.rate)+' % sur '+money(t.base),money(t.value))).join(''))+'<div class="row total"><b>Total TTC</b><strong>'+money(q.total)+'</strong></div>'+
 (q.retention?line('Retenue de garantie '+num(q.retention.rate)+' %',money(-q.retention.amount))+line('Net à payer',money(q.total-q.retention.amount)):'')
}
function quote(direct=false,k=-1,bill=false){
 if(!job.docs[k]&&reserved('docs'))return
 const old=job.docs[k]
 if(old&&!editable(old)&&!(bill&&old.invoice&&old.draft&&(old.kind||'directe')==='directe'))return manageDoc(idx,k)
 
 const viaDocs=!old&&location.hash.startsWith('#/documents')
 linkTo(old?(bill?'factures/':'devis/')+old.id+'/modifier':'chantiers/'+(idx+1)+(bill?'/facture':'/devis'))
 let vat=Number(state.details.tax??20)
 const make=()=>({name:'',rate:0,qty:1,unit:'unité',vat})
 lines=old?structuredClone(old.lines).map(d=>({...d,vat:d.vat??old.rate??vat})):bill?[]:job.dims.map(d=>({...d,rate:catalog()[0].rate,vat}))
 if(!lines.length)lines.push(make())
 render(back(old?(bill?'Facture ':'Devis ')+old.id:viaDocs?'Documents':'Fiche chantier',old?'manageDoc('+idx+','+k+')':viaDocs?"createPage('"+(bill?'facture':'devis')+"')":'sheet()')+title(old?'Modifier '+old.id:bill?'Nouvelle facture':'Nouveau devis',e(job.client+' · '+job.title))+
 '<form id="quote"><div class="grid"><div><div id="hints"></div><section class="edit">'+(bill?'<b>Votre facture</b>'+input('Date de la prestation','done',old?.done||dateKey(),'date','required min="'+afterDays(-3650)+'" max="'+afterDays(366)+'"')+input('Échéance','due',old?.due||afterDays(payDelay()),'date','required'):'')+projectTerms(old,bill)+'<label>'+(bill?'Objet de la facture':'Prestation')+'<input required id="service" maxlength="160" value="'+e(old?.service||(!bill&&job.dims.length?catalog()[0].name:'Prestations'))+'"></label><label>Bibliothèque · prix indicatifs<select id="serviceChoice">'+priceOptions()+'</select></label>'+btn('Rechercher ou ajouter une prestation','pickPrice()','link pickPrice')+'<label class="check"><input type="checkbox" name="reverse" '+(old?.reverse?'checked':'')+'> Sous-traitance · autoliquidation de la TVA</label><small>'+(bill?'Sélectionnez un tarif ou saisissez la désignation et le prix ci-dessous.':'Les prix au m² s’appliquent aux surfaces relevées. Les autres prestations ajoutent une ligne.')+'</small></section><div id="lineList"></div>'+btn(icons[0]+'Ajouter une ligne','event.preventDefault();appendLine()','link')+discountBox(old)+'</div><div><section class="summary" id="amount"></section>'+(bill?'<button class="wide" value="final">'+icons[10]+'Créer la facture</button><button class="link" value="draft">Garder en brouillon</button><small>« Créer la facture » lui donne son numéro définitif, puis vous téléchargez le PDF. Vérifiez la TVA de chaque ligne.</small>':'<button class="wide">'+icons[10]+'Enregistrer le devis</button><small>Vérifiez la TVA de chaque ligne.</small>')+'</div></div></form>',viaDocs||old?3:1)
 function draw(){
 $('#lineList').innerHTML=lines.map((l,i)=>`<section class="edit lineEditor" data-index="${i}"><div class="row"><b>Ligne ${i+1}</b>${btn(icons[11],'event.preventDefault();dropLine('+i+')','plain')}</div>
 <label>Désignation<input data-key="name" placeholder="Ex. : pose de carrelage" maxlength="260" required value="${e(l.name)}"></label>
 <div class="pair"><label>Quantité<input data-key="qty" type="number" step=".0001" min=".0001" max="99999" required value="${quantity(l)||''}"></label>
 <label>Unité<select data-key="unit">${['m²','h','ml','m³','unité','forfait'].map(u=>'<option '+(u===(l.unit||'m²')?'selected':'')+'>'+u+'</option>').join('')}</select></label>
 <label>Prix unitaire HT<input data-key="rate" type="number" step=".01" min=".01" max="99999" required value="${l.rate||''}"></label>
 <label>TVA<select data-key="vat">${vatOptions(l.vat)}</select></label></div><output></output></section>`).join('')
 // Sans cela, la touche Entrée déclenche la corbeille de la première ligne.
 document.querySelectorAll('#quote button:not(.wide):not([value])').forEach(b=>b.type='button')
 recalc()
 }
 function recalc(){
 document.querySelectorAll('#lineList output').forEach((o,i)=>o.textContent=money(cents(lines[i]))+' HT')
 const reverse=$('#quote [name=reverse]').checked;const made=amounts(lines,reverse,readDiscount());$('#amount').innerHTML=totals({...made,lines,reverse});showDiscount(made)
 }
 window.appendLine=()=>{lines.push(make());draw();$('#lineList').lastElementChild.querySelector('input').focus()}
 window.dropLine=i=>{const [gone]=lines.splice(i,1);draw();if(gone.name||gone.rate){const m=document.createElement('p');m.className='toast undoLine';m.setAttribute('role','status');m.innerHTML='Ligne supprimée <button type="button">Annuler</button>';document.body.append(m);const end=setTimeout(()=>m.remove(),7000);m.querySelector('button').onclick=()=>{clearTimeout(end);m.remove();if($('#lineList')){lines.splice(i,0,gone);draw();$('#quote').dispatchEvent(new Event('change'))}}}}
 $('#lineList').oninput=ev=>{
 const el=ev.target,key=el.dataset.key,l=lines[el.closest('section').dataset.index]
 if(!key)return
 l[key]=['name','unit'].includes(key)?el.value:Number(el.value)
 if(key==='unit'&&l.qty==null)l.qty=area(l)
 recalc()
 }
 $('#quote [name=reverse]').onchange=$('#remise8').oninput=$('#remise8').onchange=recalc
 $('#serviceChoice').onchange=ev=>{const x=library()[ev.target.value];if(x)usePrice(x)}
 window.usePrice=({name,rate,unit})=>{
 const x={name,rate,unit}
 $('#serviceChoice').innerHTML=priceOptions()
 if(x.unit==='m²'&&lines.some(l=>l.qty==null)){$('#service').value=x.name;lines.filter(l=>l.qty==null).forEach(l=>l.rate=x.rate)}
 else {if(lines.length===1&&!lines[0].name)lines=[];lines.push({...make(),...x})}
 draw()
 }
 window.setRegime=regime=>storeSettings({...state.details,regime,...(regime?{tax:'0'}:{})},()=>{vat=Number(state.details.tax??20);if(regime)lines.forEach(l=>l.vat=0);draw();drawHints()})
 const draftKey=[state.space,job.uid,old?.uid||'',bill?1:0,old?Core.digest(JSON.stringify(old.lines)):''].join('|'),kept=readDraft(draftKey)
 if(kept)lines=kept.lines
 draw();drawHints()
 if(kept){fillDraft(kept);recalc();$('#quote .kept button').onclick=()=>{dropDraft();quote(direct,k,bill)}}
 $('#quote').addEventListener('input',()=>keepDraft(draftKey));$('#quote').addEventListener('change',()=>keepDraft(draftKey));$('#quote').addEventListener('click',ev=>{if(ev.target.closest('#lineList button,.link'))setTimeout(()=>keepDraft(draftKey))})
 $('#quote').onsubmit=ev=>{
 ev.preventDefault();if(!lines.length||lines.some(l=>!l.name.trim()||!(cents(l)>0)))return alert('Indiquez une désignation, une quantité et un prix pour chaque ligne.')
 if(readDiscount()&&!amounts(lines,false,readDiscount()).discount)return alert('La remise doit rester inférieure au total HT.')
 const final=bill&&ev.submitter?.value!=='draft'
 const reverse=$('#quote [name=reverse]').checked,q={...old,uid:old?.uid||crypto.randomUUID(),reverse,client:job.client,address:job.address,discount:null,...amounts(lines,reverse,readDiscount()),lines:structuredClone(lines),service:$('#service').value,date:plainDate(dateKey()),validity:bill?undefined:Math.min(365,Math.max(1,Math.round(Number(ev.target.elements.validity?.value))||60)),id:old?.id||(bill?draftNumber():nextNumber(false)),status:'Brouillon'}
 if(!q.discount)delete q.discount
 for(const name of ['operation','orderNumber','startDate','duration','fees','waste'])q[name]=ev.target.elements[name]?.value.trim()||''
 Object.assign(q,{buyerSiren:job.buyerSiren||'',billingAddress:job.billingAddress||'',customerType:job.customerType||'',clientVat:job.vatId||''})
 if(bill)Object.assign(q,{invoice:true,draft:true,kind:'directe',due:$('#quote [name=due]').value,done:$('#quote [name=done]').value})
 q.history=old?structuredClone(old.history||[{date:old.date,text:'Création'}]):[]
 record(q,old?'Modification · retour en brouillon':bill?'Création directe du brouillon':'Création du devis')
 save(()=>{if(old)job.docs[k]=q;else job.docs.push(q)},()=>{dropDraft();openDoc(q.uid);if(final){const hit=entries().find(x=>x.q.uid===q.uid);if(hit)issueDoc(hit.i,hit.k)}})
 }
}
function manageDoc(i,k){
 const j=jobs[i],q=j.docs[k],left=Core.left(j,q),id=i+','+k,blocked=queue.length||offline
 select(i);linkTo((q.invoice?'factures/':'devis/')+q.id)
 const action=(text,fn)=>btn(text,fn,'link')
 let actions=btn(icons[6]+'Télécharger le PDF','downloadPDF('+id+')','wide')+(blocked?'<small>PDF disponible après la reconnexion.</small>':'')
 if(q.invoice&&!q.draft&&q.kind!=='avoir')actions+=action('Facturation électronique','exportPanel('+id+')')
 if(!blocked&&!(q.invoice&&q.draft))actions+=action('Préparer un e-mail','composeDocument('+id+')')
 if(q.invoice&&q.draft){
 actions=btn(icons[10]+(q.kind==='avoir'?'Valider l’avoir':'Valider la facture'),'issueDoc('+id+')','wide')+((q.kind||'directe')==='directe'?action('Modifier','quote(true,'+k+',true)'):'')+action('Supprimer le brouillon','deleteDraft('+id+')')+actions+'<small>Dernière étape : validez pour obtenir le numéro définitif. Un brouillon ne compte pas dans les sommes à encaisser.</small>'
 }else if(q.kind==='avoir'){
 const f=j.docs.find(d=>d.uid===q.creditOf);if(f)actions+=action('Voir la facture '+e(f.id),'manageDoc('+i+','+j.docs.indexOf(f)+')')
 }else if(q.invoice){
 actions+='<p>Échéance '+plainDate(q.due)+' · '+(left<0?'À rembourser '+money(-left):'Reste '+money(left))+'</p>'
 if(left<0)actions+=action('Enregistrer un remboursement','refund('+id+')')
 if(left>0)actions+=action('Saisir un règlement','pay('+id+')')+action('Préparer une relance','docText('+id+')')
 if(Core.held(j,q))actions+='<p>Retenue de garantie '+money(q.retention.amount)+'</p>'+action('Réclamer la retenue','releaseHeld('+id+')')
 if(Core.netOf(j,q)>0)actions+=action('Créer un avoir','creditNote('+id+')')
 }else{
 if(isDraft(q))actions+=action('Supprimer le brouillon','deleteDraft('+id+')')
 if(editable(q))actions+=action('Modifier','quote(true,'+k+')')
 actions+=action('Dupliquer','duplicateDoc('+id+')')
 if(editable(q))actions+='<label>Statut<select id="statusSelect" onchange="changeStatus('+id+',this.value)">'+['Brouillon','Envoyé','Accepté','Refusé'].map(s=>'<option '+(s===docState(j,q)?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'
 if(reopenable(q))actions+=action('Accepté par erreur ? Remettre en « Envoyé »','changeStatus('+id+',&quot;Envoyé&quot;)')
 if(!q.sign&&!q.ref&&!billsOf(j,q).length&&q.status!=='Refusé')actions+=action('Signer le devis','signature('+id+')')
 const p=Core.progress(j,q)
 if(['Accepté','Facturé'].includes(q.status)&&p.rest>0)actions=btn(receiptIcon+'Créer une facture','invoice('+id+')','wide')+actions
 else if(!['Accepté','Facturé'].includes(q.status))actions+='<small>La conversion en facture est disponible après acceptation.</small>'
 if(p.billed||billsOf(j,q).length)actions='<div class="progressBill">'+[['Total du devis',p.total],['Déjà facturé',p.billed],['Reste à facturer',p.rest],['Déjà encaissé',p.paid]].map(([t,v])=>'<div><small>'+t+'</small><b>'+money(v)+'</b></div>').join('')+'</div>'+actions+billsOf(j,q).flatMap(d=>[d,...j.docs.filter(x=>x.creditOf===d.uid)]).map(d=>action(docName(d)+' '+e(d.id)+' · '+money(d.total),'manageDoc('+i+','+j.docs.indexOf(d)+')')).join('')
 if(q.status==='Envoyé')actions+=action('Préparer une relance','docText('+id+')')
 }
 const hist=q.history||[{date:q.date,text:'Création'}]
 const payments=q.invoice?(j.cash||[]).filter(v=>v.invoice===q.id).map(v=>({date:plainDate(v.date),text:v.refund||v.cancels?v.text+' · '+money(-v.val):'Règlement · '+money(v.val)})):[]
 render(back(q.invoice?'Factures':'Devis',q.invoice?"docs('factures')":"docs('devis')")+title(docName(q)+' <span class="nowrap">'+e(q.id)+'</span>',e(j.title),badge(docState(j,q)))+'<div class="detailgrid"><section class="preview">'+paper(j,q)+'</section><div class="rail"><section class="edit"><h2>Actions</h2>'+actions+action('Voir le chantier','openJob('+i+')')+action('Logo et paramètres','settings()')+'</section><section class="edit"><h2>Historique</h2>'+[...hist,...payments].reverse().map(v=>'<p><small>'+e(v.date)+'</small>'+e(v.text)+'</p>').join('')+'</section></div></div>',3)
}
function changeStatus(i,k,s){const q=jobs[i].docs[k];save(()=>{if(s==='Accepté')q.by=signedBy();else delete q.by;q.status=s;record(q,'Statut · '+s)},()=>manageDoc(i,k))}
function duplicateDoc(i,k){
 if(reserved('docs'))return
 const j=jobs[i],q=structuredClone(j.docs[k]),origin=q.id
 delete q.ref;delete q.sign;delete q.agreed;delete q.by;q.uid=crypto.randomUUID();if(state.details.regime==='franchise')noTax(q)
 Object.assign(q,{status:'Brouillon',date:plainDate(dateKey()),id:nextNumber(false),history:[]})
 record(q,'Copie de '+origin)
 save(()=>j.docs.push(q),()=>openDoc(q.uid))
}
function legalNotes(q,by){
 const t=[]
 if(by.regime==='franchise'&&!q.tax)t.push('TVA non applicable, art. 293 B du CGI.')
 if(by.terms&&q.kind!=='avoir')t.push('Conditions de règlement : '+by.terms)
 if(q.invoice&&q.kind!=='avoir'&&(q.customerType==='pro'||!Object.hasOwn(q,'customerType')))t.push('Pas d’escompte pour paiement anticipé. En cas de retard : pénalités au taux de trois fois l’intérêt légal et, pour les clients professionnels, indemnité forfaitaire de recouvrement de 40 €.')
 if(by.mediator&&q.customerType!=='pro')t.push('Médiateur de la consommation : '+by.mediator)
 return t.map(x=>'<small class="legalNote">'+e(x)+'</small>').join('')
}
function paper(j,q){
 const by=q.issuer||isFrozen(q)&&{...q.by,logo:state.details.logo,demo:state.demo}||{...state.details,name:state.name,trade:state.trade,email:state.email,demo:state.demo}
 return `<div class="paper"><div class="row">${merchantLogo(by,by.name,by.demo)}<small>${q.invoice&&q.draft?'BROUILLON':''}</small></div>
 <hr><h1>${docName(q)} ${e(q.id)}</h1><p>${q.draft?'Brouillon du':q.invoice&&q.kind!=='avoir'?'Émise le':'Émis le'} ${e(q.date)} · ${q.kind==='avoir'?'Facture d’origine '+e(q.source):q.invoice?'Échéance '+plainDate(q.due)+(q.source?' · Devis '+e(q.source):' · Facture directe'):'Valable jusqu’au '+validUntil(q)}${q.invoice&&q.done?' · Prestation du '+plainDate(q.done):''}</p>
 <div class="pair"><div><small>ENTREPRISE</small><h2>${e(by.name)}</h2>${e(by.trade)}${by.phone?'<small>'+e(by.phone)+'</small>':''}<small>${e(by.mail||by.email)}</small>${companyInfo(by)}</div>
 <div><small>CLIENT ET CHANTIER</small><h2>${e(q.client||j.client)}</h2>${e(q.address||j.address)}${q.billingAddress?'<small>Facturation · '+e(q.billingAddress)+'</small>':''}${q.buyerSiren?'<small>SIREN · '+e(q.buyerSiren)+'</small>':''}${q.clientVat?'<small>TVA '+e(q.clientVat)+'</small>':''}</div></div>
 <h2>${e(q.title||j.title)} · ${e(q.service)}</h2>${documentInfo(q)}
 <table><thead><tr><th>Désignation</th><th>Qté</th><th>PU HT</th><th>TVA</th><th>Total HT</th></tr></thead><tbody>${q.lines.map(d=>`<tr><td>${e(d.name)}${d.qty==null?'<small>'+num(d.l)+' × '+num(d.w)+' m</small>':''}</td><td>${num(quantity(d))} ${e(unitName(d.unit||'m²',quantity(d)))}</td><td>${money(Math.round(d.rate*100))}</td><td>${q.reverse?'—':num(Number(d.vat??q.rate??0))+' %'}</td><td>${money(cents(d))}</td></tr>`).join('')}</tbody></table>
 <footer>${totals(q)}</footer>${q.reverse?'<p>Autoliquidation de la TVA : taxe due par le preneur.</p>':''}
 ${!q.invoice&&/^data:image\/png;base64,[a-zA-Z0-9+\/=]+$/.test(q.sign)?'<div>Bon pour accord · '+e(q.agreed)+'<br><img width="160" src="'+q.sign+'"></div>':!q.invoice&&!['Accepté','Facturé','Refusé'].includes(q.status)?'<div class="agreement8"><div><b>Bon pour accord</b><small>Date et signature du client</small></div><div></div></div>':''}
 <hr>${legalNotes(q,by)}</div>`
}

let routing=false,routeReady=false
function linkTo(path,replace=false){
 if(routing)return
 const target='#/'+path
 if(location.hash!==target)history[replace||!location.hash?'replaceState':'pushState']({page:1},'',target)
 shownHash=target
 if(!/\/cotes/.test(target))dirtyPage=false
}
function dispatch(){
 if(!routeReady)return
 dialog.close()
 const [page,id,sub,extra]=location.hash.slice(2).split('/')
 if(!state)return welcome(page==='inscription'?'signup':'login')
 routing=true
 let valid=true
 try{
 const i=Number(id)-1
 switch(page){
 case 'accueil':home();break
 case 'parametres':settings();break
 case 'prix':prices();break
 case 'abonnement':history.replaceState(null,'','#/parametres');settings();subscription();break
 case 'retour-stripe':history.replaceState(null,'','#/parametres');settings();subscription(id);break
 case 'clients':clients();break
 case 'chantiers':
 if(!id){allJobs();break}
 if(!Number.isInteger(i)||!jobs[i]){valid=false;break}
 select(i)
 if(!sub)sheet()
 else if(sub==='cotes')measure(extra==='devis')
 else if(sub==='materiaux')materials()
 else if(sub==='studio'){sheet();studio()}
 else if(sub==='croquis')sketch(extra&&job.photos[Number(extra)-1]?Number(extra)-1:-1)
 else if(sub==='devis')quote(true)
 else if(sub==='facture')startBill()
 else valid=false
 break
 case 'documents':if(['creer-facture','creer-devis'].includes(id))createPage(id.slice(6));else docs(id);break
 case 'devis':case 'factures':{
 const hit=entries().find(x=>x.q.id===id&&Boolean(x.q.invoice)===(page==='factures'))
 if(!hit){valid=false;break}
 select(hit.i)
 if(sub==='modifier'&&(editable(hit.q)||hit.q.invoice&&hit.q.draft))quote(true,hit.k,!!hit.q.invoice)
 else manageDoc(hit.i,hit.k)
 break}
 case 'agenda':calendar(/^\d{4}-\d\d-\d\d$/.test(id)?id:dateKey());break
 case 'finances':finance(id||monthNow(),sub&&jobs[Number(sub)-1]?Number(sub)-1:-1);break
 default:valid=false
 }
 }finally{routing=false}
 if(!valid){linkTo('accueil',true);home()}
}
window.addEventListener('popstate',goBack)
async function setupSW(){
 try{
 if(!navigator.serviceWorker)throw Error('API indisponible dans ce navigateur')
 const reg=await navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'})
 const worker=reg.installing
 if(worker)worker.addEventListener('statechange',()=>{if(worker.state==='redundant'&&!reg.active){console.error('Carnetéo /sw.js',worker.state);statusBar('Mode hors ligne indisponible. Réessayez dans Chrome.')}})
 }catch(err){
 console.error('Carnetéo /sw.js',err)
 if(!queue.length)statusBar('Mode hors ligne indisponible. Réessayez dans Chrome.')
 }
}
setupSW()
loadSpace().catch(err=>{main.textContent='Ouverture impossible · '+err.message})


function helpCarneteo(){popup('Aide et mentions légales','<p>Une question, un souci ? Écrivez-nous, nous répondons sous 48 heures ouvrées.</p><p><a href="mailto:contact@mrdigitalsolutions.fr">contact@mrdigitalsolutions.fr</a></p>'+'<div class="moreList">'+bubble('Nouveautés','Les dernières mises à jour','allNews()',SI.chat)+bubble('Conditions générales de vente','Prix, engagement et résiliation','useTerms()',SI.doc)+bubble('Confidentialité','Vos données et leur protection','privacy()',SI.lock)+bubble('Mentions légales','Éditeur et hébergement','legal()',SI.info)+'</div>')}

// Bulles des menus et des Paramètres : une icône, un titre, une explication.
const SI={logo:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
 company:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.7 8.9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.800 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
 percent:'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
 card:'<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
 bell:'<path d="M10.3 21a2 2 0 0 0 3.4 0"/><path d="M3.3 15.3A1 1 0 0 0 4 17h16a1 1 0 0 0 .7-1.7C19.4 14 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.4 6-2.7 7.3"/>',
 phone:'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
 down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 doc:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h6M16 13H8M16 17H8"/>',
 lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'}
const inBubble=(name,sub,d)=>'<i class="moreIcon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg></i><span><b>'+name+'</b><small>'+sub+'</small></span><svg class="moreGo" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>'
const bubble=(name,sub,go,d,c='')=>'<button type="button" class="moreItem '+c+'" onclick="'+go+'">'+inBubble(name,sub,d)+'</button>'
// Bulle qui se déplie sur place : fermée sur téléphone, ouverte sur grand écran sauf si « shut ». À refermer par </details>.
const fold=(name,sub,icon,shut)=>'<details class="fold" '+(innerWidth>800&&!shut?'open':'')+'><summary class="moreItem">'+inBubble(name,sub,SI[icon])+'</summary>'
const FIELD={legal:'Forme juridique et capital (ex. EI, SARL au capital de 5 000 €)',address:'Adresse professionnelle',siret:'SIRET',register:'Immatriculation (ex. RNE ou RCS Lyon)',vatNumber:'N° de TVA intracommunautaire',insurance:'Assurance décennale · assureur, référence, zone couverte',iban:'IBAN pour le règlement',terms:'Conditions de règlement (ex. 30 % à la commande, solde à réception)',mediator:'Médiateur de la consommation (clients particuliers)'}
const setFields=(d,keys)=>keys.map(k=>input(FIELD[k],k,d[k],'text',k==='siret'?'pattern="([0-9] *){14}" maxlength="20" inputmode="numeric" title="14 chiffres"':'maxlength="200"')).join('')
function accountSections(){
 if(state.demo)return ''
 const a=state.access||{},plan={trial:'Essai gratuit jusqu’au '+dateOf(a.until||0),free:'Version gratuite, '+(a.max||2)+' documents par mois',active:'Abonnement actif',late:'Paiement à vérifier',offered:'Accès offert'}[a.state]||'Votre formule et vos paiements'
 const group=(name,list)=>'<h2 class="setGroup">'+name+'</h2><div class="setList">'+list.join('')+'</div>'
 return group('Abonnement et rappels',[bubble('Mon abonnement',plan,'subscription()',SI.card),remindSection()])+
  group('Appareils et sécurité',[bubble('Connecter un autre appareil','Téléphone, tablette ou ordinateur','linkDevice()',SI.phone),bubble('Déconnecter les autres appareils','Garder seulement celui-ci','revokeOthers()',SI.logout),bubble('Créer une nouvelle clé','Pour vous connecter sans code','newKey()',SI.key)])+
  group('Mes données',[bubble('Exporter mes données','Chantiers, devis et factures','backup()',SI.down),bubble('Supprimer mon compte','Efface tout définitivement','deleteAccount()',SI.trash,'risk')])+
  group('Aide',[bubble('Donner mon avis','Une question, un blocage, une idée','feedback()',SI.chat),bubble('Conditions générales de vente','Prix, engagement et résiliation','useTerms()',SI.doc),bubble('Confidentialité','Vos données et leur protection','privacy()',SI.lock),bubble('Mentions légales','Éditeur et hébergement','legal()',SI.info)])+
  '<small class="setNote">Connecté avec '+e(state.email)+'. Contact : <a href="mailto:contact@mrdigitalsolutions.fr">contact@mrdigitalsolutions.fr</a></small>'
}

function legal(){popup('Mentions légales','<div class="privacyText"><p><b>Éditeur</b><br>Carnetéo est éditée par MR Digital Solutions, entrepreneur individuel (EI), SIREN 834 059 453.<br>Contact : <a href="mailto:contact@mrdigitalsolutions.fr">contact@mrdigitalsolutions.fr</a></p><p><b>Directeur de la publication</b><br>Le responsable de MR Digital Solutions.</p><p><b>Hébergement</b><br>Pages de l’application : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.<br>Serveur et données : Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis. Les données des comptes sont stockées dans l’Union européenne.</p><p><b>Propriété</b><br>L’application, son nom, son logo et ses textes appartiennent à MR Digital Solutions. Les polices et icônes sont utilisées sous leurs licences libres. Les devis, factures, photos et notes restent la propriété de chaque utilisateur.</p><p><b>Données personnelles</b><br>Voir la page Confidentialité.</p></div>'+btn('Confidentialité','privacy()','link')+btn('Conditions générales de vente','useTerms()','link'))}

// Avant / après : deux photos, la bande de l'entreprise (logo, nom, couleur) et l'image prête à publier.
const STUDIO_COLORS=[['#0d2949','Bleu nuit'],['#007569','Vert'],['#2f5d34','Vert forêt'],['#a5311f','Brique'],['#d9660b','Orange'],['#f2b705','Jaune'],['#1c1c1c','Noir'],['#ffffff','Blanc']]
const isColor=c=>/^#[0-9a-f]{6}$/i.test(c||'')
const inkOn=hex=>{const [r,g,b]=[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4),l=.2126*r+.7152*g+.0722*b;return 1.05/(l+.05)>=3?'#ffffff':'#0c2442'}
// Les couleurs les plus présentes du logo, sans le blanc, le transparent ni les nuances presque pareilles.
function logoColors(im){
 const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,64,64)
 const d=x.getImageData(0,0,64,64).data,m=new Map()
 for(let i=0;i<d.length;i+=4){const p=[d[i],d[i+1],d[i+2]];if(d[i+3]<200||Math.min(...p)>225)continue;const k=p.map(v=>v>>5).join(),o=m.get(k)||[0,0,0,0];p.forEach((v,n)=>o[n]+=v);o[3]++;m.set(k,o)}
 const out=[]
 for(const [r,g,b,n] of [...m.values()].sort((a,b)=>b[3]-a[3])){const p=[r/n,g/n,b/n].map(Math.round);if(n<40||out.some(q=>Math.hypot(...q.map((v,k)=>v-p[k]))<70))continue;out.push(p);if(out.length===3)break}
 return out.map(p=>'#'+p.map(v=>v.toString(16).padStart(2,'0')).join(''))
}
let studioSave=null
// Garde les choix de l'entreprise pour la prochaine fois, sans jamais bloquer le montage.
async function keepStudio(pick){
 if(JSON.stringify(pick)===JSON.stringify(state.details.studio||null))return
 const details={...state.details,studio:pick},r=await post('/settings',{details,version:state.settingsVersion||0}).catch(()=>null)
 if(r?.ok){state.settingsVersion=(await r.json()).version;state.details=details;remember().catch(()=>{})}
}
async function studio(){
 if(job.photos.length<2)return popup('Avant / après','<p>'+(job.photos.length?'Il manque une photo : ajoutez-en une deuxième pour préparer le montage.':'Ajoutez deux photos au chantier pour préparer votre publication.')+'</p>'+btn('Ajouter une photo','photo()','wide'))
 linkTo('chantiers/'+(idx+1)+'/studio')
 const photos=job.photos,name=job.title,d=state.details,logo=isLogo(d.logo)?await photoSource(d.logo).catch(()=>null):null,own=logo?logoColors(logo):[]
 const pick={color:isColor(d.studio?.color)?d.studio.color:own[0]||STUDIO_COLORS[0][0],band:d.studio?.band||'both',layout:d.studio?.layout||'side',format:d.studio?.format||'square'}
 if(!logo)pick.band='name'
 // La plus récente est en tête : la première photo prise sert d'« avant ».
 const chosen=[photos.length-1,0],shift=[50,50],cache=new Map()
 const choice=(key,list)=>'<div class="studioChoice" data-key="'+key+'">'+list.map(([v,t])=>'<button type="button" data-v="'+v+'" aria-pressed="'+(pick[key]===v)+'">'+t+'</button>').join('')+'</div>'
 const strip=k=>'<fieldset class="studioPhotos" data-side="'+k+'"><legend>Photo '+(k?'après':'avant')+'</legend><div>'+photos.map((_,n)=>'<button type="button" data-n="'+n+'" aria-label="Photo '+(n+1)+'" aria-pressed="'+(chosen[k]===n)+'"></button>').join('')+'</div><label class="studioShift">Cadrage<input type="range" min="0" max="100" value="50"></label></fieldset>'
 const swatch=([c,t])=>'<button type="button" class="swatch" data-c="'+c+'" style="background:'+c+'" title="'+t+'" aria-label="'+t+'"></button>'
 render(back('Fiche chantier','sheet()')+title('Avant / après',e(job.title+' · '+job.client))+`<div class="studio"><div class="studioView"><canvas role="img" aria-label="Aperçu du montage avant et après"></canvas></div><div class="studioSide">
 ${strip(0)}${strip(1)}
 <section class="edit"><h2>Mon entreprise</h2>${logo?choice('band',[['both','Logo et nom'],['logo','Logo seul'],['name','Nom seul']]):'<p class="studioNote">Votre nom apparaît en bas de l’image. Ajoutez votre logo une fois : il servira aussi sur vos devis et factures.</p>'+btn('Ajouter mon logo','settings()','link')}
 <h2>Couleur</h2>${own.length?'<small>Couleurs de votre logo</small><div class="swatches">'+own.map((c,k)=>swatch([c,'Couleur '+(k+1)+' du logo'])).join('')+'</div>':''}<div class="swatches">${STUDIO_COLORS.map(swatch).join('')}<label class="swatch any" title="Autre couleur"><input type="color" aria-label="Autre couleur" value="${pick.color}"></label></div></section>
 <section class="edit"><h2>Présentation</h2>${choice('layout',[['side','Côte à côte'],['stack','L’une sous l’autre']])}${choice('format',[['square','Carré'],['tall','Vertical']])}</section>
 <div class="studioDo">${btn('Partager l’image','studioShare()','wide studioSend')}${btn('Télécharger l’image','studioDownload()','wide')}</div>
 <label>Texte de publication<textarea rows="4">${e('Avant / après · '+job.title+'\nUne réalisation '+state.name+'. Contactez-nous pour votre projet.')}</textarea></label>${btn('Copier le texte','studioCopy(this)','link')}
 <small>Vérifiez l’accord de votre client et ce qui se voit sur les photos avant de publier.</small></div></div>`)
 const box=main.querySelector('.studio'),c=box.querySelector('canvas'),ctx=c.getContext('2d')
 const file='Avant-apres-'+(name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'chantier')
 const load=n=>{if(!cache.has(n))cache.set(n,(async()=>photoSource(isRef(photos[n])?await fileUrl(photos[n]):photos[n]))());return cache.get(n)}
 let turn=0
 async function draw(){
  const mine=++turn,ims=await Promise.all(chosen.map(load)).catch(()=>null)
  if(mine!==turn||!box.isConnected)return
  if(!ims){for(const n of chosen)cache.delete(n);return popup('Photo indisponible','<p>Cette photo n’est pas sur cet appareil. Reconnectez-vous à Internet, puis réessayez.</p>')}
  await document.fonts?.ready
  const W=1080,H=pick.format==='tall'?1350:1080,band=160,gap=8,ink=inkOn(pick.color),side=pick.layout==='side'
  if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  ctx.fillStyle=pick.color;ctx.fillRect(0,0,W,H)
  const w=side?(W-gap)/2:W,h=side?H-band:(H-band-gap)/2
  ims.forEach((im,k)=>{
   const x=side?k*(w+gap):0,y=side?0:k*(h+gap),s=Math.max(w/im.width,h/im.height),fx=im.width-w/s,fy=im.height-h/s,t=shift[k]/100
   ctx.drawImage(im,fx*t,fy*t,w/s,h/s,x,y,w,h)
   box.querySelector('[data-side="'+k+'"] .studioShift').hidden=Math.max(fx/im.width,fy/im.height)<.03
   ctx.font='800 34px f0,Arial,sans-serif';ctx.textBaseline='middle';ctx.textAlign='left'
   const label=k?'APRÈS':'AVANT',tw=ctx.measureText(label).width
   ctx.fillStyle=pick.color;ctx.beginPath();ctx.roundRect(x+24,y+24,tw+44,64,14);ctx.fill();ctx.fillStyle=ink;ctx.fillText(label,x+46,y+58)
  })
  // Bande : le logo garde ses proportions, sur fond blanc pour rester lisible quelle que soit la couleur.
  const mid=H-band/2,withLogo=logo&&pick.band!=='name',withName=pick.band!=='logo'
  let left=36
  if(withLogo){
   const maxW=withName?330:720,s=Math.min(maxW/logo.width,96/logo.height),lw=logo.width*s,lh=logo.height*s,pw=lw+28,px=withName?36:(W-pw)/2
   ctx.fillStyle='#ffffff';ctx.beginPath();ctx.roundRect(px,mid-62,pw,124,16);ctx.fill();ctx.drawImage(logo,px+14,mid-lh/2,lw,lh);left=px+pw+30
  }
  if(withName){
   let size=56;do ctx.font='800 '+size+'px f0,Arial,sans-serif';while(ctx.measureText(state.name).width>W-left-36&&(size-=2)>26)
   ctx.fillStyle=ink;ctx.fillText(state.name,left,mid+3,W-left-36)
  }
  c.dataset.ready=mine
 }
 const mark=()=>{for(const b of box.querySelectorAll('.swatch[data-c]'))b.setAttribute('aria-pressed',b.dataset.c===pick.color);const any=box.querySelector('.any');any.classList.toggle('on',![...box.querySelectorAll('.swatch[data-c]')].some(b=>b.dataset.c===pick.color));any.style.background=any.classList.contains('on')?pick.color:''}
 const changed=()=>{clearTimeout(studioSave);studioSave=setTimeout(()=>keepStudio({...pick,band:logo?pick.band:d.studio?.band||'both'}),900);draw()}
 for(const f of box.querySelectorAll('.studioPhotos')){
  const k=Number(f.dataset.side),range=f.querySelector('input')
  for(const b of f.querySelectorAll('button')){
   load(Number(b.dataset.n)).then(im=>{const i=im.cloneNode();i.alt='';b.append(i)}).catch(()=>{})
   b.onclick=()=>{chosen[k]=Number(b.dataset.n);shift[k]=50;range.value=50;for(const o of f.querySelectorAll('button'))o.setAttribute('aria-pressed',o===b);draw()}
  }
  range.oninput=()=>{shift[k]=Number(range.value);draw()}
 }
 for(const g of box.querySelectorAll('.studioChoice'))for(const b of g.children)b.onclick=()=>{pick[g.dataset.key]=b.dataset.v;for(const o of g.children)o.setAttribute('aria-pressed',o===b);changed()}
 for(const b of box.querySelectorAll('.swatch[data-c]'))b.onclick=()=>{pick.color=b.dataset.c;box.querySelector('.any input').value=pick.color;mark();changed()}
 box.querySelector('.any input').oninput=v=>{pick.color=v.target.value;mark();changed()}
 const blob=()=>new Promise(ok=>c.toBlob(ok,'image/jpeg',.92))
 window.studioDownload=()=>imageDownload(c,file)
 window.studioShare=async()=>{const f=new File([await blob()],file+'.jpg',{type:'image/jpeg'});try{await navigator.share({files:[f],text:box.querySelector('textarea').value})}catch(err){if(err.name!=='AbortError')imageDownload(c,file)}}
 window.studioCopy=async b=>{const old=b.innerHTML;try{await navigator.clipboard.writeText(box.querySelector('textarea').value);b.textContent='Texte copié'}catch{box.querySelector('textarea').select();b.textContent='Texte sélectionné : copiez-le'}setTimeout(()=>b.innerHTML=old,2000)}
 const test=new File(['x'],'x.jpg',{type:'image/jpeg'})
 if(!(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[test]})))box.querySelector('.studioSend').remove()
 else box.querySelector('.studioDo .wide:last-child').classList.add('second')
 mark();await draw()
}

const searchText=v=>plainText(v).replace(/(\d)[\s\u00a0\u202f](?=\d{3}(?:\D|$))/g,'$1').replace(/[\s\u00a0\u202f]+/g,' ').trim()

// ---- Finitions du 25/12/2026 ----
// Identité et conditions du jour où le client accepte : la suite des Paramètres ne change plus le devis signé.
const signedBy=()=>Object.fromEntries(['name','trade','mail','phone','address','siret','insurance','iban','legal','register','vatNumber','regime','mediator','terms'].map(k=>[k,k==='name'?state.name:k==='trade'?state.trade:state.details[k]]).filter(x=>x[1]).concat([['email',state.email]]))
const isFrozen=q=>!q.invoice&&q.by&&(q.sign||['Accepté','Facturé'].includes(q.status))
const unitName=(u,n)=>n>1&&['unité','forfait'].includes(u)?u+'s':u
const frenchDay=d=>String(d).split('/').reverse().join('-')
const validUntil=q=>plainDate(afterDays(Number(q.validity)||60,frenchDay(q.date)))
const payDelay=()=>{const n=Number(state.details.payDays??30);return Number.isInteger(n)&&n>=0&&n<=60?n:30}
const fileTitle=q=>plainFile(state.name)+'-'+plainFile(q.id)
const plainFile=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'Document'
function toast(text){const m=document.createElement('p');m.className='toast';m.setAttribute('role','status');m.textContent=text;(dialog.open?dialog:document.body).append(m);setTimeout(()=>m.remove(),2600)}
// Contrôles de saisie : ils préviennent, ils n'empêchent pas (un numéro peut être en cours d'attribution).
const luhn=s=>[...s].reverse().reduce((a,c,i)=>{let n=Number(c)*(i%2?2:1);return a+(n>9?n-9:n)},0)%10===0
const siretOk=s=>/^\d{14}$/.test(s)&&!/^0+$/.test(s)&&(luhn(s)||s.startsWith('356000000')&&[...s].reduce((a,c)=>a+Number(c),0)%5===0)
const ibanOk=v=>{const s=String(v).replace(/\s/g,'').toUpperCase();if(!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(s)||s.startsWith('FR')&&s.length!==27)return false;let r=0;for(const c of s.slice(4)+s.slice(0,4))for(const d of String(parseInt(c,36)))r=(r*10+Number(d))%97;return r===1}
const vatOk=v=>/^[A-Z]{2}[A-Z0-9+*]{2,12}$/.test(String(v).replace(/[\s.]/g,'').toUpperCase())
function oddFields(d){
 return [d.siret&&!siretOk(String(d.siret).replace(/\s/g,''))&&'le SIRET',d.vatNumber&&!vatOk(d.vatNumber)&&'le n° de TVA',d.iban&&!ibanOk(d.iban)&&'l’IBAN'].filter(Boolean)
}
const confirmOdd=d=>{const odd=oddFields(d);return !odd.length||confirm('À vérifier : '+odd.join(', ')+' ne semble'+(odd.length>1?'nt':'')+' pas correct'+(odd.length>1?'s':'')+'. Ces informations sont imprimées sur vos factures. Enregistrer quand même ?')}
// Un document avec TVA alors que l'entreprise est passée en franchise.
function taxedInFranchise(i,k){
 const j=jobs[i],q=j.docs[k],from=j.docs.findIndex(d=>!d.invoice&&d.uid===q.quote),base=from<0?q:j.docs[from]
 popup('Ce document compte de la TVA','<p>Vous êtes en franchise de TVA, mais '+(from<0?'cette facture':'le devis '+e(base.id))+' compte '+money(base.tax)+' de TVA. '+(from<0?'Le brouillon peut passer à 0 % : le total devient '+money(base.ht)+'.':'Préparez un nouveau devis à 0 %, de '+money(base.ht)+' au lieu de '+money(base.total)+', et faites-le accepter par votre client.')+'</p>'+(from<0?btn('Passer le brouillon à 0 %','untaxed('+i+','+k+')','wide'):btn('Créer le devis sans TVA','duplicateDoc('+i+','+from+')','wide'))+btn('Voir mes paramètres','settings()','link'))
}
const noTax=q=>{q.lines=q.lines.map(l=>({...l,vat:0}));delete q.rate;Object.assign(q,amounts(q.lines,q.reverse,q.discount))}
function untaxed(i,k){const uid=jobs[i].docs[k].uid;save(()=>noTax(jobs[i].docs[k]),()=>openDoc(uid))}
const reopenable=q=>q.status==='Accepté'&&!q.sign&&!q.ref&&!jobs.some(j=>billsOf(j,q).length)
// Un devis ou une facture en cours de saisie est gardé sur cet appareil jusqu'à l'enregistrement.
function readDraft(key){try{const d=JSON.parse(localStorage.ctDraft||'null');return d?.key===key&&Date.now()-d.at<30*864e5?d:null}catch{return null}}
const dropDraft=()=>localStorage.removeItem('ctDraft')
function keepDraft(key){
 const f=$('#quote');if(!f)return
 const values={};for(const el of f.elements)if(!el.closest('#lineList')&&(el.name||el.id==='service')&&el.type!=='submit')values[el.name||el.id]=el.type==='checkbox'?el.checked:el.value
 try{localStorage.ctDraft=JSON.stringify({key,at:Date.now(),space:state.space,lines,values})}catch{}
}
function fillDraft(d){
 const f=$('#quote');for(const [k,v] of Object.entries(d.values)){const el=k==='service'?$('#service'):f.elements[k];if(el&&!(el instanceof RadioNodeList))el.type==='checkbox'?el.checked=v:el.value=v}
 f.insertAdjacentHTML('afterbegin','<p class="kept" role="status">Votre saisie non enregistrée a été retrouvée. <button type="button" class="link">Recommencer</button></p>')
}
let settingsDraft=null
// Toutes les factures émises d'une année, pour le comptable.
function exportBills(){
 const y=$('#period').value.slice(0,4),safe=x=>'"'+String(x??'').replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"',n=v=>(v/100).toFixed(2).replace('.',',')
 const rows=entries().filter(x=>Core.issued(x.q)&&x.q.date.endsWith(y)).sort((a,b)=>frenchDay(a.q.date).localeCompare(frenchDay(b.q.date))||a.q.id.localeCompare(b.q.id))
 if(!rows.length)return alert('Aucune facture émise en '+y+'.')
 const rates=[...new Set(rows.flatMap(x=>Core.taxesOf(x.q).map(t=>t.rate)))].sort((a,b)=>a-b)
 const csv=[['Numéro','Type','Date','Échéance','Client','SIREN','Chantier','Total HT',...rates.flatMap(r=>['Base HT '+num(r)+' %','TVA '+num(r)+' %']),'Total TVA','Total TTC','Reste dû'].join(';'),...rows.map(({q,j})=>[safe(q.id),safe(docName(q)),q.date,q.kind==='avoir'?'':plainDate(q.due),safe(q.client),safe(q.buyerSiren||''),safe(q.title||j.title),n(q.ht),...rates.flatMap(r=>{const t=Core.taxesOf(q).find(t=>t.rate===r);return [n(t?.base||0),n(t?.value||0)]}),n(q.tax),n(q.total),n(Core.left(j,q))].join(';'))].join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='Factures-'+y+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function offerSent(i,k){
 const q=jobs[i].docs[k],f=$('#sendDoc');if(!f||q.invoice||q.status!=='Brouillon'||f.querySelector('.sent8'))return
 f.insertAdjacentHTML('beforeend','<button type="button" class="wide sent8">C’est envoyé : marquer le devis « Envoyé »</button>');f.querySelector('.sent8').onclick=()=>changeStatus(i,k,'Envoyé')
}
async function copyReminder(i,k){
 const q=jobs[i].docs[k],box=$('dialog textarea')
 try{await navigator.clipboard.writeText(box.value)}catch{box.select();return toast('Texte sélectionné : copiez-le')}
 if(q.invoice){dialog.close();return toast('Message copié')}
 save(()=>record(jobs[i].docs[k],'Relance préparée'),()=>{manageDoc(i,k);toast('Message copié')})
}
// Quitter une saisie : on demande avant de perdre une note, des cotes ou un dessin.
let dirtyBox=false,dirtyPage=false,shownHash=location.hash
const leaveAsk=()=>confirm('Quitter sans enregistrer ?')
function closeBox(){if(dirtyBox&&!leaveAsk())return;dirtyBox=false;dialog.close()}
document.addEventListener('input',ev=>{if(ev.target.closest('#formBox,#editNote,#cash'))dirtyBox=true;if(ev.target.closest('#measures'))dirtyPage=true},true)
document.addEventListener('pointerdown',ev=>{if(ev.target.matches('.drawing canvas'))dirtyPage=true},true)
document.addEventListener('click',ev=>{
 if(!dirtyPage||!ev.target.closest('nav button,header button,header a,button.back'))return
 if(leaveAsk())dirtyPage=false;else{ev.preventDefault();ev.stopImmediatePropagation()}
},true)
dialog.addEventListener('cancel',ev=>{if(!dirtyBox)return;ev.preventDefault();closeBox()})
dialog.addEventListener('close',()=>{if(!dialog.open)dirtyBox=false})
// Le bouton retour du téléphone ferme d'abord la fenêtre ouverte, sans changer de page.
history.replaceState({page:1},'',location.href)
function goBack(){
 if(!history.state){dirtyPage=false;history.replaceState({page:1},'',location.href);dispatch();shownHash=location.hash;return} // lien ou adresse saisie : ce n'est pas un retour
 const stay=()=>history.pushState({page:1},'',shownHash||'#/accueil')
 if(dialog.open&&state){stay();closeBox();return}
 if(dirtyPage){if(!leaveAsk())return stay();dirtyPage=false}
 dispatch();shownHash=location.hash
}
const typing=()=>dialog.open||main.querySelector('form')||main.querySelector('canvas')
const pause=ms=>new Promise(ok=>setTimeout(ok,ms))
let saveWaits=false
// Une vérification automatique peut être en cours : on attend sa fin au lieu d'ignorer le geste.
async function whenFree(){
 if(saveWaits)return false
 saveWaits=true
 try{for(let n=0;busy&&n<150;n++){if(n===8)toast('Un instant, enregistrement en cours…');await pause(100)}}finally{saveWaits=false}
 if(busy)toast('Un enregistrement est encore en cours. Réessayez dans un instant.')
 return !busy
}
function dropHour(k){if(!confirm('Supprimer cette ligne de temps ?'))return;save(()=>job.hours.splice(k,1),()=>{sheet();hours()})}
function dropItem(k){if(!confirm('Retirer cet article de la liste ?'))return;save(()=>job.items.splice(k,1),materials)}
// Même client : ses coordonnées restent les mêmes dans tous ses chantiers.
const knownClient=name=>{const k=plainText(name).replace(/\s+/g,' ').trim();return jobs.find(j=>plainText(j.client).replace(/\s+/g,' ').trim()===k)}
const clientList=()=>'<datalist id="clientNames">'+[...new Set(jobs.map(j=>j.client))].map(c=>'<option value="'+e(c)+'"></option>').join('')+'</datalist>'
const phoneRule='pattern="[0-9+\\(\\) .\\/\\-]{6,25}" title="Des chiffres, avec ou sans espaces"'
const undoable=new Set()

// ---- Remise sur devis et factures directes ----
const discountLabel=(d,q)=>(q?.kind==="solde"?"Remise du devis":"Remise")+(d.type==='pct'?' '+num(d.value)+' %':'')
function readDiscount(){
 const f=$('#quote'),value=Math.round(Number(String(f.elements.remise.value).replace(',','.'))*100)/100
 return value>0?{type:f.elements.remiseType.value==='eur'?'eur':'pct',value}:null
}
function discountBox(q){
 const d=q&&Core.discountOf(q)
 return '<section class="edit" id="remise8"><b>Remise <small>(facultatif)</small></b><div class="pair"><label>Valeur<input name="remise" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0" value="'+(d?d.value:'')+'"></label><label>En<select name="remiseType"><option value="pct">% du total HT</option><option value="eur" '+(d?.type==='eur'?'selected':'')+'>€ hors taxes</option></select></label></div><output role="status"></output></section>'
}
function showDiscount(made){
 const wanted=readDiscount(),out=$('#remise8 output')
 out.textContent=!wanted?'':made.discount?'− '+money(made.discount.amount)+' HT, déduits avant la TVA':'Remise trop élevée : elle doit rester inférieure au total HT.'
}

// ---- Bulle des nouveautés ----
// La plus récente en premier. « at » : les comptes créés après cette date ne la voient pas.
const NEWS=[{id:'2026-12-25',at:Date.UTC(2026,11,25,16),title:'Mise à jour du 25 décembre 2026',short:'Remise sur les devis, avant / après à vos couleurs, synchronisation plus sûre.',items:[
 ['Remise sur les devis','En % ou en euros, sur un devis ou une facture directe. Elle apparaît sur le PDF.'],
 ['Avant / après à vos couleurs','Votre logo, votre couleur, format carré ou vertical, prêt à publier.'],
 ['Synchronisation','Ce que vous notez sur le téléphone part bien vers l’ordinateur, même après une coupure de réseau.'],
 ['Rien ne se perd','Un devis commencé est retrouvé. Pour une note, des cotes ou un dessin, une question s’affiche avant de quitter.'],
 ['Vos coordonnées sur les documents','Nom, métier, téléphone et e-mail se règlent dans Paramètres › Mes informations.'],
 ['Délais à votre main','Validité des devis et délai de paiement dans Paramètres › Assurance et règlement.'],
 ['Devis accepté','Il garde les informations du jour de l’accord, même si vos paramètres changent.'],
 ['Finances','Reliez un encaissement à sa facture et exportez les factures de l’année.'],
 ['Chantiers','Plusieurs photos à la fois, suppression annulable, heures et achats corrigibles.']]}]
function newsSeen(){try{localStorage.ctNews=NEWS[0].id}catch{}$('.news8')?.remove()}
function allNews(){newsSeen();popup('Nouveautés',NEWS.map(n=>'<p><b>'+n.title+'</b></p><ul class="newsList">'+n.items.map(([t,x])=>'<li><b>'+t+'</b><span>'+x+'</span></li>').join('')+'</ul>').join('')+btn('J’ai compris','dialog.close()','wide'))}
function showNews(){
 const n=NEWS[0],trial=state?.access?.trial
 if($('.news8')||!state||state.demo||localStorage.ctNews===n.id||trial&&trial-30*864e5>n.at)return
 const box=document.createElement('aside');box.className='news8';box.setAttribute('role','status')
 box.innerHTML='<div class="row"><b>Carnetéo a été mis à jour</b><button type="button" class="plain" aria-label="Fermer" onclick="newsSeen()">'+icons[8]+'</button></div><p>'+n.short+'</p><button type="button" class="newsGo" onclick="allNews()">Voir les nouveautés</button>'
 document.body.append(box)
}
