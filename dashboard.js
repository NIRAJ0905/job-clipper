const STATUSES = ["Saved", "Applied", "Interview", "Result"];
const $ = (id) => document.getElementById(id);
let jobs = [];

async function loadJobs() {
  ({jobs = []} = await chrome.storage.local.get("jobs"));
  render();
}
function esc(value="") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function render() {
  const query = $("search").value.trim().toLowerCase();
  const visible = jobs.filter(j => `${j.title} ${j.company} ${j.notes}`.toLowerCase().includes(query));
  $("count").textContent = `${visible.length} job${visible.length===1?"":"s"}`;
  $("summary").innerHTML = `<div class="stat"><strong>${jobs.length}</strong><span>Total opportunities</span></div>` +
    STATUSES.map(s => `<div class="stat"><strong>${jobs.filter(j=>j.status===s).length}</strong><span>${s}</span></div>`).join("");
  $("board").innerHTML = STATUSES.map(status => {
    const cards = visible.filter(j => j.status === status);
    return `<section class="column"><h2>${status}<span>${cards.length}</span></h2><div class="dropzone" data-status="${status}">
      ${cards.map(j => `<article class="job-card" draggable="true" data-id="${esc(j.id)}">
        <h3>${esc(j.title)}</h3><div class="company">${esc(j.company)}</div>
        ${j.deadline ? `<div class="meta">Deadline: ${esc(j.deadline)}</div>` : ""}
        ${j.url ? `<a href="${esc(j.url)}" target="_blank" rel="noopener">Open job page ↗</a>` : ""}
        ${j.notes ? `<p class="notes">${esc(j.notes)}</p>` : ""}
        <div class="card-actions"><button data-edit="${esc(j.id)}">Edit</button><button class="delete" data-delete="${esc(j.id)}">Delete</button></div>
      </article>`).join("")}
    </div></section>`;
  }).join("");
  document.querySelectorAll(".job-card").forEach(card => {
    card.addEventListener("dragstart", e => e.dataTransfer.setData("text/plain", card.dataset.id));
  });
  document.querySelectorAll(".dropzone").forEach(zone => {
    zone.addEventListener("dragover", e => {e.preventDefault(); zone.style.background="#dce6ff";});
    zone.addEventListener("dragleave", () => zone.style.background="");
    zone.addEventListener("drop", async e => {
      e.preventDefault(); zone.style.background="";
      const job = jobs.find(j => j.id === e.dataTransfer.getData("text/plain"));
      if (job) {job.status = zone.dataset.status; await save();}
    });
  });
  document.querySelectorAll("[data-delete]").forEach(btn => btn.addEventListener("click", async () => {
    if (confirm("Delete this saved job?")) {jobs = jobs.filter(j=>j.id!==btn.dataset.delete); await save();}
  }));
  document.querySelectorAll("[data-edit]").forEach(btn => btn.addEventListener("click", async () => {
    const job = jobs.find(j=>j.id===btn.dataset.edit);
    const title = prompt("Job title", job.title); if (title === null) return;
    const company = prompt("Company", job.company); if (company === null) return;
    const deadline = prompt("Deadline (YYYY-MM-DD, or blank)", job.deadline || ""); if (deadline === null) return;
    const notes = prompt("Notes", job.notes || ""); if (notes === null) return;
    job.title=title.trim(); job.company=company.trim(); job.deadline=deadline.trim(); job.notes=notes.trim();
    await save();
  }));
}
async function save(){await chrome.storage.local.set({jobs});render();}
$("search").addEventListener("input", render);
$("addToggle").addEventListener("click", () => $("addPanel").classList.toggle("hidden"));
$("manualForm").addEventListener("submit", async e => {
  e.preventDefault();
  jobs.unshift({id:crypto.randomUUID(),title:$("mTitle").value.trim(),company:$("mCompany").value.trim(),url:$("mUrl").value.trim(),deadline:$("mDeadline").value,notes:$("mNotes").value.trim(),status:$("mStatus").value,createdAt:new Date().toISOString()});
  const job=jobs[0];
  if(job.deadline){const d=new Date(`${job.deadline}T09:00:00`);d.setDate(d.getDate()-1);if(d>new Date())await chrome.alarms.create(`deadline-${job.id}`,{when:d.getTime()});}
  await save();e.target.reset();$("addPanel").classList.add("hidden");
});
$("export").addEventListener("click", () => {
  const columns=["title","company","url","deadline","status","notes","createdAt"];
  const csv=[columns.join(","),...jobs.map(j=>columns.map(k=>`"${String(j[k]??"").replace(/"/g,'""')}"`).join(","))].join("\r\n");
  const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="job-clipper-applications.csv";a.click();URL.revokeObjectURL(url);
});
loadJobs();