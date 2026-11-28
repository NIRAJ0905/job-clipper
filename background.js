chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (!alarm.name.startsWith("deadline-")) return;
  const id = alarm.name.replace("deadline-", "");
  const {jobs = []} = await chrome.storage.local.get("jobs");
  const job = jobs.find((item) => item.id === id);
  if (!job) return;
  chrome.notifications.create(`notice-${id}`, {
    type: "basic",
    iconUrl: "icon128.png",
    title: "Job application deadline tomorrow",
    message: `${job.title} at ${job.company}`,
    priority: 2
  });
});