import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, limit, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const translations={ta:{moderate:"மிதமான",low:"குறைவு",attention:"கவனம் தேவை",traffic:"போக்குவரத்து நெரிசல்",flood:"வெள்ள அபாயம்",waste:"குப்பை புகார்கள்",report:"பிரச்சினையைப் புகாரளிக்கவும்"}};
const english={moderate:"Moderate",low:"Low",attention:"Needs attention",traffic:"Traffic congestion",flood:"Flood risk",waste:"Waste reports",report:"Report an issue"};
document.querySelector("#language").addEventListener("change",e=>{const words=e.target.value==="ta"?translations.ta:english;document.querySelectorAll("[data-key]").forEach(el=>{const key=el.dataset.key;if(words[key])el.textContent=words[key]})});
const reportDialog=document.querySelector("#reportDialog"),infoDialog=document.querySelector("#infoDialog"),reportList=document.querySelector("#reportList"),statusEl=document.querySelector("#connectionStatus");
const toast=message=>{const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2800)};
document.querySelector("#openReport").addEventListener("click",()=>reportDialog.showModal());
document.querySelector("#closeReport").addEventListener("click",()=>reportDialog.close());
document.querySelector("#riskInfo").addEventListener("click",()=>infoDialog.showModal());
document.querySelector("#updated").textContent="Updated "+new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});

let db=null, reportCollection=null, firebaseReady=false;
const renderReport=(data,id)=>{const row=document.createElement("div");row.className="report";const icon=document.createElement("span");icon.className="symbol blue";icon.textContent="●";const content=document.createElement("div"),title=document.createElement("b"),sub=document.createElement("small");title.textContent=data.type||"Community report";const when=data.createdAt?.toDate?data.createdAt.toDate().toLocaleString(): "Recently submitted";sub.textContent=(data.area||"Area not specified")+" · "+when;content.append(title,sub);const badge=document.createElement("span");badge.className="pill info";badge.textContent=data.status||"New";row.append(icon,content,badge);row.dataset.reportId=id||"";return row;};
const showEmpty=()=>{if(!reportList.children.length){const p=document.createElement("p");p.className="muted";p.textContent="No community reports yet. Be the first to report an issue.";reportList.replaceChildren(p);}};
const localKey="citypulse_local_reports_v1";
const loadLocal=()=>{try{return JSON.parse(localStorage.getItem(localKey)||"[]")}catch{return []}};
const saveLocal=items=>localStorage.setItem(localKey,JSON.stringify(items));
const renderLocal=()=>{const items=loadLocal();reportList.replaceChildren(...items.map(item=>renderReport(item,item.id)));showEmpty();};

const configReady=firebaseConfig && firebaseConfig.apiKey && !String(firebaseConfig.apiKey).includes("YOUR_");
if(configReady){
 try{
  const app=getApps().length?getApps()[0]:initializeApp(firebaseConfig);
  const auth=getAuth(app);db=getFirestore(app);
  await signInAnonymously(auth);
  firebaseReady=true;reportCollection=collection(db,"cityReports");
  statusEl.textContent="Firebase connected · reports sync";
  onSnapshot(query(reportCollection,orderBy("createdAt","desc"),limit(50)),snapshot=>{
   const rows=snapshot.docs.map(doc=>renderReport(doc.data(),doc.id));
   reportList.replaceChildren(...rows);showEmpty();
  },error=>{console.error("Firestore listener:",error);statusEl.textContent="Firebase read unavailable";toast("Could not load cloud reports. Check Firestore rules.");});
 }catch(error){console.error("Firebase setup:",error);statusEl.textContent="Firebase setup incomplete";renderLocal();toast("Firebase could not connect. Local demo mode is active.");}
}else{statusEl.textContent="Local demo · Firebase setup needed";renderLocal();}

document.querySelector("#reportForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const area=document.querySelector("#issueArea").value.trim(),type=document.querySelector("#issueType").value,details=document.querySelector("#issueDetails").value.trim();
 if(!area)return;
 const payload={type,area,details:details.slice(0,500),status:"New"};
 const button=e.submitter;button.disabled=true;button.textContent="Submitting…";
 try{
  if(firebaseReady){await addDoc(reportCollection,{...payload,createdAt:serverTimestamp()});toast("Report saved to CityPulse cloud.");}
  else{const items=loadLocal();items.unshift({...payload,id:crypto.randomUUID(),createdAt:new Date().toISOString()});saveLocal(items);renderLocal();toast("Saved on this device. Configure Firebase to sync across devices.");}
  reportDialog.close();e.target.reset();
 }catch(error){console.error("Report submission:",error);toast("Could not save report. Please try again.");}
 finally{button.disabled=false;button.textContent="Submit report";}
});

const rainfall=document.querySelector("#rainfall"),drainage=document.querySelector("#drainage");
function updateEstimate(){const mm=Number(rainfall.value),extra=Number(drainage.value),score=Math.min(100,Math.round(10+mm*.55+extra));document.querySelector("#rainValue").textContent=mm;document.querySelector("#estimateScore").textContent=score+" / 100";const band=document.querySelector("#estimateBand"),copy=document.querySelector("#estimateText");if(score<35){band.className="pill good";band.textContent="Low scenario risk";copy.textContent="Lower illustrative risk under these assumptions. Continue following official local alerts."}else if(score<65){band.className="pill warn";band.textContent="Moderate scenario risk";copy.textContent="Conditions could become concerning in this demo scenario. Check verified weather and civic updates."}else{band.className="pill danger";band.textContent="High scenario risk";copy.textContent="This demo scenario flags elevated concern. It is not an emergency warning; follow official authorities."}}
rainfall.addEventListener("input",updateEstimate);drainage.addEventListener("change",updateEstimate);updateEstimate();
