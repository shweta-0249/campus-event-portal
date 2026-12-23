const EVENTS=[
{id:"hackathon",title:"CodeSprint Hackathon",category:"Technical",date:"23 Jan 2027",time:"10:00 AM",venue:"Innovation Block",description:"Team up, solve real-world challenges and turn your ideas into working prototypes.",seats:80,theme:"lime",symbol:"</>"},
{id:"bands",title:"Battle of Bands",category:"Cultural",date:"23 Jan 2027",time:"05:30 PM",venue:"Central Lawn",description:"Bring your sound, own the stage and cheer for the next campus music sensation.",seats:120,theme:"orange",symbol:"♫"},
{id:"design",title:"UI/UX Design Jam",category:"Workshop",date:"24 Jan 2027",time:"11:00 AM",venue:"Design Studio",description:"Explore user-first design, build a quick prototype and get feedback from mentors.",seats:45,theme:"blue",symbol:"✳"},
{id:"quiz",title:"Brainwave Quiz",category:"Technical",date:"24 Jan 2027",time:"02:00 PM",venue:"Seminar Hall",description:"A fast-paced quiz covering technology, pop culture, science and everything in between.",seats:60,theme:"lavender",symbol:"?"},
{id:"dance",title:"Move & Groove",category:"Cultural",date:"25 Jan 2027",time:"04:00 PM",venue:"Open Air Theatre",description:"Solo or group — bring your best moves to the festival dance floor.",seats:100,theme:"pink",symbol:"✦"},
{id:"ai",title:"AI for Everyone",category:"Workshop",date:"25 Jan 2027",time:"10:30 AM",venue:"Computer Lab 2",description:"A beginner-friendly session on practical AI tools, prompts and responsible use.",seats:50,theme:"yellow",symbol:"AI"}
];
const KEY="campusvibe_registrations_v1";let activeFilter="All";
const $=selector=>document.querySelector(selector);
const readRegistrations=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
const saveRegistrations=items=>localStorage.setItem(KEY,JSON.stringify(items));
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderEvents(){
 const query=$("#eventSearch").value.trim().toLowerCase();
 const filtered=EVENTS.filter(event=>(activeFilter==="All"||event.category===activeFilter)&&`${event.title} ${event.category} ${event.venue} ${event.description}`.toLowerCase().includes(query));
 $("#eventGrid").innerHTML=filtered.map(event=>`<article class="card"><div class="visual ${event.theme}"><small>${event.category.toUpperCase()} · CAMPUS FEST</small><b>${event.symbol}</b></div><div class="cardbody"><div class="meta"><span>${event.date} · ${event.time}</span><span>${event.category}</span></div><h3>${event.title}</h3><p>${event.description}</p><div class="cardfoot"><span>⌖ ${event.venue} · ${event.seats} seats</span><button data-register="${event.id}" type="button">Register ↗</button></div></div></article>`).join("");
 $("#emptyEvents").classList.toggle("hidden",filtered.length>0);
}
function renderOptions(){$("#eventSelect").innerHTML='<option value="">Select an event</option>'+EVENTS.map(e=>`<option value="${e.id}">${e.title}</option>`).join("")}
function renderRegistrations(){
 const items=readRegistrations();
 $("#registrationList").innerHTML=items.length?items.map(r=>`<article class="registration"><div><strong>${escapeHTML(r.name)}</strong><small>${escapeHTML(r.eventTitle)} · ${escapeHTML(r.email)}</small><small>Confirmation: ${escapeHTML(r.code)}</small></div><button type="button" data-cancel="${r.code}">Cancel</button></article>`).join(""):'<p class="muted">Your registrations will appear here after you sign up.</p>';
}
function error(id,message){$("#"+id).textContent=message}
function clearErrors(){["nameError","emailError","idError","eventError","consentError"].forEach(id=>error(id,""))}
document.addEventListener("DOMContentLoaded",()=>{
 renderOptions();renderEvents();renderRegistrations();$("#year").textContent=new Date().getFullYear();
 $("#eventSearch").addEventListener("input",renderEvents);
 document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{activeFilter=button.dataset.filter;document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b===button));renderEvents()}));
 $("#eventGrid").addEventListener("click",e=>{const button=e.target.closest("[data-register]");if(!button)return;$("#eventSelect").value=button.dataset.register;$("#register").scrollIntoView({behavior:"smooth"});$("#eventSelect").focus({preventScroll:true})});
 $("#registrationForm").addEventListener("submit",e=>{
  e.preventDefault();clearErrors();const form=e.currentTarget;
  const data={name:form.studentName.value.trim(),email:form.studentEmail.value.trim(),studentId:form.studentId.value.trim(),eventId:form.eventSelect.value,department:form.department.value,consent:$("#consent").checked};
  const status=$("#formStatus");status.textContent="";
  let valid=true;
  if(data.name.length<2){error("nameError","Please enter your full name.");valid=false}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){error("emailError","Enter a valid email address.");valid=false}
  if(data.studentId.length<3){error("idError","Enter a valid student ID.");valid=false}
  if(!EVENTS.some(event=>event.id===data.eventId)){error("eventError","Please select an event.");valid=false}
  if(!data.consent){error("consentError","Please confirm your details.");valid=false}
  if(!valid){status.textContent="Please correct the highlighted fields.";return}
  const selected=EVENTS.find(event=>event.id===data.eventId),items=readRegistrations();
  if(items.some(r=>r.eventId===data.eventId&&r.email.toLowerCase()===data.email.toLowerCase())){error("emailError","This email is already registered for this event.");return}
  const registration={...data,eventTitle:selected.title,code:"CV"+Date.now().toString().slice(-7)};
  saveRegistrations([...items,registration]);form.reset();status.textContent=`You're on the list! Confirmation code: ${registration.code}`;renderRegistrations();
 });
 $("#registrationList").addEventListener("click",e=>{const button=e.target.closest("[data-cancel]");if(!button)return;saveRegistrations(readRegistrations().filter(r=>r.code!==button.dataset.cancel));renderRegistrations()});
 $("#clearRegistrations").addEventListener("click",()=>{if(readRegistrations().length&&confirm("Clear all demo registrations saved in this browser?")){saveRegistrations([]);renderRegistrations()}});
 const menu=$("#menuToggle"),links=$("#navLinks");menu.addEventListener("click",()=>{const open=links.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
 links.addEventListener("click",e=>{if(e.target.closest("a")){links.classList.remove("open");menu.setAttribute("aria-expanded","false")}});
});