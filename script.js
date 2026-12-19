/* HIEP website content manager
   Change ADMIN_PASSWORD below before sharing. This client-side password is visible
   to anyone who inspects the JavaScript and is NOT real security.
*/
const ADMIN_PASSWORD = "HIEP2026";
const STORAGE_KEY = "hiepWebsiteContentV1";
const leaders = ["Steven Delre","Philipe Pajishvili","Davis Lewy","Neev Patel","Ray Chen","Tanish Patel"];
const defaults = {
  headline:"Make the biggest positive impact we can.",
  description:"A student-led organization across Union County high schools that is dedicated to using evidence, reason, and math to have the biggest positive impact we can with our limited resources.",
  classCode:"hzynftl3",
  team:leaders.map(name=>({name,role:"Leadership Team",email:""})),
  meetings:[]
};
let content = loadContent();
let adminSignedIn = false;
const $ = id => document.getElementById(id);
function loadContent(){try{return {...defaults,...JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}")}}catch{return structuredClone(defaults)}}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(content));render()}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
  document.querySelector(".hero h1").textContent=content.headline;
  document.querySelector(".hero .lead").textContent=content.description;
  $("classCode").textContent=content.classCode;
  $("meetingCount").textContent=`${content.meetings.length} meeting${content.meetings.length===1?"":"s"} logged`;
  $("teamGrid").innerHTML=content.team.map(p=>`<article class="person"><strong>${escapeHTML(p.name)}</strong><span>${escapeHTML(p.role||"Leadership Team")}</span>${p.email?`<br><a href="mailto:${escapeHTML(p.email)}">${escapeHTML(p.email)}</a>`:""}</article>`).join("");
  $("meetingList").innerHTML=content.meetings.length?content.meetings.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"")).map(m=>`<article class="meeting-card"><span class="meeting-date">${escapeHTML(m.date||"Date not provided")}</span><h3>${escapeHTML(m.title)}</h3><h4>Agenda</h4><p>${escapeHTML(m.agenda||"Not provided")}</p><h4>Meeting minutes</h4><p>${escapeHTML(m.minutes||"Not provided")}</p><h4>Activities and outcomes</h4><p>${escapeHTML(m.impact||"Not provided")}</p>${m.files?.length?`<div class="file-links">${m.files.map(f=>`<a download="${escapeHTML(f.name)}" href="${f.data}">${escapeHTML(f.name)}</a>`).join("")}</div>`:""}</article>`).join(""):`<div class="empty-state">No meetings have been published yet. Leadership can add the first record through Admin sign in.</div>`;
}
function openAdmin(){if(adminSignedIn){$("adminDialog").showModal()}else{$("loginDialog").showModal();$("adminPassword").focus()}}
$("adminOpen").addEventListener("click",openAdmin);
$("loginForm").addEventListener("submit",e=>{e.preventDefault();if($("adminPassword").value===ADMIN_PASSWORD){adminSignedIn=true;$("loginError").textContent="";$("adminPassword").value="";$("loginDialog").close();populateEditor();$("adminDialog").showModal()}else{$("loginError").textContent="That password is not correct."}});
$("adminClose").addEventListener("click",()=>$("adminDialog").close());
$("logout").addEventListener("click",()=>{adminSignedIn=false;$("adminDialog").close()});
$("copyCode").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(content.classCode);$("copyCode").textContent="Copied!"}catch{$("copyCode").textContent="Code: "+content.classCode}setTimeout(()=>$("copyCode").textContent="Copy class code",1800)});
function populateEditor(){
  $("editTagline").value=content.headline;$("editDescription").value=content.description;$("editClassCode").value=content.classCode;
  $("teamEditor").innerHTML=content.team.map((p,i)=>`<div class="team-edit-row"><label>Name<input data-team="${i}" data-field="name" value="${escapeHTML(p.name)}"></label><label>Role<input data-team="${i}" data-field="role" value="${escapeHTML(p.role)}"></label><label>Email<input type="email" data-team="${i}" data-field="email" value="${escapeHTML(p.email)}"></label></div>`).join("");
}
$("saveHome").addEventListener("click",()=>{content.headline=$("editTagline").value.trim();content.description=$("editDescription").value.trim();content.classCode=$("editClassCode").value.trim();save();alert("Homepage content saved in this browser.")});
$("saveTeam").addEventListener("click",()=>{document.querySelectorAll("[data-team]").forEach(input=>{content.team[Number(input.dataset.team)][input.dataset.field]=input.value.trim()});save();alert("Team details saved in this browser.")});
$("addMeeting").addEventListener("click",async()=>{
  const title=$("meetingTitle").value.trim();if(!title){alert("Please add a meeting title.");return}
  const files=await Promise.all([...$("meetingFiles").files].map(file=>new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve({name:file.name,data:reader.result});reader.onerror=()=>resolve(null);reader.readAsDataURL(file)})));
  content.meetings.push({date:$("meetingDate").value,title,agenda:$("meetingAgenda").value.trim(),minutes:$("meetingMinutes").value.trim(),impact:$("meetingImpact").value.trim(),files:files.filter(Boolean)});
  try{save();alert("Meeting record saved in this browser.");$("meetingTitle").value="";$("meetingAgenda").value="";$("meetingMinutes").value="";$("meetingImpact").value="";$("meetingFiles").value=""}catch(err){alert("The browser could not store this record. Try smaller attachments or export a backup.");}
});
$("exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(content,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="hiep-content-backup.json";a.click();URL.revokeObjectURL(a.href)});
document.querySelector(".menu-toggle").addEventListener("click",()=>{const nav=document.querySelector(".nav");nav.classList.toggle("open");document.querySelector(".menu-toggle").setAttribute("aria-expanded",nav.classList.contains("open"))});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav").classList.remove("open")));
$("year").textContent=new Date().getFullYear();render();
