const $ = (id) => document.getElementById(id);
let activeTab = null;

async function getActiveTab() {
  const tabs = await chrome.tabs.query({active: true, currentWindow: true});
  return tabs[0];
}

function fillForm(data) {
  $("title").value = data.title || "";
  $("company").value = data.company || "";
  $("url").value = data.url || activeTab?.url || "";
  $("deadline").value = data.deadline || "";
}

$("detect").addEventListener("click", async () => {
  $("status").textContent = "Looking for job details…";
  try {
    activeTab = activeTab || await getActiveTab();
    const [result] = await chrome.scripting.executeScript({
      target: {tabId: activeTab.id},
      func: () => {
        const text = (el) => el?.textContent?.trim() || "";
        const first = (selectors) => {
          for (const selector of selectors) {
            const el = document.querySelector(selector);
            if (el && text(el)) return text(el);
          }
          return "";
        };
        const host = location.hostname;
        let title = "", company = "";
        if (host.includes("linkedin.com")) {
          title = first([".job-details-jobs-unified-top-card__job-title h1", ".jobs-unified-top-card__job-title", "h1"]);
          company = first([".job-details-jobs-unified-top-card__company-name", ".jobs-unified-top-card__company-name"]);
        } else if (host.includes("indeed.com")) {
          title = first(["h1[data-testid='jobsearch-JobInfoHeader-title']", "h1"]);
          company = first(["[data-testid='inlineHeader-companyName']", "[data-company-name='true']"]);
        } else if (host.includes("naukri.com")) {
          title = first([".styles_jd-header-title__rZwM1", "h1.styles_jd-header-title__rZwM1", "h1"]);
          company = first([".styles_jd-header-comp-name__MvqAi", "a.styles_jd-header-comp-name__MvqAi"]);
        } else {
          title = first(["h1", "[class*='job-title']", "[class*='职位']"]);
          company = first(["[class*='company-name']", "[class*='companyName']", "[class*='employer']"]);
        }
        const deadlineText = document.body.innerText.match(/(?:apply\s*by|application deadline|last date|deadline)\s*[:\-]?\s*([A-Za-z0-9, ]{5,25})/i);
        return {
          title: title || document.title.split("|")[0].trim(),
          company,
          url: location.href,
          deadlineText: deadlineText?.[1]?.trim() || ""
        };
      }
    });
    const data = result.result || {};
    fillForm(data);
    $("status").textContent = data.company
      ? "Details detected. Please review before saving."
      : "Some details were not found. Fill them in manually.";
  } catch (error) {
    $("status").textContent = "Could not read this page. Enter details manually.";
  }
});

$("jobForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const job = {
    id: crypto.randomUUID(),
    title: $("title").value.trim(),
    company: $("company").value.trim(),
    url: $("url").value.trim(),
    deadline: $("deadline").value,
    notes: $("notes").value.trim(),
    status: "Saved",
    createdAt: new Date().toISOString()
  };
  const {jobs = []} = await chrome.storage.local.get("jobs");
  jobs.unshift(job);
  await chrome.storage.local.set({jobs});
  if (job.deadline) {
    const reminder = new Date(`${job.deadline}T09:00:00`);
    reminder.setDate(reminder.getDate() - 1);
    if (reminder > new Date()) {
      await chrome.alarms.create(`deadline-${job.id}`, {when: reminder.getTime()});
    }
  }
  $("jobForm").reset();
  $("status").textContent = "Job saved successfully!";
});

$("openBoard").addEventListener("click", () => {
  chrome.tabs.create({url: chrome.runtime.getURL("dashboard.html")});
});

activeTab = await getActiveTab();
if (activeTab?.url?.startsWith("http")) {
  $("url").value = activeTab.url;
}