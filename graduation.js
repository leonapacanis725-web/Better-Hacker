(function () {
  "use strict";
  const STORAGE_KEY = "betterHackerGraduationGuidesV1";
  const requirements = [
    { group: "Core lessons", items: [
      ["betterHackerFundamentalsComplete", "Cybersecurity Fundamentals", "#fundamentals-lesson"],
      ["betterHackerNetworkingComplete", "Networking", "#networking-lesson"],
      ["betterHackerLinuxComplete", "Linux", "#linux-lesson"],
      ["betterHackerWebSecurityComplete", "Web Security", "#web-security-lesson"],
      ["betterHackerCryptographyComplete", "Cryptography", "#cryptography-lesson"],
      ["betterHackerActiveDirectoryComplete", "Active Directory", "#active-directory-lesson"],
      ["betterHackerSocComplete", "SOC & SIEM", "#soc-siem-lesson"],
      ["betterHackerSecurityTestingComplete", "Security Testing", "#security-testing-lesson"]
    ]},
    { group: "Supplemental lessons", items: [
      ["betterHackerComputerToolsLessonComplete", "Computer Fundamentals & Security Tools", "#computer-tools-lesson"],
      ["betterHackerIncidentResponseLessonComplete", "Incident Response", "#incident-response-lesson"]
    ]},
    { group: "Practice tracks", items: [
      ["betterHackerPracticeReconnaissanceComplete", "Reconnaissance", "#practice-reconnaissance"],
      ["betterHackerPracticeNetworkAnalysisComplete", "Network Analysis", "#practice-network-analysis"],
      ["betterHackerPracticeLinuxChallengesComplete", "Linux Challenges", "#practice-linux-challenges"],
      ["betterHackerPracticeDefensiveSecurityComplete", "Defensive Security", "#practice-defensive-security"]
    ]},
    { group: "Defensive investigations", items: [
      ["betterHackerSocInvestigationComplete", "SOC Alert Investigation", "#investigation-soc"],
      ["betterHackerNetworkInvestigationComplete", "Network Traffic Investigation", "#investigation-network"],
      ["betterHackerPhishingInvestigationComplete", "Phishing Email Investigation", "#investigation-phishing"],
      ["betterHackerWindowsInvestigationComplete", "Windows / Active Directory Investigation", "#investigation-windows"],
      ["betterHackerMalwareInvestigationComplete", "Malware Investigation", "#investigation-malware"],
      ["betterHackerBruteForceInvestigationComplete", "Brute Force Investigation", "#investigation-brute-force"],
      ["betterHackerWebAttackInvestigationComplete", "Web Attack Investigation", "#investigation-web-attack"]
    ]},
    { group: "Better Hacker field guides", guides: [
      ["ssh-failed-login-auth-log.html", "Find Failed SSH Logins in Linux auth.log"],
      ["windows-security-event-ids-4624-4625-1102.html", "Windows Event IDs 4624, 4625 & 1102"],
      ["common-cybersecurity-mistakes-beginners-should-avoid.html", "Common Cybersecurity Mistakes Beginners Should Avoid"],
      ["linux-file-permissions-0644-vs-0600.html", "Linux Permissions: 0644 vs 0600"],
      ["wireshark-icmp-traffic-analysis.html", "Analyze ICMP Traffic in Wireshark"],
      ["curl-tls-security-headers.html", "Inspect TLS & Security Headers with curl"],
      ["beginner-cybersecurity-portfolio-projects.html", "Build a Beginner Cybersecurity Portfolio"],
      ["how-to-write-cybersecurity-investigation-report.html", "Write a Cybersecurity Investigation Report"]
    ]}
  ];
  const total = requirements.reduce((sum, group) => sum + (group.items || group.guides).length, 0);
  const dashboard = document.getElementById("dashboard");
  if (!dashboard) return;
  const section = document.createElement("section");
  section.id = "graduation";
  section.className = "graduation-panel";
  section.setAttribute("aria-labelledby", "graduation-title");
  section.innerHTML = '<p class="section-label">YOUR FINISH LINE</p><h2 id="graduation-title">Better Hacker Graduation</h2>' +
    '<p class="section-intro">Complete every required lesson, practice track, investigation, and field guide to earn your Better Hacker Certificate of Completion — Cybersecurity Foundations. Free and Pro learners have the same graduation requirements.</p>' +
    '<div class="graduation-progress"><strong id="graduation-count">0 / ' + total + ' completed</strong><div class="graduation-track" role="progressbar" aria-label="Graduation progress" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="0"><span id="graduation-fill"></span></div></div>' +
    '<div id="graduation-checklist"></div><div class="graduation-unlock" id="graduation-unlock" aria-live="polite"></div>' +
    '<div class="graduation-certificate" id="graduation-certificate" hidden></div>' +
    '<p class="graduation-disclaimer">Progress and the certificate are stored/generated in this browser. Because completion is browser-local, it can be edited or cleared and is not independently verified across devices. This is an educational certificate of completion, not an accredited degree, professional license, or third-party industry certification.</p>';
  dashboard.appendChild(section);
  let guideProgress = {};
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved && saved.version === 1 && saved.guides && typeof saved.guides === "object") guideProgress = saved.guides;
  } catch (_) {}
  const list = section.querySelector("#graduation-checklist");
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function isComplete(item) {
    return item.length === 3 ? localStorage.getItem(item[0]) === "true" : guideProgress[item[0]] === true;
  }
  function render() {
    let completed = 0;
    list.innerHTML = requirements.map(group => {
      const rows = (group.items || group.guides).map(item => {
        const done = isComplete(item);
        if (done) completed++;
        const isActivity = item.length === 3;
        const href = isActivity ? item[2] : "/guides/" + item[0];
        return '<li class="' + (done ? "is-complete" : "") + '"><label><input type="checkbox" data-guide="' + (isActivity ? "" : escapeHtml(item[0])) + '" ' + (done ? "checked disabled" : "") + '> <span>' + escapeHtml(item[1]) + '</span></label>' +
          (isActivity ? '<a href="' + href + '">Open activity</a>' : '<a href="' + href + '" target="_blank" rel="noopener">Read guide</a>') + '</li>';
      }).join("");
      return '<div class="graduation-group"><h3>' + escapeHtml(group.group) + '</h3><ul>' + rows + '</ul></div>';
    }).join("");
    const count = section.querySelector("#graduation-count");
    const bar = section.querySelector(".graduation-track");
    count.textContent = completed + " / " + total + " completed";
    bar.setAttribute("aria-valuenow", String(completed));
    bar.querySelector("span").style.width = Math.round(completed / total * 100) + "%";
    const unlocked = completed === total;
    section.querySelector("#graduation-unlock").innerHTML = unlocked
      ? '<h3>🎓 Graduation unlocked!</h3><p>You completed every Better Hacker graduation requirement.</p><label for="graduate-name">Name for your certificate</label><input id="graduate-name" maxlength="100" autocomplete="name" placeholder="Enter your name"><button type="button" class="primary-button" id="create-certificate">Create my certificate</button>'
      : '<p>' + (total - completed) + ' requirements remaining. Complete every item to unlock your diploma.</p>';
    const create = section.querySelector("#create-certificate");
    if (create) create.addEventListener("click", createCertificate);
  }
  function createCertificate() {
    const name = section.querySelector("#graduate-name").value.trim();
    if (!name) { section.querySelector("#graduate-name").focus(); return; }
    const date = new Intl.DateTimeFormat("en-US", {year:"numeric",month:"long",day:"numeric"}).format(new Date());
    const certificate = section.querySelector("#graduation-certificate");
    certificate.hidden = false;
    certificate.innerHTML = '<div class="certificate-sheet"><p class="certificate-brand">BETTER HACKER</p><p class="certificate-kicker">CERTIFICATE OF COMPLETION</p><h2>Cybersecurity Foundations</h2><p class="certificate-presented">This certificate is proudly presented to</p><h1>' + escapeHtml(name) + '</h1><p>for completing all required Better Hacker lessons, supplemental learning, practice tracks, defensive investigations, and field guides.</p><p class="certificate-date">Completed ' + date + '</p><p class="certificate-note">Local browser-generated certificate · Completion is not independently verified</p></div><button type="button" class="primary-button no-print" id="print-certificate">Print / Save as PDF</button>';
    certificate.querySelector("#print-certificate").addEventListener("click", function () { window.print(); });
    certificate.scrollIntoView({behavior:"smooth",block:"center"});
  }
  list.addEventListener("change", function (event) {
    const input = event.target;
    if (!input.matches("input[data-guide]") || !input.checked) return;
    const id = input.getAttribute("data-guide");
    if (!id) return;
    guideProgress[id] = true;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({version:1,guides:guideProgress})); } catch (_) {}
    render();
  });
  window.addEventListener("storage", render);
  render();
})();