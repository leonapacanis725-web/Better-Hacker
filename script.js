// Better Hacker Interactive Features

document.addEventListener("DOMContentLoaded", function () {
  const localStorage = BetterHackerStorage.create(function () { return globalThis.localStorage; }, function (message) {
    const status = document.querySelector("#storage-status");
    if (status) { status.textContent = message; status.hidden = !message; }
  });
  globalThis.BetterHackerSessionStorage = localStorage;


  // The fixed navigation wraps on narrow screens; keep anchor destinations visible.
  const navigationBar = document.querySelector(".navbar");
  if (navigationBar && document.documentElement) {
    const updateNavigationOffset = function () {
      document.documentElement.style.setProperty("--navigation-offset", Math.ceil(navigationBar.getBoundingClientRect().height) + 16 + "px");
    };
    updateNavigationOffset();
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(updateNavigationOffset).observe(navigationBar);
    else window.addEventListener("resize", updateNavigationOffset);
  }

  const LESSON_PROGRESS = Object.freeze([
    { key: "betterHackerFundamentalsComplete", target: "#fundamentals-lesson", name: "Cybersecurity Fundamentals", check: "#fundamentals-check-result", next: "#networking-lesson", nextName: "Networking" },
    { key: "betterHackerNetworkingComplete", target: "#networking-lesson", name: "Networking", check: "#network-check-result", next: "#linux-lesson", nextName: "Linux" },
    { key: "betterHackerLinuxComplete", target: "#linux-lesson", name: "Linux", check: "#linux-check-result", next: "#web-security-lesson", nextName: "Web Security" },
    { key: "betterHackerWebSecurityComplete", target: "#web-security-lesson", name: "Web Security", check: "#web-check-result", next: "#cryptography-lesson", nextName: "Cryptography" },
    { key: "betterHackerCryptographyComplete", target: "#cryptography-lesson", name: "Cryptography", check: "#crypto-check-result", next: "#active-directory-lesson", nextName: "Active Directory" },
    { key: "betterHackerActiveDirectoryComplete", target: "#active-directory-lesson", name: "Active Directory", check: "#ad-check-result", next: "#soc-siem-lesson", nextName: "SOC & SIEM" },
    { key: "betterHackerSocComplete", target: "#soc-siem-lesson", name: "SOC & SIEM", check: "#soc-check-result", next: "#security-testing-lesson", nextName: "Security Testing" },
    { key: "betterHackerSecurityTestingComplete", target: "#security-testing-lesson", name: "Security Testing", check: "#testing-check-result", next: "#labs", nextName: "Guided Exercises" }
  ]);

  const EXTENSION_LESSONS = Object.freeze([
    { id: "computer-tools", key: "betterHackerComputerToolsLessonComplete", target: "#computer-tools-lesson", name: "Computer Fundamentals & Security Tools", answer: "observe", next: "#labs", hint: "Start by observing rather than changing the system.", lookFor: "the process identity, parent, user, time, and connections" },
    { id: "incident-response", key: "betterHackerIncidentResponseLessonComplete", target: "#incident-response-lesson", name: "Incident Response", answer: "approved-containment", next: "#soc-siem-lesson", hint: "Use the authorized plan to limit harm while preserving evidence.", lookFor: "validation, evidence preservation, and proportionate containment" }
  ]);

  const PRACTICE_LESSONS = Object.freeze([
    {
      "id": "reconnaissance",
      "key": "betterHackerPracticeReconnaissanceComplete",
      "target": "#practice-reconnaissance",
      "name": "Reconnaissance",
      "answer": "complete",
      "answers": [
        "0",
        "0",
        "0"
      ],
      "hint": "Separate what the records reveal from what you are allowed to do.",
      "lookFor": "Record A reveals a version and age; neither record authorizes an active check.",
      "explanation": "Reviewing supplied records is passive and within scope. The old version label merits owner review but does not prove a vulnerability or compromise. Active interaction requires explicit permission."
    },
    {
      "id": "network-analysis",
      "key": "betterHackerPracticeNetworkAnalysisComplete",
      "target": "#practice-network-analysis",
      "name": "Network Analysis",
      "answer": "complete",
      "answers": [
        "0",
        "0",
        "0",
        "0"
      ],
      "hint": "Read the columns before interpreting the pattern.",
      "lookFor": "The last row repeats rapidly against port 22, unlike the DNS-then-web baseline.",
      "explanation": "The last row is TCP from 10.0.0.99 to destination port 22. Sixty attempts in ten seconds without approved maintenance justify investigation, not a claim of confirmed compromise. DNS followed by HTTP fits the supplied normal baseline."
    },
    {
      "id": "linux-challenges",
      "key": "betterHackerPracticeLinuxChallengesComplete",
      "target": "#practice-linux-challenges",
      "name": "Linux Challenges",
      "answer": "complete",
      "answers": [
        "0",
        "0",
        "0",
        "0"
      ],
      "hint": "Read each command’s output; keep observation separate from modification.",
      "lookFor": "Permissions split into rw-, r--, ---; the process row names both its PID and owner.",
      "explanation": "whoami identifies learner. The file grants owner read/write, group read, and no permissions to others. find locates auth.log; ps shows analyst’s PID 2410. A password request warrants documentation and reporting, not deletion or credential sharing."
    },
    {
      "id": "defensive-security",
      "key": "betterHackerPracticeDefensiveSecurityComplete",
      "target": "#practice-defensive-security",
      "name": "Defensive Security",
      "answer": "complete",
      "answers": [
        "0",
        "0",
        "0",
        "0"
      ],
      "hint": "Order the records, then correlate the repeated account and source with the later changes.",
      "lookFor": "E103 follows the failures; E104 and E105 create and elevate backup-helper.",
      "explanation": "The timeline links demo-admin at 192.0.2.44 to later creation and elevation of backup-helper. Unscheduled changes following failures merit investigation. Preserve event IDs and timestamps, verify ownership/authorization, and use approved containment; the logs alone do not prove who operated the account."
    },
    {
      id:"python-log-review", key:"betterHackerPracticePythonLogReviewComplete", target:"#practice-python-log-review", name:"Python Log Review",
      answer:"complete", answers:["0","1"], skills:["Python","Log analysis","Evidence correlation"], tools:["Python","CSV log parsing"],
      intro:"Practice reading a small Python log-filtering example. The code and records are simulated; nothing is executed.",
      evidence:'SIMULATED CSV rows\ntime,user,result\n09:01,alex,success\n09:02,alex,failed\n09:03,sam,failed\n\nPython example: failed = [row for row in rows if row["result"] == "failed"]',
      questions:[
        {prompt:"Which rows does the filter select?",options:["Rows whose result is failed","Every row from alex","Only rows after 09:02"]},
        {prompt:"What is the safest conclusion from two failed rows?",options:["Two failures are evidence to review, not proof of compromise","The accounts are compromised","Delete the failed records"]}
      ],
      hint:"Read the field named in the condition, then separate the count from any unsupported conclusion.", lookFor:"The condition checks result, and the records show two failures.",
      explanation:"The example selects rows whose result equals failed. Two failed rows are observations to correlate with other evidence; they do not prove compromise. This is a reading exercise, not a Python runtime."
    },
    {
      id:"powershell-event-review", key:"betterHackerPracticePowerShellEventReviewComplete", target:"#practice-powershell-event-review", name:"PowerShell Event Review",
      answer:"complete", answers:["1","0"], skills:["PowerShell","Windows event logs","Alert triage"], tools:["PowerShell","Get-WinEvent"],
      intro:"Read a defensive PowerShell query and its supplied output. No command runs on a device.",
      evidence:'SIMULATED read-only example: Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4625} -MaxEvents 20\nSIMULATED result: 3 records, all failed logon events, from two source addresses.',
      questions:[
        {prompt:"What does this query request?",options:["Delete failed logons","Read up to 20 Security log events with ID 4625","Reset the accounts"]},
        {prompt:"What should an analyst do next?",options:["Correlate time, accounts, source addresses, and expected activity","Assume an attacker succeeded","Erase the log"]}
      ],
      hint:"The cmdlet name and filter describe a read. The returned failures still need context.", lookFor:"Get-WinEvent reads matching events; failed logons need correlation.",
      explanation:"Get-WinEvent reads records matching the supplied log and event ID. Validate the time, account, source, and surrounding activity before drawing a conclusion. The command is presented only as text."
    },
    {
      id:"cloud-responsibility-review", key:"betterHackerPracticeCloudResponsibilityComplete", target:"#practice-cloud-responsibility-review", name:"Cloud Shared Responsibility",
      answer:"complete", answers:["0","1"], skills:["Cloud security","IAM","Least privilege"], tools:["Shared responsibility model"],
      intro:"Separate provider responsibilities from customer configuration and access decisions. This general exercise does not grant AWS, Azure, or GCP platform evidence.",
      evidence:"SIMULATED scenario: A cloud-hosted application has a public storage setting and a user account with broad administrator access. The provider operates the underlying physical data center.",
      questions:[
        {prompt:"Who is responsible for correcting the application's public storage setting?",options:["The customer or workload owner","Only the physical data-center operator","No one; cloud storage is always public"]},
        {prompt:"Which access change best follows least privilege?",options:["Keep permanent administrator access","Grant the specific role needed for the task","Share a root credential"]}
      ],
      hint:"The provider secures parts of the cloud service; customers still configure their workloads and identities.", lookFor:"Workload settings and user permissions remain customer-controlled responsibilities.",
      explanation:"Cloud responsibility is shared and depends on the service. The workload owner must review its storage exposure and grant only task-specific access. This general concept does not count as experience with any specific cloud platform."
    },
    {
      id:"aws-iam-review", key:"betterHackerPracticeAwsIamReviewComplete", target:"#practice-aws-iam-review", name:"AWS IAM Policy Review",
      answer:"complete", answers:["1","0"], skills:["AWS","IAM","Least privilege"], tools:["AWS IAM policy review"],
      intro:"Review a fictional AWS IAM request without signing in or changing any cloud resource.",
      evidence:"SIMULATED AWS request: A reporting task needs read access to one named S3 bucket. The draft policy grants s3:* on Resource: *.",
      questions:[
        {prompt:"What is the main concern?",options:["The policy is too narrow","Wildcard resource and broad actions exceed the stated task","S3 cannot have access policies"]},
        {prompt:"What is the safer review recommendation?",options:["Scope required read actions to the named bucket and have the owner validate","Keep all actions on every resource","Publish access keys in a ticket"]}
      ],
      hint:"Compare the requested task with both the action scope and resource scope.", lookFor:"The request is bucket-specific read access, while the draft uses all actions and all resources.",
      explanation:"The draft exceeds the stated reporting need. Recommend task-specific read actions and the named resource, then have the authorized owner validate the policy. This is simulated AWS policy review only."
    },
    {
      id:"azure-signin-review", key:"betterHackerPracticeAzureSigninReviewComplete", target:"#practice-azure-signin-review", name:"Azure Sign-in Review",
      answer:"complete", answers:["0","1"], skills:["Azure","IAM","Alert triage"], tools:["Microsoft Entra sign-in logs"],
      intro:"Interpret supplied Microsoft Azure sign-in evidence. No account or tenant is accessed.",
      evidence:"SIMULATED sign-in records: user pat@example.test; 08:10 success from usual office location; 08:14 MFA denied from a new location; no successful sign-in after the denial.",
      questions:[
        {prompt:"Which event deserves follow-up?",options:["The denied MFA attempt from a new location","The routine success by itself","Neither event can be reviewed"]},
        {prompt:"What conclusion is supported now?",options:["The account is definitely taken over","A denied attempt is a signal to correlate, not proof of access","MFA should be disabled"]}
      ],
      hint:"A denied attempt is important context, but the records show no later successful sign-in.", lookFor:"The unusual denied attempt is observed; account compromise is not established.",
      explanation:"Review the new-location MFA denial with related identity and endpoint evidence. The supplied records show no subsequent success, so they do not establish account takeover. This is simulated Azure identity-log analysis."
    },
    {
      id:"gcp-audit-review", key:"betterHackerPracticeGcpAuditReviewComplete", target:"#practice-gcp-audit-review", name:"Google Cloud Audit Review",
      answer:"complete", answers:["1","0"], skills:["GCP","Cloud security","IAM"], tools:["Google Cloud Audit Logs"],
      intro:"Review fictional Google Cloud audit evidence and choose a safe follow-up. No project is accessed.",
      evidence:"SIMULATED Cloud Audit Log: service account key created for reporting-svc at 14:02 UTC by analyst-7. Change ticket field is empty; owner is listed as Data Reporting.",
      questions:[
        {prompt:"Which detail makes this change worth validating?",options:["A service account key was created without a linked ticket","The log has a timestamp","The service account has an owner"]},
        {prompt:"What is a proportionate next step?",options:["Immediately delete every service account","Confirm the change with the owner and review approved key-handling procedures","Share the key to identify its user"]}
      ],
      hint:"A missing change reference is a validation gap. Confirm ownership before proposing action.", lookFor:"The event is observable, but authorization and business context are not supplied.",
      explanation:"Validate the key creation with the named owner and approved change process. Preserve the event and avoid exposing or deleting credentials without authorization. This is simulated GCP audit-log review."
    },
    {
      id:"edr-process-review", key:"betterHackerPracticeEdrProcessReviewComplete", target:"#practice-edr-process-review", name:"EDR Process-chain Triage",
      answer:"complete", answers:["0","1"], skills:["Endpoint security / EDR","Threat detection","Incident response"], tools:["EDR process telemetry"],
      intro:"Triage fictional endpoint detection and response (EDR) process evidence without interacting with an endpoint.",
      evidence:"SIMULATED EDR alert: workstation W-12; office macro-enabled document opened; child process launched a command interpreter; outbound connection was blocked; no file hash reputation result is available.",
      questions:[
        {prompt:"Which combination is the strongest investigation lead?",options:["Document-to-interpreter process chain plus blocked connection","Workstation name alone","The missing reputation result proves malware"]},
        {prompt:"What is the safest next step?",options:["Declare confirmed malware and wipe the workstation","Preserve alert and process details, then validate with approved endpoint procedures","Ignore the alert because the connection was blocked"]}
      ],
      hint:"Correlate the parent-child process context and connection outcome; a detection is not a verdict.", lookFor:"A suspicious process chain and blocked connection merit validation; the hash is unknown.",
      explanation:"The process chain and blocked connection support investigation, but the supplied data do not confirm malware. Preserve the telemetry and validate using authorized EDR procedures."
    },
    {
      id:"ids-ips-review", key:"betterHackerPracticeIdsIpsReviewComplete", target:"#practice-ids-ips-review", name:"IDS and IPS Alert Review",
      answer:"complete", answers:["1","0"], skills:["IDS / IPS","Network analysis","Threat detection"], tools:["Intrusion detection system","Intrusion prevention system"],
      intro:"Distinguish network detection from prevention and interpret one fictional alert safely.",
      evidence:"SIMULATED network security event: signature matched a known test pattern; sensor mode is IDS; action is alert-only; destination host is a training server.",
      questions:[
        {prompt:"What does the supplied IDS mode tell you?",options:["The connection was automatically blocked","The event was detected and alerted; blocking is not shown","The host is compromised"]},
        {prompt:"What does IPS commonly add when configured to prevent?",options:["Automatic evidence deletion","A prevention action such as blocking matching traffic","A guarantee of zero false positives"]}
      ],
      hint:"Read the sensor mode and recorded action separately from the signature match.", lookFor:"IDS plus alert-only indicates detection; prevention requires an enabled blocking action.",
      explanation:"The supplied IDS event was detected and alerted but not shown as blocked. An IPS can take a configured prevention action, though alerts still need validation and controls can have false positives."
    },
    {
      id:"firewall-rule-review", key:"betterHackerPracticeFirewallRuleReviewComplete", target:"#practice-firewall-rule-review", name:"Firewall Rule Review",
      answer:"complete", answers:["0","1"], skills:["Firewalls","Network fundamentals","Least privilege"], tools:["Firewall rule review"],
      intro:"Review a fictional firewall change request against its business need. Do not change any real firewall.",
      evidence:"SIMULATED request: allow inbound TCP/22 from 0.0.0.0/0 to all production servers, permanently. Stated need: one administrator needs temporary maintenance access to host app-17.",
      questions:[
        {prompt:"Which risk is most apparent?",options:["The rule permits broad sources and destinations beyond the stated need","The rule names a protocol","The request has a business purpose"]},
        {prompt:"What is the safer recommendation?",options:["Keep the permanent all-host rule","Limit source, destination, duration, and approval to the documented maintenance need","Disable logging for the rule"]}
      ],
      hint:"Compare source, destination, time limit, and service in the rule with the task.", lookFor:"The need is one administrator, one host, and temporary maintenance.",
      explanation:"The proposed source and destination scope is much broader and longer-lived than requested. Recommend a time-bound, approved rule limited to the necessary source, host, and service, with normal logging."
    },
    {
      id:"vulnerability-queue-review", key:"betterHackerPracticeVulnerabilityQueueReviewComplete", target:"#practice-vulnerability-queue-review", name:"Vulnerability Queue Prioritization",
      answer:"complete", answers:["1","0"], skills:["Vulnerability management","Risk prioritization","Evidence correlation"], tools:["Asset inventory","Patch management concepts"],
      intro:"Prioritize a fictional remediation queue using severity, exposure, asset importance, and available evidence.",
      evidence:"SIMULATED queue: A) critical issue on an internet-facing customer gateway with vendor fix available; B) high issue on an isolated test image, no known exposure; C) medium issue on a routine workstation. No exploit evidence is supplied.",
      questions:[
        {prompt:"Which item is the strongest initial remediation priority?",options:["B, because its label says high","A, because critical severity, internet exposure, asset role, and a fix align","C, because workstations are common"]},
        {prompt:"What should the priority statement avoid claiming?",options:["The gateway is internet-facing","The issue is confirmed exploited, since no exploit evidence was supplied","A vendor fix is available"]}
      ],
      hint:"Combine severity with exposure and business context. Do not add exploit evidence that is absent.", lookFor:"A combines critical severity, internet exposure, important function, and an available fix.",
      explanation:"The gateway is the strongest initial priority based on supplied severity, exposure, role, and remediation availability. The evidence does not show exploitation; keep that uncertainty explicit and follow the owner’s SLA and change process."
    },
    {
      id:"forensics-evidence-review", key:"betterHackerPracticeForensicsEvidenceReviewComplete", target:"#practice-forensics-evidence-review", name:"Digital Forensics Evidence Handling",
      answer:"complete", answers:["0","1"], skills:["Digital forensics","Evidence preservation","Incident response"], tools:["Forensic image","Cryptographic hash","Chain of custody"],
      intro:"Choose evidence-preserving actions for a fictional incident. This exercise does not access or acquire any real device.",
      evidence:"SIMULATED request: A laptop may contain relevant logs. It is powered on and assigned to its user. The incident lead has not yet approved collection steps or identified the evidence custodian.",
      questions:[
        {prompt:"What should happen before collection?",options:["Confirm authority, scope, trained custodian, and the approved preservation procedure","Let several people browse the laptop","Shut it down immediately without recording context"]},
        {prompt:"What helps document evidence integrity after authorized acquisition?",options:["Rename the source files","Record custody and handling, and verify hashes according to procedure","Email an unprotected copy to the team"]}
      ],
      hint:"Preserve current context and establish an authorized, documented handling plan before touching evidence.", lookFor:"Authority and a trained custodian come before collection; custody and hashes support integrity records.",
      explanation:"Confirm scope and authority and use the trained custodian’s procedure to preserve volatile context. Document custody and verify integrity as directed. No collection action is authorized by the scenario as written."
    }
  ]);

  const ASSISTANT_PROGRESS_KEY = "betterHackerLearningAssistantTopics";
  const ASSISTANT_TOPICS = Object.freeze([
    { id:"fundamentals", icon:"🛡️", name:"Fundamentals", explanation:"Cybersecurity protects information and systems from harm. Professionals use shared principles to decide what matters, what could go wrong, and which safeguards reduce risk.", terms:[["Asset","Something valuable, such as data or a service."],["Threat","Something capable of causing harm."],["Vulnerability","A weakness a threat could use."],["Risk","The likelihood and impact of possible harm."]], concepts:["The CIA triad covers confidentiality, integrity, and availability.","Authentication proves identity; authorization controls permitted actions.","Least privilege limits access, while defense in depth uses multiple safeguards."], tools:"Example: multi-factor authentication, permissions, backups, monitoring, and incident plans are defensive controls—not guarantees on their own.", scenario:"A teammate needs one report but requests administrator access. Which detail matters most? The task requires one report, so broad privileges add avoidable risk.", question:"Which principle grants only the access needed for a task?", options:["Least privilege","Availability","Encoding"], correct:0, hint:"Compare the access requested with the access actually required.", feedback:"Least privilege reduces unnecessary access and limits the effect of mistakes or account compromise.", nextTopic:"networking", nextHref:"#fundamentals-lesson", nextLabel:"Review the Fundamentals lesson" },
    { id:"networking", icon:"🌐", name:"Networking", explanation:"Networking is how devices exchange information. Defenders use network context to identify expected services, troubleshoot failures, and investigate unusual connections.", terms:[["IP address","A network address for a device or interface."],["Port","A numbered endpoint commonly associated with a service."],["DNS","The system that resolves names to addresses."],["Route","A path used to reach another network."]], concepts:["Protocols define communication rules; TCP emphasizes reliable delivery and UDP has less overhead.","A port is a useful clue, but it does not prove which application is running.","Source, destination, protocol, port, time, and volume give traffic context."], tools:"Safe local inspection examples include `ip addr` for interfaces, `ip route` for routes, `ss -tuln` for listening sockets, `ping` for basic reachability, and DNS lookups for name resolution. Use them only on systems and networks you are authorized to inspect.", scenario:"A training site opens by IP address but not by name. Address reachability works, so name resolution is the first area to examine.", question:"Which service translates a host name into an IP address?", options:["DNS","SSH","HTTPS"], correct:0, hint:"Think about the service that acts like a directory for names and addresses.", feedback:"DNS resolves names to addresses. A working IP connection with a failing name is a strong reason to inspect DNS configuration and results.", nextTopic:"linux", nextHref:"#networking-lesson", nextLabel:"Review the Networking lesson" },
    { id:"linux", icon:"🐧", name:"Linux", explanation:"Linux is an operating system widely used for servers, cloud workloads, and security tools. Defenders use its command line to inspect files, identities, permissions, processes, and logs.", terms:[["Directory","A container for files and other directories."],["Permission","A rule controlling read, write, or execute access."],["Process","A running instance of a program."],["User/group","Identities used to assign ownership and access."]], concepts:["Confirm your current location before acting.","Read-only inspection helps preserve evidence.","Ownership and permissions explain who can access a resource."], tools:"Useful safe commands include `pwd`, `ls -l`, `cd`, `cat`, `grep`, and `find`. Process and identity context can be viewed with tools such as `ps` and `whoami`. Avoid changing or deleting evidence during initial review.", scenario:"A simulated listing contains `-rw-r--r-- notes.txt`. The leading dash indicates a regular file, and the permissions show who may read or write it.", question:"Which command displays a short text file without editing it?", options:["cat notes.txt","rm notes.txt","chmod 777 notes.txt"], correct:0, hint:"Choose the command used to print file contents, not remove or change the file.", feedback:"`cat notes.txt` displays the file. The other choices destroy evidence or unnecessarily broaden permissions.", nextTopic:"web", nextHref:"#linux-lesson", nextLabel:"Review the Linux lesson" },
    { id:"web", icon:"🌎", name:"Web Security", explanation:"Web security protects browsers, servers, applications, identities, and data. Professionals examine how requests are processed and whether users can access only authorized actions and records.", terms:[["Request","A browser or client message sent to a server."],["Response","The server result, including a status code and content."],["Session","Server-recognized state that keeps a user signed in."],["Input validation","Checking whether supplied data meets expected rules."]], concepts:["GET commonly retrieves data and POST commonly submits data.","Status codes describe outcomes, such as 200 success, 404 not found, and 500 server error.","Parameterized queries, contextual output encoding, secure authentication, and server-side access control address different risks."], tools:"Browser developer tools can safely show requests and responses for your own application. Never test another application without explicit authorization. Common vulnerability categories include injection, cross-site scripting, and broken access control.", scenario:"A code review shows a user value joined directly into a SQL string. The important clue is that untrusted data can become query instructions.", question:"Which defensive pattern keeps SQL instructions separate from user values?", options:["Parameterized queries","A longer URL","A hidden button"], correct:0, hint:"Look for the option that changes how the database receives data.", feedback:"Parameterized queries send the query structure and values separately, reducing SQL injection risk.", nextTopic:"crypto", nextHref:"#web-security-lesson", nextLabel:"Review the Web Security lesson" },
    { id:"crypto", icon:"🔐", name:"Cryptography", explanation:"Cryptography protects confidentiality, integrity, and authenticity. Professionals choose a mechanism based on the security goal rather than treating every transformation as encryption.", terms:[["Encryption","Reversible protection using authorized key material."],["Hashing","A one-way digest used for integrity and verification."],["Encoding","A representation change for compatibility, not secrecy."],["Certificate","A signed binding between identity information and a public key."]], concepts:["Symmetric encryption uses a shared secret; asymmetric systems use related public and private keys.","Digital signatures support integrity, origin authentication, and non-repudiation concepts.","Keys require careful generation, storage, rotation, and revocation."], tools:"A safe example is comparing a downloaded file's hash with a trusted publisher's value. A matching hash supports integrity, but the source of the expected hash must also be trusted.", scenario:"A backup must remain unreadable to unauthorized people but recoverable by an approved recipient with a key.", question:"Which mechanism best protects that backup while allowing authorized recovery?", options:["Encryption","Encoding","Hashing alone"], correct:0, hint:"Choose the reversible mechanism that uses authorized key material.", feedback:"Encryption provides confidentiality and authorized recovery. Encoding provides no secrecy, while hashing is designed to be one-way.", nextTopic:"ad", nextHref:"#cryptography-lesson", nextLabel:"Review the Cryptography lesson" },
    { id:"ad", icon:"🪟", name:"Active Directory", explanation:"Active Directory centrally manages identities and Windows resources. Defenders review accounts, group membership, computers, sign-ins, and privilege changes to protect organizational access.", terms:[["Domain","A managed collection of directory resources."],["Domain controller","A server providing directory and authentication services."],["Group","A collection used to assign permissions efficiently."],["Computer account","The directory identity of a joined computer."]], concepts:["Users authenticate, then permissions determine access.","Group membership can grant access across many systems.","Privileged changes and unusual sign-ins need validation and related evidence."], tools:"Defensive administration uses approved consoles, directory audit logs, and identity reports. Apply least privilege and follow change-control procedures rather than experimenting in a production domain.", scenario:"An employee changes departments. Their group memberships and the resources granted by those groups should be reviewed so obsolete access can be removed safely.", question:"Which object is commonly used to assign the same permissions to several users?", options:["Group","Certificate","Network port"], correct:0, hint:"Administrators collect identities together to manage access consistently.", feedback:"Groups let administrators assign permissions to multiple users and make access reviews more manageable.", nextTopic:"soc", nextHref:"#active-directory-lesson", nextLabel:"Review the Active Directory lesson" },
    { id:"soc", icon:"🛡️", name:"SOC / SIEM", explanation:"A Security Operations Center monitors and responds to suspicious activity. A SIEM centralizes logs and events so analysts can correlate evidence, triage alerts, and escalate confirmed risk.", terms:[["Event","A recorded action or observation."],["Alert","A rule or analytic indicating activity worth review."],["Triage","Initial validation and prioritization."],["False positive","An alert that investigation shows is not harmful."]], concepts:["An alert is not automatically an incident.","Analysts correlate who, what, where, when, and outcome across sources.","Escalation communicates verified evidence and urgency through an approved process."], tools:"SIEM searches, endpoint telemetry, authentication logs, firewall events, and case notes support investigation. Preserve original evidence and document timestamps and decisions.", scenario:"Fourteen failed logins are followed by a success from an unknown device at 2:14 AM. The sequence, device, user, time, and related authentication evidence matter together.", question:"What should an analyst do first with a suspicious but unconfirmed alert?", options:["Validate it with related evidence","Delete the logs","Publicly accuse the user"], correct:0, hint:"An alert needs context before a conclusion or disruptive response.", feedback:"Triage starts by validating and correlating evidence. Logs should be preserved, and conclusions should follow the evidence.", nextTopic:"testing", nextHref:"#soc-siem-lesson", nextLabel:"Review the SOC & SIEM lesson" },
    { id:"testing", icon:"🔎", name:"Security Testing", explanation:"Security testing identifies and documents weaknesses so owners can reduce risk. Ethical work begins with explicit authorization and a scope defining systems, techniques, timing, and reporting.", terms:[["Reconnaissance","Gathering permitted context about the target."],["Enumeration","Systematically identifying exposed resources or services."],["Vulnerability","A weakness that could create risk."],["Validation","Safely confirming whether a finding is genuine and relevant."]], concepts:["Authorization and scope come before technical activity.","A scanner result is a lead, not proof; findings require safe validation.","Useful reports explain evidence, impact, likelihood, and remediation."], tools:"Use only approved tools in a lab or written scope. Prefer low-impact checks, preserve evidence, stop when scope or safety is unclear, and never test credentials or exploit real systems without explicit permission.", scenario:"A scope allows inventory of training host 192.0.2.10 from 09:00–10:00 UTC. Another host and intrusive validation are outside that scope.", question:"What is required before testing a system?", options:["Explicit authorization and scope","A quiet time of day","A public IP address"], correct:0, hint:"Technical caution cannot replace permission from the system owner.", feedback:"Written authorization and a clear scope establish what may be tested, when, and how results must be handled.", nextTopic:"labs", nextHref:"#security-testing-lesson", nextLabel:"Review the Security Testing lesson" },
    { id:"labs", icon:"🧪", name:"Labs", explanation:"Better Hacker labs are safe, static exercises for applying concepts. Approach each one as a small investigation rather than guessing quickly.", terms:[["Objective","The skill or decision the activity practices."],["Evidence","The simulated facts available for analysis."],["Decision","Your conclusion or safest next action."],["Review","The explanation that connects evidence to the answer."]], concepts:["Use the sequence Objective → Evidence → Investigation → Hint → Decision → Review.","Separate relevant clues from distractions and state what supports your conclusion.","A hint should narrow your reasoning; the review explains after an attempt."], tools:"The existing labs cover Linux file inspection, network service triage, cryptography choices, and defensive database queries. They use simulated evidence and do not connect to live targets.", scenario:"Before answering a lab, restate its objective, identify the strongest clue, note one possible distraction, and choose the least risky authorized decision.", question:"When evidence is unclear, what is the best next step?", options:["Review the objective and request a hint","Run destructive commands","Guess repeatedly without reading"], correct:0, hint:"Use the learning support that narrows the evidence without changing a system.", feedback:"Return to the objective and use the authored hint. This preserves a thoughtful evidence-to-decision workflow.", nextTopic:"fundamentals", nextHref:"#labs", nextLabel:"Open the guided labs" }
  ]);

  const INVESTIGATIONS = Object.freeze([
    { key: "betterHackerSocInvestigationComplete", name: "SOC Alert Investigation", selector: ".soc-investigation-lab", anchor: "investigation-soc", hint: "Compare the failed attempts, successful login, time, and device before choosing a response." },
    { key: "betterHackerNetworkInvestigationComplete", name: "Network Traffic Investigation", selector: ".network-investigation-lab", anchor: "investigation-network", hint: "Look for an unusual service and a connection count that differs sharply from normal traffic." },
    { key: "betterHackerPhishingInvestigationComplete", name: "Phishing Email Investigation", selector: ".phishing-investigation-lab", anchor: "investigation-phishing", hint: "Check the sender domain, urgency, link destination, and attachment together." },
    { key: "betterHackerWindowsInvestigationComplete", name: "Windows / Active Directory Investigation", selector: ".windows-investigation-lab", anchor: "investigation-windows", hint: "Focus on the unexpected privilege change, its time, and the originating workstation." },
    { key: "betterHackerMalwareInvestigationComplete", name: "Malware Investigation", selector: ".malware-investigation-lab", anchor: "investigation-malware", hint: "Prioritize the evidence showing persistence or communication with suspicious infrastructure." },
    { key: "betterHackerBruteForceInvestigationComplete", name: "Brute Force Investigation", selector: ".brute-force-investigation-lab", anchor: "investigation-brute-force", hint: "Consider the number and timing of failed logins from the same source." },
    { key: "betterHackerWebAttackInvestigationComplete", name: "Web Attack Investigation", selector: ".web-attack-investigation-lab", anchor: "investigation-web-attack", hint: "Ask which interpreter could treat the submitted characters as instructions instead of data." }
  ]);

  const GUIDED_EXERCISE_TOTAL = 4;
  const COURSE_REVIEW_STORAGE_KEY = "betterHackerCourseReviewResult";
  const RetentionState = globalThis.BetterHackerState;
  const DailyChallenges = globalThis.BetterHackerChallenges;
  const Milestones = globalThis.BetterHackerMilestones;
  const CompanionModule = globalThis.BetterHackerCompanion;
  const companion = CompanionModule.createCompanion(new CompanionModule.AuthoredProvider());
  globalThis.BetterHackerCompanionInstance = companion;
  const NAVIGATION_HANDLERS = [];
  const CORE_ACTIVITY_TOTAL = 20;

  function completeInvestigation(key) {
    if (!INVESTIGATIONS.some(function (item) { return item.key === key; })) return false;
    if (localStorage.getItem(key) === "true") return false;
    localStorage.setItem(key, "true");
    return true;
  }

  function readCompletedLabs() {
    const raw = localStorage.getItem("betterHackerCompletedLabs");
    if (!/^[0-4]$/.test(raw || "")) return 0;
    return Number(raw);
  }

  /* =========================
     CLICKABLE GUIDED LAB SYSTEM
  ========================= */

  const GUIDED_LABS = Object.freeze([
    {
      id: "linux", icon: "💻", title: "Linux File Detective", topic: "Linux", time: "8–10 minutes",
      description: "Interpret a safe directory listing and choose a command to read a text file.",
      learn: "Read basic Linux file information and select an appropriate, non-destructive command.",
      scenario: "You are helping review files in an authorized training workspace. Your goal is to inspect a notes file without changing it.",
      concept: "The ls -l command lists names, types, permissions, owners, sizes, and dates. A leading d means directory; a leading - means regular file. cat prints a short text file to the terminal.",
      evidence: "$ pwd\n/home/learner/training\n$ ls -l\ndrwxr-xr-x 2 learner learner 4096 Sep 23 09:00 reports\n-rw-r--r-- 1 learner learner   42 Sep 23 09:02 flag.txt",
      task: "Identify which entry is the regular text file, then enter the command that safely displays it from the current directory.",
      question: "Which command displays the contents of flag.txt?", answers: ["cat flag.txt", "cat ./flag.txt"],
      hint: "The filename appears in the current directory. Use the short command commonly used to print a text file.",
      feedback: "Correct. The leading - identifies flag.txt as a regular file, and cat flag.txt displays it without modifying it.",
      importance: "Defenders routinely inspect files and logs. Recognizing file metadata and using read-only commands reduces accidental changes while investigating."
    },
    {
      id: "networking", icon: "🌐", title: "Network Service Triage", topic: "Networking", time: "10–12 minutes",
      description: "Connect ports, protocols, and services while interpreting simulated network evidence.",
      learn: "Interpret common ports and connect a port to its likely protocol and service.",
      scenario: "An approved inventory scan found three listening services on a training web server. You need to identify the service carrying ordinary unencrypted web traffic.",
      concept: "A port identifies a network service endpoint. Common associations include 22/TCP for SSH, 80/TCP for HTTP, and 443/TCP for HTTPS. A port is evidence, not proof; defenders confirm it with service data.",
      evidence: "SIMULATED AUTHORIZED SCAN\nPORT    PROTOCOL   STATE   SERVICE\n22      TCP        open    ssh\n80      TCP        open    http\n443     TCP        open    https",
      task: "Compare the port, protocol, and service columns. Select the port conventionally associated with HTTP.",
      question: "Which listed port is commonly associated with HTTP?", answers: ["80", "port 80"],
      hint: "Look at the service column for http, then read the port in the same row.",
      feedback: "Correct. Port 80/TCP is commonly associated with HTTP; HTTPS commonly uses 443/TCP.",
      importance: "Knowing expected services helps defenders spot exposed, unexpected, or misconfigured network services during triage."
    },
    {
      id: "cryptography", icon: "🔐", title: "Choose the Right Data Protection", topic: "Cryptography", time: "10–12 minutes",
      description: "Distinguish encryption, hashing, and encoding by their security purpose.",
      learn: "Tell encryption, hashing, and encoding apart and choose the right mechanism for a security need.",
      scenario: "A team must protect a confidential backup so an authorized recipient can recover the original information with a key.",
      concept: "Encryption is reversible with the proper key and protects confidentiality. Hashing creates a one-way digest useful for integrity checks and password verification. Encoding changes representation for compatibility and is not a security control.",
      evidence: "REQUIREMENTS\n• Output must be unreadable without authorization\n• An approved recipient must recover the original data\n• A managed key is available",
      task: "Match the requirements to the mechanism whose output can be reversed only with authorized key material.",
      question: "Which mechanism best meets these requirements?", answers: ["encryption", "encrypting"],
      hint: "Hashing is designed to be one-way, and encoding offers no confidentiality. Which option uses a key and is reversible?",
      feedback: "Correct. Encryption transforms plaintext into ciphertext and permits authorized recovery with the proper key.",
      importance: "Choosing the wrong mechanism can expose sensitive data. Encoding is not encryption, and hashes should not be treated as recoverable ciphertext."
    },
    {
      id: "web-security", icon: "🛡️", title: "Defend a Database Query", topic: "Web Security", time: "12–15 minutes",
      description: "Recognize unsafe input handling and learn why parameterized queries reduce SQL injection risk.",
      learn: "Identify SQL injection risk and explain the defensive value of parameterized queries.",
      scenario: "During an authorized code review, you see a login value being joined directly into a query string. You are asked to name the risk—not to exploit it.",
      concept: "When an application treats untrusted input as part of SQL syntax, the input may change the query's meaning. Parameterized queries keep the SQL structure separate from data values, so the database treats input as data.",
      evidence: "SIMULATED INSECURE PATTERN\nquery = \"SELECT id FROM users WHERE username = '\" + userInput + \"'\"\n\nDEFENSIVE PATTERN\nquery = \"SELECT id FROM users WHERE username = ?\"\ndatabase.execute(query, [userInput])",
      task: "Compare how the two patterns handle userInput. Name the vulnerability risk created by the first pattern.",
      question: "What vulnerability can direct insertion of untrusted input into a database query create?", answers: ["sql injection", "sql injection attack", "sqli"],
      hint: "The risky input becomes part of SQL syntax. Name the injection category involving database queries.",
      feedback: "Correct. Direct string construction can create SQL injection risk. Parameterized queries separate instructions from values and are a key defense.",
      importance: "SQL injection can expose or alter data. Defensive input handling and parameterized queries protect confidentiality and integrity."
    }
  ]);
  globalThis.BetterHackerGuidedLabEvidence = GUIDED_LABS.map(function (lab) { return { id:lab.id, title:lab.title, evidence:lab.evidence }; });

  function clearStaleGuidedLabHash() {
    const hash = typeof location !== "undefined" ? location.hash : "";
    if (!GUIDED_LABS.some(function (lab) { return hash === "#lab-" + lab.id; })) return false;
    if (typeof history !== "undefined" && history.replaceState && typeof location !== "undefined") {
      history.replaceState(null, "", (location.pathname || "/") + (location.search || ""));
    } else if (typeof location !== "undefined") {
      location.hash = "";
    }
    return true;
  }

  function getLabStatus(index, activeIndex) {
    const completed = readCompletedLabs();
    if (index < completed) return "Completed";
    if (index === activeIndex) return "In Progress";
    return "Not Started";
  }

  function getLabAction(status) {
    return status === "Completed" ? "Review Lab" : status === "In Progress" ? "Continue Lab" : "Start Lab";
  }

  function completeGuidedLab(index) {
    const completed = readCompletedLabs();
    if (index < completed) return false;
    if (index !== completed) return false;
    localStorage.setItem("betterHackerCompletedLabs", String(completed + 1));
    return true;
  }

  const labSection = document.querySelector("#labs");
  if (labSection) {
    const existingCards = labSection.querySelector(".cards");
    if (existingCards) existingCards.hidden = false;
    const oldHelpLink = labSection.querySelector('a[href="#coach"]');
    if (oldHelpLink) oldHelpLink.hidden = false;

    const overview = document.createElement("div");
    overview.className = "lab-overview";
    overview.id = "lab-overview";
    const workspace = document.createElement("article");
    workspace.className = "lab-challenge guided-exercise lab-workspace";
    workspace.id = "lab-workspace";
    workspace.hidden = true;
    labSection.appendChild(overview);
    labSection.appendChild(workspace);

    let activeLabIndex = -1;
    let answerWasCorrect = false;

    function renderLabCards() {
      const completed = readCompletedLabs();
      overview.innerHTML = '<p id="lab-progress" role="status" aria-live="polite">Guided exercises completed: ' + completed + ' / ' + GUIDED_LABS.length + '</p><div class="lab-card-grid">' +
        GUIDED_LABS.map(function (lab, index) {
          const status = getLabStatus(index, activeLabIndex);
          return '<article class="lab-card"><p class="lab-topic">' + lab.topic + ' · Beginner</p><h3>' + lab.icon + ' ' + lab.title + '</h3><p>' + lab.description + '</p><p class="lab-time">Estimated time: ' + lab.time + '</p><p class="lab-status lab-status-' + status.toLowerCase().replace(" ", "-") + '">Status: <strong>' + status + '</strong></p><button type="button" class="primary-button lab-card-action" data-lab-index="' + index + '" aria-label="' + getLabAction(status) + ': ' + lab.title + '">' + getLabAction(status) + '</button></article>';
        }).join("") + '</div>';
    }

    // Expose the renderer so saved progress changes in another tab can redraw lab cards.
    globalThis.BetterHackerRefreshLabCards = renderLabCards;

    function setLabHash(lab) {
      if (typeof history !== "undefined" && history.pushState) history.pushState(null, "", "#lab-" + lab.id);
      else if (typeof location !== "undefined") location.hash = "lab-" + lab.id;
    }

    function openLab(index, updateHash) {
      const lab = GUIDED_LABS[index];
      if (!lab) return;
      activeLabIndex = index;
      answerWasCorrect = false;
      renderLabCards();
      workspace.hidden = false;
      workspace.setAttribute("data-lab-id", lab.id);
      workspace.innerHTML = '<a class="lab-back-link" href="#lab-overview">← Back to all labs</a>' +
        '<p class="lab-topic">' + lab.topic + ' · Beginner · ' + lab.time + '</p><h3 tabindex="-1">' + lab.icon + ' ' + lab.title + '</h3>' +
        '<section aria-labelledby="lab-learn-heading"><h4 id="lab-learn-heading">1. What You’ll Learn</h4><p>' + lab.learn + '</p></section>' +
        '<section><h4>2. Scenario</h4><p>' + lab.scenario + '</p></section>' +
        '<section><h4>3. Concept Explanation</h4><p>' + lab.concept + '</p></section>' +
        '<section><h4>4. Evidence</h4><pre><code>' + lab.evidence + '</code></pre></section>' +
        '<section><h4>5. Step-by-Step Task</h4><ol><li>Read the scenario and concept.</li><li>Review each line of evidence.</li><li>' + lab.task + '</li></ol></section>' +
        '<form id="guided-lab-form"><h4>6. Learner Question / Decision</h4><p>' + lab.question + '</p><label class="input-label" for="lab-answer">Your answer</label><input type="text" id="lab-answer" autocomplete="off" required><div class="lab-actions"><button type="button" id="hint-button" class="secondary-button">7. Show Hint</button><button type="submit" id="submit-answer" class="primary-button">8. Submit Answer</button></div></form>' +
        '<div id="lab-result" role="status" aria-live="polite"></div><section class="lab-why"><h4>10. Why This Matters in Cybersecurity</h4><p>' + lab.importance + '</p></section><div id="lab-completion-actions"></div>';
      if (updateHash !== false) setLabHash(lab);
      if (typeof companion !== "undefined") companion.setContext({ type: "guided-lab", activityId: lab.id, topic: lab.topic + ": " + lab.title, hint: lab.hint, explanation: lab.concept, lookFor: lab.task, submitted: false });

      const form = workspace.querySelector("#guided-lab-form");
      const input = workspace.querySelector("#lab-answer");
      const result = workspace.querySelector("#lab-result");
      const submit = workspace.querySelector("#submit-answer");
      workspace.querySelector("#hint-button").addEventListener("click", function () {
        result.className = "feedback-review";
        result.textContent = "💡 Hint: " + lab.hint;
      });
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const answer = input.value.trim().toLowerCase();
        if (!lab.answers.includes(answer)) {
          result.className = "feedback-review";
          result.textContent = "Not quite yet. Recheck the evidence and use the hint; no progress was changed.";
          return;
        }
        answerWasCorrect = true;
        result.className = "feedback-success";
        result.textContent = "9. Educational Feedback — " + lab.feedback;
        submit.disabled = true;
        input.disabled = true;
        if (typeof companion !== "undefined") companion.setContext({ submitted: true, explanation: lab.feedback });
        const completed = readCompletedLabs();
        const alreadyComplete = index < completed;
        const canComplete = index === completed;
        const actions = workspace.querySelector("#lab-completion-actions");
        actions.innerHTML = '<h4>11. Complete Lab / Continue Learning</h4>' +
          (alreadyComplete ? '<p>This lab was already completed. Reviewing it does not award XP again.</p>' : canComplete ? '<button type="button" id="complete-lab" class="primary-button">Complete Lab</button>' : '<p>Practice complete. Finish the earlier lab first so existing sequential progress remains accurate.</p>') +
          '<a class="secondary-button" href="#lab-overview">Return to Labs</a>';
        const complete = workspace.querySelector("#complete-lab");
        if (complete) complete.addEventListener("click", function () {
          if (!answerWasCorrect || !completeGuidedLab(index)) return;
          refreshLearningUI();
          renderLabCards();
          actions.innerHTML = '<h4>11. Lab Complete</h4><p class="feedback-success">Completed. ' + localStorage.feedback('Progress saved; XP, achievements, badge evidence, and your dashboard are now updated.', 'betterHackerCompletedLabs') + '</p>' +
            (index + 1 < GUIDED_LABS.length ? '<button type="button" class="primary-button" id="next-guided-lab">Continue Learning: ' + GUIDED_LABS[index + 1].title + '</button>' : '<a class="primary-button" href="#dashboard">Continue Learning from Dashboard</a>') + '<a class="secondary-button" href="#lab-overview">Return to Labs</a>';
          const next = workspace.querySelector("#next-guided-lab");
          if (next) next.addEventListener("click", function () { openLab(index + 1, true); });
        });
      });
      const heading = workspace.querySelector("h3");
      if (heading) heading.focus();
    }

    overview.addEventListener("click", function (event) {
      const button = event.target.closest && event.target.closest(".lab-card-action");
      if (button) openLab(Number(button.getAttribute("data-lab-index")), true);
    });
    function openFromHash() {
      const hash = typeof location !== "undefined" ? location.hash : "";
      const index = GUIDED_LABS.findIndex(function (lab) { return hash === "#lab-" + lab.id; });
      if (index >= 0) openLab(index, false);
      if (hash === "#lab-overview" || hash === "#labs") { workspace.hidden = true; activeLabIndex = -1; renderLabCards(); }
    }
    NAVIGATION_HANDLERS.push(openFromHash);
    renderLabCards();
    clearStaleGuidedLabHash();
    openFromHash();
  }


  /* =========================
   BETTER HACKER LEARNING ASSISTANT
========================= */

function readAssistantProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(ASSISTANT_PROGRESS_KEY));
    if (!value || value.version !== 1 || !Array.isArray(value.completed)) return [];
    const validIds = new Set(ASSISTANT_TOPICS.map(function (topic) { return topic.id; }));
    return Array.from(new Set(value.completed.filter(function (id) { return typeof id === "string" && validIds.has(id); })));
  } catch (error) {
    return [];
  }
}

function completeAssistantTopic(id, answer) {
  const topic = ASSISTANT_TOPICS.find(function (item) { return item.id === id; });
  if (!topic || Number(answer) !== topic.correct) return false;
  const completed = readAssistantProgress();
  if (completed.includes(id)) return false;
  completed.push(id);
  localStorage.setItem(ASSISTANT_PROGRESS_KEY, JSON.stringify({ version: 1, completed: completed }));
  return true;
}

const coachSection = document.querySelector("#coach");
if (coachSection) {
  const coachBox = coachSection.querySelector(".coach-box");
  if (coachBox) {
    const coachInterface = document.createElement("div");
    coachInterface.className = "coach-interface";
    coachInterface.innerHTML = '<div class="coach-header"><span class="coach-status" aria-hidden="true"></span><strong>Better Hacker Learning Assistant</strong><span class="coach-online">Authored guide</span></div>' +
      '<p id="coach-question" class="coach-question" tabindex="-1">Choose a topic to learn, practise, and check your understanding.</p>' +
      '<p id="coach-progress" class="coach-progress" role="status" aria-live="polite"></p>' +
      '<div class="coach-topics" aria-label="Learning Assistant topics">' + ASSISTANT_TOPICS.map(function (topic) {
        return '<button type="button" class="coach-topic" data-topic="' + topic.id + '" aria-controls="coach-topic-view" aria-pressed="false">' + topic.icon + ' ' + topic.name + '<span class="coach-topic-status"></span></button>';
      }).join("") + '</div><article id="coach-topic-view" class="coach-topic-view" tabindex="-1" aria-live="polite" hidden></article>';
    coachBox.appendChild(coachInterface);

    const topicView = coachInterface.querySelector("#coach-topic-view");
    const progress = coachInterface.querySelector("#coach-progress");
    let activeTopicId = null;

    function authoredMarkup(value) {
      return value.replace(/`([^`]+)`/g, "<code>$1</code>");
    }

    function renderAssistantProgress() {
      const completed = readAssistantProgress();
      progress.textContent = "Learning Assistant Topics: " + completed.length + " / " + ASSISTANT_TOPICS.length + " Completed";
      coachInterface.querySelectorAll(".coach-topic").forEach(function (button) {
        const done = completed.includes(button.dataset.topic);
        button.classList.toggle("activity-complete", done);
        const status = button.querySelector(".coach-topic-status");
        if (status) status.textContent = done ? " — Completed; review topic" : " — Not completed";
      });
    }

    globalThis.BetterHackerRefreshAssistantProgress = renderAssistantProgress;

    function openAssistantTopic(id, moveFocus) {
      const topic = ASSISTANT_TOPICS.find(function (item) { return item.id === id; });
      if (!topic) return;
      activeTopicId = id;
      coachInterface.querySelectorAll(".coach-topic").forEach(function (button) {
        const selected = button.dataset.topic === id;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      topicView.hidden = false;
      topicView.innerHTML = '<button type="button" class="coach-back secondary-button">← Topic menu</button>' +
        '<p class="section-label">AUTHORED TOPIC EXPERIENCE</p><h3>' + topic.icon + ' ' + topic.name + '</h3>' +
        '<section><h4>Beginner-friendly explanation</h4><p>' + topic.explanation + '</p></section>' +
        '<section><h4>Important terminology</h4><dl>' + topic.terms.map(function (term) { return '<div><dt>' + term[0] + '</dt><dd>' + term[1] + '</dd></div>'; }).join("") + '</dl></section>' +
        '<section><h4>Key concepts</h4><ul>' + topic.concepts.map(function (concept) { return '<li>' + concept + '</li>'; }).join("") + '</ul></section>' +
        '<section><h4>Commands and tools</h4><p>' + authoredMarkup(topic.tools) + '</p></section>' +
        '<section><h4>Example scenario</h4><p>' + topic.scenario + '</p></section>' +
        '<section class="coach-try"><h4>Try It — quick knowledge check</h4><form class="coach-topic-check" data-topic="' + topic.id + '"><fieldset><legend>' + topic.question + '</legend>' + topic.options.map(function (option, index) { return '<label><input type="radio" name="coach-answer-' + topic.id + '" value="' + index + '"> ' + option + '</label>'; }).join("") + '</fieldset><div class="coach-topic-actions"><button type="button" class="coach-hint secondary-button">Show Hint</button><button type="submit" class="primary-button">Check Answer</button></div><p class="coach-feedback" role="status" aria-live="polite"></p></form></section>' +
        '<section class="coach-next"><h4>Next step</h4><a class="primary-button" href="' + topic.nextHref + '">' + topic.nextLabel + '</a><button type="button" class="secondary-button coach-next-topic" data-next-topic="' + topic.nextTopic + '">Next Topic: ' + ASSISTANT_TOPICS.find(function (item) { return item.id === topic.nextTopic; }).name + '</button></section>';
      companion.setContext({ type:"assistant-topic", activityId:"assistant-" + topic.id, topic:topic.name, hint:topic.hint, lookFor:topic.scenario, explanation:topic.feedback, submitted:false });
      if (moveFocus !== false) topicView.focus();
    }

    coachInterface.addEventListener("click", function (event) {
      const topicButton = event.target.closest && event.target.closest(".coach-topic");
      if (topicButton) { openAssistantTopic(topicButton.dataset.topic, true); return; }
      const back = event.target.closest && event.target.closest(".coach-back");
      if (back) {
        topicView.hidden = true;
        const selected = coachInterface.querySelector('.coach-topic[data-topic="' + activeTopicId + '"]');
        if (selected) selected.focus();
        return;
      }
      const hint = event.target.closest && event.target.closest(".coach-hint");
      if (hint && activeTopicId) {
        const topic = ASSISTANT_TOPICS.find(function (item) { return item.id === activeTopicId; });
        const feedback = topicView.querySelector(".coach-feedback");
        feedback.className = "coach-feedback feedback-review";
        feedback.textContent = "Hint: " + topic.hint;
        companion.setContext({ type:"assistant-topic", activityId:"assistant-" + topic.id, topic:topic.name, hint:topic.hint, lookFor:topic.scenario, explanation:topic.feedback, submitted:false });
        return;
      }
      const next = event.target.closest && event.target.closest(".coach-next-topic");
      if (next) openAssistantTopic(next.dataset.nextTopic, true);
    });

    coachInterface.addEventListener("submit", function (event) {
      const form = event.target.closest && event.target.closest(".coach-topic-check");
      if (!form) return;
      event.preventDefault();
      const topic = ASSISTANT_TOPICS.find(function (item) { return item.id === form.dataset.topic; });
      const selected = form.querySelector('input[type="radio"]:checked');
      const feedback = form.querySelector(".coach-feedback");
      if (!selected) {
        feedback.className = "coach-feedback feedback-review";
        feedback.textContent = "Choose an answer first, or request the authored hint.";
        return;
      }
      if (Number(selected.value) !== topic.correct) {
        feedback.className = "coach-feedback feedback-review";
        feedback.textContent = "Not quite. " + topic.feedback + " Review the concepts and try again; no progress was changed.";
        companion.setContext({ submitted:true, explanation:feedback.textContent });
        return;
      }
      const newlyCompleted = completeAssistantTopic(topic.id, selected.value);
      feedback.className = "coach-feedback feedback-success";
      feedback.textContent = "Correct. " + topic.feedback + " " + localStorage.feedback(newlyCompleted ? " Topic completion was saved." : " You already completed this topic, so review does not add duplicate credit.", ASSISTANT_PROGRESS_KEY);
      companion.setContext({ submitted:true, explanation:topic.feedback });
      renderAssistantProgress();
      renderDashboard();
    });

    renderAssistantProgress();
  }
}

  
/* =========================
   COURSE PROGRESS SYSTEM
========================= */

function updateCourseProgress() {

  const lessonKeys = LESSON_PROGRESS.map(function (lesson) { return lesson.key; });

  let completedLessons = 0;

  lessonKeys.forEach(function (key) {
    if (localStorage.getItem(key) === "true") {
      completedLessons++;
    }
  });

  const progressText =
    document.querySelector("#course-progress-text");

  const progressFill =
    document.querySelector("#course-progress-fill");

  if (progressText) {
    progressText.textContent =
      `${completedLessons}/${LESSON_PROGRESS.length} Lessons Completed`;
  }

  if (progressFill) {
    const percentage =
      (completedLessons / LESSON_PROGRESS.length) * 100;

    progressFill.style.width =
      `${percentage}%`;

    const progressBar = document.querySelector("#course-progress-bar");
    if (progressBar) progressBar.setAttribute("aria-valuenow", String(completedLessons));
  }
}

updateCourseProgress();
/* =========================
   COMPLETED LESSON BADGES
========================= */

function renderLessonCompletionStates() {
  LESSON_PROGRESS.forEach(function (lesson) {
    const lessonCard = document.querySelector(`.lesson-card[href="${lesson.target}"]`);
    const lessonSection = document.querySelector(lesson.target);
    const complete = localStorage.getItem(lesson.key) === "true";
    if (lessonCard) {
      let badge = lessonCard.querySelector(".lesson-complete-badge");
      if (complete && !badge) {
        badge = document.createElement("span");
        badge.textContent = "✓ Completed";
        badge.className = "lesson-complete-badge";
        lessonCard.appendChild(badge);
      } else if (!complete && badge) badge.remove();
    }
    if (lessonSection) lessonSection.classList.toggle("activity-complete", complete);
    const result = document.querySelector(lesson.check);
    if (complete && result && result.textContent && !result.textContent.includes("Not saved to this browser")) {
      if (!localStorage.isPersisted(lesson.key)) result.textContent += " " + localStorage.feedback("", lesson.key);
      else if (result.textContent.includes("Correct") && !result.textContent.includes("Progress saved.")) result.textContent += " Progress saved.";
    }
    if (complete && result && !result.textContent) {
      result.textContent = "✓ Completed previously. Review this lesson and knowledge check whenever you like; progress and XP are not awarded twice.";
      result.className = "feedback-success";
      showNextLessonButton(result, lesson.next, lesson.nextName);
    }
  });
}

function refreshLearningUI() {
  updateCourseProgress();
  renderLessonCompletionStates();
  if (typeof renderDashboard === "function") renderDashboard();
  if (typeof globalThis.BetterHackerRefreshInvestigations === "function") globalThis.BetterHackerRefreshInvestigations();
}

renderLessonCompletionStates();
  /* =========================
   NEXT LESSON BUTTON
========================= */

function showNextLessonButton(resultElement, target, name) {

  if (!resultElement) {
    return;
  }

  const oldButton =
    resultElement.parentElement.querySelector(
      ".next-lesson-button"
    );

  if (oldButton) {
    oldButton.remove();
  }

  const nextButton =
    document.createElement("a");

  nextButton.href = target;
  nextButton.textContent =
    "Next → " + name;

  nextButton.className =
    "primary-button next-lesson-button";

  resultElement.insertAdjacentElement(
    "afterend",
    nextButton
  );
}
function showContextualWaitlistPrompt(anchor) {
  if (!anchor || !anchor.parentNode) return;
  const lesson = anchor.closest("#fundamentals-lesson");
  if (!lesson || lesson.querySelector('[data-contextual-waitlist="lesson1"]')) return;
  const prompt = document.createElement("p");
  prompt.className = "contextual-waitlist-prompt";
  prompt.dataset.contextualWaitlist = "lesson1";
  prompt.appendChild(document.createTextNode("Enjoying the first lesson? "));
  const link = document.createElement("a");
  link.href = "#early-access";
  link.textContent = "Join the Better Hacker early-access list";
  prompt.appendChild(link);
  prompt.appendChild(document.createTextNode(" for updates on new lessons and labs."));
  anchor.insertAdjacentElement("afterend", prompt);
}

  /* =========================
   FUNDAMENTALS LESSON COMPLETION
========================= */

const fundamentalsCheckButton = document.querySelector("#fundamentals-check-button");
const fundamentalsCheckAnswer = document.querySelector("#fundamentals-check-answer");
const fundamentalsCheckResult = document.querySelector("#fundamentals-check-result");

if (fundamentalsCheckButton && fundamentalsCheckAnswer && fundamentalsCheckResult) {
  function checkFundamentalsAnswer() {
    const answer = fundamentalsCheckAnswer.value.trim().toLowerCase().replace(/\s+/g, " ").replace(/^the /, "");
    if (answer === "least privilege" || answer === "principle of least privilege") {
      fundamentalsCheckResult.textContent = "✓ Correct. Least privilege limits people and systems to only the access they need, reducing the impact of mistakes or compromise.";
      fundamentalsCheckResult.className = "feedback-success";
      localStorage.setItem("betterHackerFundamentalsComplete", "true");
      refreshLearningUI();
      showNextLessonButton(fundamentalsCheckResult, "#networking-lesson", "Networking");
      showContextualWaitlistPrompt(fundamentalsCheckResult.nextElementSibling || fundamentalsCheckResult);
    } else {
      fundamentalsCheckResult.textContent = "Not quite yet. Review the principle that limits access to only what a person or system needs.";
      fundamentalsCheckResult.className = "feedback-review";
    }
  }
  fundamentalsCheckButton.addEventListener("click", checkFundamentalsAnswer);
  fundamentalsCheckAnswer.addEventListener("keydown", function (event) {
    if (event.key === "Enter") { event.preventDefault(); checkFundamentalsAnswer(); }
  });
}

  /* =========================
   LINUX LESSON COMPLETION
========================= */

const linuxCheckButton =
  document.querySelector("#linux-check-button");

const linuxCheckAnswer =
  document.querySelector("#linux-check-answer");

const linuxCheckResult =
  document.querySelector("#linux-check-result");

const linuxLesson =
  document.querySelector("#linux-lesson");

if (
  linuxCheckButton &&
  linuxCheckAnswer &&
  linuxCheckResult &&
  linuxLesson
) {

  function checkLinuxAnswer() {

    const answer =
      linuxCheckAnswer.value.trim().toLowerCase();

    if (answer === "cat" || answer === "cat filename" || answer === "cat file") {

      linuxCheckResult.textContent =
        "✅ Correct! The cat command displays the contents of a file.";

      linuxCheckResult.style.color = "#38bdf8";

      localStorage.setItem(
        "betterHackerLinuxComplete",
        "true"
      );

      refreshLearningUI();

      showNextLessonButton(
  linuxCheckResult,
  "#web-security-lesson",
  "Web Security"
);
    } else {

      linuxCheckResult.textContent =
        "Not quite. Use the read-only command shown in the example that prints a file's contents; avoid commands that modify or remove the file.";

      linuxCheckResult.style.color = "#f87171";
    }
  }

  linuxCheckButton.addEventListener(
    "click",
    checkLinuxAnswer
  );

  linuxCheckAnswer.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {
        event.preventDefault();
        checkLinuxAnswer();
      }

    }
  );

}

/* =========================
   NETWORKING KNOWLEDGE CHECK
========================= */

const networkCheckButton =
  document.querySelector("#network-check-button");

const networkCheckAnswer =
  document.querySelector("#network-check-answer");

const networkCheckResult =
  document.querySelector("#network-check-result");

if (
  networkCheckButton &&
  networkCheckAnswer &&
  networkCheckResult
) {

  function checkNetworkAnswer() {

    const answer =
      networkCheckAnswer.value.trim();

    if (answer === "443" || answer.toLowerCase() === "port 443" || answer.toLowerCase() === "tcp 443" || answer.toLowerCase() === "443/tcp") {

      networkCheckResult.textContent =
        "✅ Correct! Port 443 is commonly used for HTTPS.";

      networkCheckResult.style.color = "#38bdf8";

      localStorage.setItem(
        "betterHackerNetworkingComplete",
        "true"
      );

  refreshLearningUI();
    showNextLessonButton(
  networkCheckResult,
  "#linux-lesson",
  "Linux"
);
    } else {

      networkCheckResult.textContent =
        "Not quite. HTTPS commonly uses the encrypted web-service port listed beside HTTP in the lesson. Review the ports table and try again.";

      networkCheckResult.style.color = "#f87171";
    }
  }

  networkCheckButton.addEventListener(
    "click",
    checkNetworkAnswer
  );

  networkCheckAnswer.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {
        event.preventDefault();
        checkNetworkAnswer();
      }

    }
  );

}
/* =========================
   WEB SECURITY KNOWLEDGE CHECK
========================= */

const webCheckButton =
  document.querySelector("#web-check-button");

const webCheckAnswer =
  document.querySelector("#web-check-answer");

const webCheckResult =
  document.querySelector("#web-check-result");

if (
  webCheckButton &&
  webCheckAnswer &&
  webCheckResult
) {

  function checkWebAnswer() {

    const answer =
      webCheckAnswer.value.trim().toLowerCase();

    if (
      answer === "sql injection" ||
      answer === "sql injection attack" ||
      answer === "sqli"
    ) {

      webCheckResult.textContent =
        "✅ Correct! SQL injection can occur when unsafe input is placed directly into a database query.";

      webCheckResult.style.color = "#38bdf8";

      localStorage.setItem(
        "betterHackerWebSecurityComplete",
        "true"
      );

      refreshLearningUI();
showNextLessonButton(
  webCheckResult,
  "#cryptography-lesson",
  "Cryptography"
);
    
    } else {

      webCheckResult.textContent =
        "❌ Not quite. Think about an attack involving database queries.";

      webCheckResult.style.color = "#f87171";

    }
  }

  webCheckButton.addEventListener(
    "click",
    checkWebAnswer
  );

    webCheckAnswer.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {
        event.preventDefault();
        checkWebAnswer();
      }

    }
  );

}
/* =========================
   CRYPTOGRAPHY KNOWLEDGE CHECK
========================= */

const cryptoCheckButton =
  document.querySelector("#crypto-check-button");

const cryptoCheckAnswer =
  document.querySelector("#crypto-check-answer");

const cryptoCheckResult =
  document.querySelector("#crypto-check-result");

if (
  cryptoCheckButton &&
  cryptoCheckAnswer &&
  cryptoCheckResult
) {

  function checkCryptoAnswer() {

    const answer =
      cryptoCheckAnswer.value.trim().toLowerCase();

    if (answer === "encryption" || answer === "encrypting" || answer === "data encryption") {

      cryptoCheckResult.textContent =
        "✅ Correct! Encryption transforms readable plaintext into unreadable ciphertext.";

      cryptoCheckResult.style.color = "#38bdf8";

      localStorage.setItem(
        "betterHackerCryptographyComplete",
        "true"
      );

      refreshLearningUI();
showNextLessonButton(
  cryptoCheckResult,
  "#active-directory-lesson",
  "Active Directory"
);
    
    } else {

      cryptoCheckResult.textContent =
        "❌ Not quite. Think about transforming readable data into ciphertext.";

      cryptoCheckResult.style.color = "#f87171";

    }
  }

  cryptoCheckButton.addEventListener(
    "click",
    checkCryptoAnswer
  );

  cryptoCheckAnswer.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {
        event.preventDefault();
        checkCryptoAnswer();
      }

    }
  );

}
/* =========================
   ACTIVE DIRECTORY KNOWLEDGE CHECK
========================= */

const adCheckButton =
  document.querySelector("#ad-check-button");

const adCheckAnswer =
  document.querySelector("#ad-check-answer");

const adCheckResult =
  document.querySelector("#ad-check-result");

if (
  adCheckButton &&
  adCheckAnswer &&
  adCheckResult
) {

  function checkAdAnswer() {

    const answer =
      adCheckAnswer.value.trim().toLowerCase();

    if (
      answer === "user" ||
      answer === "user account" ||
      answer === "ad user" ||
      answer === "active directory user"
    ) {

      adCheckResult.textContent =
        "✅ Correct! A user account represents a person who can sign in to the network.";

      adCheckResult.style.color = "#38bdf8";

      localStorage.setItem(
        "betterHackerActiveDirectoryComplete",
        "true"
      );

      refreshLearningUI();

      showNextLessonButton(
  adCheckResult,
  "#soc-siem-lesson",
  "SOC & SIEM"
);
    } else {

      adCheckResult.textContent =
        "❌ Not quite. Think about the account assigned to a person.";

      adCheckResult.style.color = "#f87171";

    }
  }

  adCheckButton.addEventListener(
    "click",
    checkAdAnswer
  );

  adCheckAnswer.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {
        event.preventDefault();
        checkAdAnswer();
      }

    }
  );

}
/* =========================
   SOC & SIEM KNOWLEDGE CHECK
========================= */

const socCheckButton =
  document.querySelector("#soc-check-button");

const socCheckAnswer =
  document.querySelector("#soc-check-answer");

const socCheckResult =
  document.querySelector("#soc-check-result");

if (
  socCheckButton &&
  socCheckAnswer &&
  socCheckResult
) {

  function checkSocAnswer() {

    const answer =
      socCheckAnswer.value.trim().toLowerCase();

    if (answer === "siem" || answer === "siem platform" || answer === "security information and event management") {

      socCheckResult.textContent =
        "✅ Correct! A SIEM collects and analyzes security logs from many systems.";

      socCheckResult.style.color = "#38bdf8";

      localStorage.setItem(
        "betterHackerSocComplete",
        "true"
      );

      refreshLearningUI();

      showNextLessonButton(
  socCheckResult,
  "#security-testing-lesson",
  "Security Testing"
);
    } else {

      socCheckResult.textContent =
        "❌ Not quite. Think about the platform security teams use to centralize and analyze logs.";

      socCheckResult.style.color = "#f87171";

    }
  }

  socCheckButton.addEventListener(
    "click",
    checkSocAnswer
  );

  socCheckAnswer.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {
        event.preventDefault();
        checkSocAnswer();
      }

    }
  );

}
/* =========================
   SECURITY TESTING KNOWLEDGE CHECK
========================= */

const testingCheckButton =
  document.querySelector("#testing-check-button");

const testingCheckAnswer =
  document.querySelector("#testing-check-answer");

const testingCheckResult =
  document.querySelector("#testing-check-result");

if (
  testingCheckButton &&
  testingCheckAnswer &&
  testingCheckResult
) {

  function checkTestingAnswer() {

    const answer =
      testingCheckAnswer.value.trim().toLowerCase();

    if (
      answer === "permission" ||
      answer === "authorization" ||
      answer === "written permission" ||
      answer === "written authorization" ||
      answer === "explicit permission" ||
      answer === "explicit authorization"
    ) {

      testingCheckResult.textContent =
        "✅ Correct! Security testing must only be performed with proper authorization.";

      testingCheckResult.style.color = "#38bdf8";

      localStorage.setItem(
        "betterHackerSecurityTestingComplete",
        "true"
      );

      refreshLearningUI();

      showNextLessonButton(
  testingCheckResult,
  "#labs",
  "Cybersecurity Labs"
);
    } else {

      testingCheckResult.textContent =
        "❌ Not quite. Think about what makes security testing legal and authorized.";

      testingCheckResult.style.color = "#f87171";

    }
  }

  testingCheckButton.addEventListener(
    "click",
    checkTestingAnswer
  );

  testingCheckAnswer.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {
        event.preventDefault();
        checkTestingAnswer();
      }

    }
  );

}
/* =========================
   SOC ALERT INVESTIGATION LAB
========================= */

const socLabSection = document.querySelector("#labs");

if (socLabSection) {

  const socInvestigation = document.createElement("div");

  socInvestigation.className = "lab-challenge soc-investigation-lab";

  socInvestigation.innerHTML = `

    <h3>🛡️ SOC Alert Investigation</h3>

    <p>
      You are a SOC analyst reviewing a suspicious login alert.
      Examine the activity below and decide what should happen next.
    </p>

    <div class="command-list">

      <div class="command-item">
        <code>User</code>
        <span>j.smith</span>
      </div>

      <div class="command-item">
        <code>Login Time</code>
        <span>2:14 AM</span>
      </div>

      <div class="command-item">
        <code>Location</code>
        <span>Detroit, Michigan</span>
      </div>

      <div class="command-item">
        <code>Failed Attempts</code>
        <span>14</span>
      </div>

      <div class="command-item">
        <code>Successful Login</code>
        <span>Yes — after the failed attempts</span>
      </div>

      <div class="command-item">
        <code>Device</code>
        <span>Unknown device</span>
      </div>

    </div>

    <p>
      <strong>Question:</strong>
      Which action is the best next step for the SOC analyst?
    </p>

    <div class="soc-answer-options">

      <button type="button"
        class="secondary-button soc-answer"
        data-answer="ignore"
      >
        Ignore the alert
      </button>

      <button type="button"
        class="secondary-button soc-answer"
        data-answer="investigate"
      >
        Investigate the login activity
      </button>

      <button type="button"
        class="secondary-button soc-answer"
        data-answer="delete"
      >
        Delete the security logs
      </button>

    </div>

    <p id="soc-lab-result" role="status" aria-live="polite"></p>

  `;

  socLabSection.appendChild(socInvestigation);

  const socAnswerButtons =
    socInvestigation.querySelectorAll(".soc-answer");

  const socLabResult =
    socInvestigation.querySelector("#soc-lab-result");

  socAnswerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const answer = button.dataset.answer;

      if (answer === "investigate") {

        socLabResult.textContent =
          "✅ Correct! Multiple failed logins followed by a successful login from an unknown device should be investigated.";

        socLabResult.style.color = "#38bdf8";

        completeInvestigation("betterHackerSocInvestigationComplete");

      } else {

        socLabResult.textContent =
          "❌ Not quite. Look at the failed login attempts, successful login, and unknown device.";

        socLabResult.style.color = "#f87171";

      }

    });

  });

}
/* =========================
   NETWORK TRAFFIC INVESTIGATION LAB
========================= */

const networkTrafficSection = document.querySelector("#labs");

if (networkTrafficSection) {

  const networkInvestigation = document.createElement("div");

  networkInvestigation.className =
    "lab-challenge network-investigation-lab";

  networkInvestigation.innerHTML = `

    <h3>🌐 Network Traffic Investigation</h3>

    <p>
      You are reviewing network traffic from a workstation.
      Examine the activity below and identify the most suspicious connection.
    </p>

    <div class="command-list">

      <div class="command-item">
        <code>Connection 1</code>
        <span>Port 443 — HTTPS — 18 connections</span>
      </div>

      <div class="command-item">
        <code>Connection 2</code>
        <span>Port 53 — DNS — 7 connections</span>
      </div>

      <div class="command-item">
        <code>Connection 3</code>
        <span>Port 22 — SSH — 2 connections</span>
      </div>

      <div class="command-item">
        <code>Connection 4</code>
        <span>Port 4444 — Unknown service — 96 outbound connections</span>
      </div>

    </div>

    <p>
      <strong>Question:</strong>
      Which connection should the analyst investigate first?
    </p>

    <div class="network-answer-options">

      <button type="button"
        class="secondary-button network-answer"
        data-answer="443"
      >
        Port 443
      </button>

      <button type="button"
        class="secondary-button network-answer"
        data-answer="53"
      >
        Port 53
      </button>

      <button type="button"
        class="secondary-button network-answer"
        data-answer="22"
      >
        Port 22
      </button>

      <button type="button"
        class="secondary-button network-answer"
        data-answer="4444"
      >
        Port 4444
      </button>

    </div>

    <p id="network-investigation-result" role="status" aria-live="polite"></p>

  `;

  networkTrafficSection.appendChild(networkInvestigation);

  const networkAnswerButtons =
    networkInvestigation.querySelectorAll(".network-answer");

  const networkInvestigationResult =
    networkInvestigation.querySelector(
      "#network-investigation-result"
    );

  networkAnswerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const answer = button.dataset.answer;

      if (answer === "4444") {

        networkInvestigationResult.textContent =
          "✅ Correct! Port 4444 with an unknown service and 96 outbound connections is unusual and should be investigated.";

        networkInvestigationResult.style.color =
          "#38bdf8";

        completeInvestigation("betterHackerNetworkInvestigationComplete");

      } else {

        networkInvestigationResult.textContent =
          "❌ Not quite. Look for the connection with unusual traffic volume and an unknown service.";

        networkInvestigationResult.style.color =
          "#f87171";

      }

    });

  });

}

  /* =========================
   INVESTIGATION PROGRESS
========================= */

const investigationSection =
  document.querySelector("#labs");
let investigationProgress = null;
let renderInvestigationOverview = function () {};

if (investigationSection) {

  investigationProgress =
    document.createElement("div");

  investigationProgress.className =
    "investigation-progress";

  investigationSection.appendChild(
    investigationProgress
  );

  function updateInvestigationProgress() {

    const investigations = INVESTIGATIONS;

    let completed = 0;

    let progressHTML =
      "<h3>🏆 Investigation Progress</h3>";

    investigations.forEach(function (investigation) {

      const complete =
        localStorage.getItem(investigation.key) === "true";

      if (complete) {
        completed++;
      }

      progressHTML += `
        <p>
          ${complete ? "✅" : "⬜"}
          ${investigation.name}
        </p>
      `;

    });

    progressHTML += `
      <strong>
        ${completed} / ${investigations.length}
        Investigations Completed
      </strong>
    `;

    if (completed === investigations.length) {

      progressHTML +=
        "<p>🎉 Investigation Level Complete!</p>";

    }

    investigationProgress.innerHTML =
      progressHTML;
  }

  function renderInvestigationCompletionStates() {
    INVESTIGATIONS.forEach(function (investigation) {
      const card = document.querySelector(investigation.selector);
      if (!card) return;
      const complete = localStorage.getItem(investigation.key) === "true";
      card.classList.toggle("activity-complete", complete);
      let badge = card.querySelector(".activity-complete-badge");
      if (complete && !badge) {
        badge = document.createElement("p");
        badge.className = "activity-complete-badge";
        badge.textContent = "✓ Completed — you can review this investigation again.";
        card.insertBefore(badge, card.firstChild);
      } else if (!complete && badge) badge.remove();
    });
  }

  // Keep the block-scoped investigation renderers available to shared refresh paths.
  globalThis.BetterHackerRefreshInvestigations = function () {
    updateInvestigationProgress();
    renderInvestigationCompletionStates();
  };

  updateInvestigationProgress();
  renderInvestigationCompletionStates();

  investigationSection.addEventListener(
    "click",
    function (event) {

      if (
        event.target.matches(
          ".soc-answer, .network-answer, .phishing-answer, .windows-answer, .malware-answer, .brute-force-answer, .web-attack-answer"
        )
      ) {

        setTimeout(function () {
          updateInvestigationProgress();
          renderInvestigationCompletionStates();
          if (typeof renderInvestigationOverview === "function") renderInvestigationOverview();
          renderDashboard();
          const card = event.target.closest && event.target.closest(".lab-challenge");
          const investigation = INVESTIGATIONS.find(function (item) { return card && card.matches(item.selector); });
          const feedback = card && card.querySelector('[role="status"]');
          if (investigation && feedback) {
            companion.setContext({
              type: "investigation",
              topic: investigation.name,
              hint: investigation.hint,
              explanation: feedback.textContent.replace(/^[✅❌]\s*/, ""),
              submitted: true
            });
          }
        }, 0);

      }

    }
  );

}
  
/* =========================
   PHISHING EMAIL INVESTIGATION
========================= */

const phishingSection =
  document.querySelector("#labs");

if (phishingSection) {

  const phishingLab =
    document.createElement("div");

  phishingLab.className =
    "lab-challenge phishing-investigation-lab";

  phishingLab.innerHTML = `

    <h3>📧 Phishing Email Investigation</h3>

    <p>
      You are reviewing a suspicious email reported by an employee.
      Examine the details and decide whether the message is likely phishing.
    </p>

    <div class="command-list">

      <div class="command-item">
        <code>Sender</code>
        <span>security@micros0ft-support.com</span>
      </div>

      <div class="command-item">
        <code>Subject</code>
        <span>URGENT: Your account will be disabled today</span>
      </div>

      <div class="command-item">
        <code>Message</code>
        <span>Verify your account immediately to avoid suspension.</span>
      </div>

      <div class="command-item">
        <code>Link</code>
        <span>http://account-verification-login.example</span>
      </div>

      <div class="command-item">
        <code>Attachment</code>
        <span>Account_Update.zip</span>
      </div>

    </div>

    <p>
      <strong>Question:</strong>
      What is the best assessment of this email?
    </p>

    <div class="phishing-answer-options">

      <button type="button"
        class="secondary-button phishing-answer"
        data-answer="safe"
      >
        Safe email
      </button>

      <button type="button"
        class="secondary-button phishing-answer"
        data-answer="phishing"
      >
        Likely phishing
      </button>

      <button type="button"
        class="secondary-button phishing-answer"
        data-answer="ignore"
      >
        Ignore it without reviewing
      </button>

    </div>

    <p id="phishing-result" role="status" aria-live="polite"></p>

  `;

  phishingSection.appendChild(phishingLab);

  const phishingAnswerButtons =
    phishingLab.querySelectorAll(".phishing-answer");

  const phishingResult =
    phishingLab.querySelector("#phishing-result");

  phishingAnswerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const answer = button.dataset.answer;

      if (answer === "phishing") {

        phishingResult.textContent =
          "✅ Correct! The lookalike sender domain, urgent language, suspicious link, and ZIP attachment are strong phishing indicators.";

        phishingResult.style.color =
          "#38bdf8";

        completeInvestigation("betterHackerPhishingInvestigationComplete");

      } else {

        phishingResult.textContent =
          "❌ Not quite. Check the sender domain, urgency, link, and attachment.";

        phishingResult.style.color =
          "#f87171";

      }

    });

  });

}
/* =========================
   WINDOWS / ACTIVE DIRECTORY INVESTIGATION
========================= */

const windowsInvestigationSection =
  document.querySelector("#labs");

if (windowsInvestigationSection) {

  const windowsInvestigation =
    document.createElement("div");

  windowsInvestigation.className =
    "lab-challenge windows-investigation-lab";

  windowsInvestigation.innerHTML = `

    <h3>🪟 Windows / Active Directory Investigation</h3>

    <p>
      You are a security analyst reviewing unusual activity
      involving an employee account.
    </p>

    <div class="command-list">

      <div class="command-item">
        <code>User</code>
        <span>m.williams</span>
      </div>

      <div class="command-item">
        <code>Time</code>
        <span>3:42 AM</span>
      </div>

      <div class="command-item">
        <code>Failed Logins</code>
        <span>11 attempts</span>
      </div>

      <div class="command-item">
        <code>Successful Login</code>
        <span>Yes</span>
      </div>

      <div class="command-item">
        <code>Account Change</code>
        <span>User added to Administrators group</span>
      </div>

      <div class="command-item">
        <code>Device</code>
        <span>Unknown workstation</span>
      </div>

    </div>

    <p>
      <strong>Question:</strong>
      What should the security analyst do first?
    </p>

    <div class="windows-answer-options">

      <button type="button"
        class="secondary-button windows-answer"
        data-answer="ignore"
      >
        Ignore the activity
      </button>

      <button type="button"
        class="secondary-button windows-answer"
        data-answer="investigate"
      >
        Investigate and verify the account activity
      </button>

      <button type="button"
        class="secondary-button windows-answer"
        data-answer="delete"
      >
        Delete the logs
      </button>

    </div>

    <p id="windows-investigation-result" role="status" aria-live="polite"></p>

  `;

  windowsInvestigationSection.appendChild(
    windowsInvestigation
  );

  const windowsAnswerButtons =
    windowsInvestigation.querySelectorAll(
      ".windows-answer"
    );

  const windowsResult =
    windowsInvestigation.querySelector(
      "#windows-investigation-result"
    );

  windowsAnswerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const answer = button.dataset.answer;

      if (answer === "investigate") {

        windowsResult.textContent =
          "✅ Correct! The unusual login, unknown device, and administrator-group change should be investigated and verified.";

        windowsResult.style.color = "#38bdf8";

        completeInvestigation("betterHackerWindowsInvestigationComplete");

      } else {

        windowsResult.textContent =
          "❌ Not quite. Pay attention to the login activity, unknown device, and privilege change.";

        windowsResult.style.color = "#f87171";

      }

    });

  });

}
/* =========================
   MALWARE INVESTIGATION LAB
========================= */

const malwareInvestigationSection =
  document.querySelector("#labs");

if (malwareInvestigationSection) {

  const malwareInvestigation =
    document.createElement("div");

  malwareInvestigation.className =
    "lab-challenge malware-investigation-lab";

  malwareInvestigation.innerHTML = `

    <h3>🔎 Malware Investigation</h3>

    <p>
      You are investigating suspicious activity
      detected on an employee workstation.
    </p>

    <div class="command-list">

      <div class="command-item">
        <code>Process</code>
        <span>invoice_update.exe</span>
      </div>

      <div class="command-item">
        <code>Location</code>
        <span>Downloads folder</span>
      </div>

      <div class="command-item">
        <code>Parent Process</code>
        <span>WINWORD.EXE</span>
      </div>

      <div class="command-item">
        <code>Network Activity</code>
        <span>Repeated outbound connections to an unknown server</span>
      </div>

      <div class="command-item">
        <code>Security Alert</code>
        <span>Suspicious executable behavior detected</span>
      </div>

    </div>

    <p>
      <strong>Question:</strong>
      What is the best next action?
    </p>

    <div class="malware-answer-options">

      <button type="button"
        class="secondary-button malware-answer"
        data-answer="ignore"
      >
        Ignore the process
      </button>

      <button type="button"
        class="secondary-button malware-answer"
        data-answer="investigate"
      >
        Isolate and investigate the workstation
      </button>

      <button type="button"
        class="secondary-button malware-answer"
        data-answer="allow"
      >
        Allow the program to continue
      </button>

    </div>

    <p id="malware-investigation-result" role="status" aria-live="polite"></p>

  `;

  malwareInvestigationSection.appendChild(
    malwareInvestigation
  );

  const malwareAnswerButtons =
    malwareInvestigation.querySelectorAll(
      ".malware-answer"
    );

  const malwareResult =
    malwareInvestigation.querySelector(
      "#malware-investigation-result"
    );

  malwareAnswerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const answer = button.dataset.answer;

      if (answer === "investigate") {

        malwareResult.textContent =
          "✅ Correct! The suspicious executable and outbound connections justify isolating and investigating the workstation.";

        malwareResult.style.color = "#38bdf8";

        completeInvestigation("betterHackerMalwareInvestigationComplete");

      } else {

        malwareResult.textContent =
          "❌ Not quite. Look at the suspicious executable, parent process, and outbound network activity.";

        malwareResult.style.color = "#f87171";

      }

    });

  });

}
/* =========================
   BRUTE FORCE INVESTIGATION LAB
========================= */

const bruteForceInvestigationSection =
  document.querySelector("#labs");

if (bruteForceInvestigationSection) {

  const bruteForceInvestigation =
    document.createElement("div");

  bruteForceInvestigation.className =
    "lab-challenge brute-force-investigation-lab";

  bruteForceInvestigation.innerHTML = `

    <h3>🔐 Brute Force Investigation</h3>

    <p>
      You are reviewing suspicious login activity
      targeting an employee account.
    </p>

    <div class="command-list">

      <div class="command-item">
        <code>User</code>
        <span>a.johnson</span>
      </div>

      <div class="command-item">
        <code>Failed Logins</code>
        <span>86 attempts in 4 minutes</span>
      </div>

      <div class="command-item">
        <code>Source IP</code>
        <span>203.0.113.42</span>
      </div>

      <div class="command-item">
        <code>Passwords Tried</code>
        <span>Many different passwords</span>
      </div>

      <div class="command-item">
        <code>Successful Login</code>
        <span>No</span>
      </div>

    </div>

    <p>
      <strong>Question:</strong>
      What type of attack is most likely occurring?
    </p>

    <div class="brute-force-answer-options">

      <button type="button"
        class="secondary-button brute-force-answer"
        data-answer="phishing"
      >
        Phishing
      </button>

      <button type="button"
        class="secondary-button brute-force-answer"
        data-answer="bruteforce"
      >
        Brute Force Attack
      </button>

      <button type="button"
        class="secondary-button brute-force-answer"
        data-answer="malware"
      >
        Malware Infection
      </button>

    </div>

    <p id="brute-force-investigation-result" role="status" aria-live="polite"></p>

  `;

  bruteForceInvestigationSection.appendChild(
    bruteForceInvestigation
  );

  const bruteForceAnswerButtons =
    bruteForceInvestigation.querySelectorAll(
      ".brute-force-answer"
    );

  const bruteForceResult =
    bruteForceInvestigation.querySelector(
      "#brute-force-investigation-result"
    );

  bruteForceAnswerButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const answer = button.dataset.answer;

      if (answer === "bruteforce") {

        bruteForceResult.textContent =
          "✅ Correct! A large number of rapid failed login attempts using many passwords strongly suggests a brute force attack.";

        bruteForceResult.style.color =
          "#38bdf8";

        completeInvestigation("betterHackerBruteForceInvestigationComplete");

      } else {

        bruteForceResult.textContent =
          "❌ Not quite. Focus on the rapid failed login attempts and many password guesses.";

        bruteForceResult.style.color =
          "#f87171";

      }

    });

  });

}
/* =========================
   WEB ATTACK INVESTIGATION LAB
========================= */

const webAttackSection =
  document.querySelector("#labs");

if (webAttackSection) {

  const webAttackInvestigation =
    document.createElement("div");

  webAttackInvestigation.className =
    "lab-challenge web-attack-investigation-lab";

  webAttackInvestigation.innerHTML = `

    <h3>🌐 Web Attack Investigation</h3>

    <p>
      You are a security analyst reviewing suspicious
      requests sent to a company website.
    </p>

    <div class="command-list">

      <div class="command-item">
        <code>Target</code>
        <span>/login.php</span>
      </div>

      <div class="command-item">
        <code>Parameter</code>
        <span>username</span>
      </div>

      <div class="command-item">
        <code>Suspicious Input</code>
        <span>' OR '1'='1</span>
      </div>

      <div class="command-item">
        <code>Requests</code>
        <span>37 attempts in 2 minutes</span>
      </div>

      <div class="command-item">
        <code>Source</code>
        <span>Unknown external IP</span>
      </div>

    </div>

    <p>
      <strong>Question:</strong>
      What type of web attack should the analyst investigate?
    </p>

    <div class="web-attack-answer-options">

      <button type="button"
        class="secondary-button web-attack-answer"
        data-answer="xss"
      >
        Cross-Site Scripting
      </button>

      <button type="button"
        class="secondary-button web-attack-answer"
        data-answer="sqli"
      >
        SQL Injection
      </button>

      <button type="button"
        class="secondary-button web-attack-answer"
        data-answer="phishing"
      >
        Phishing
      </button>

    </div>

    <p id="web-attack-investigation-result" role="status" aria-live="polite"></p>

  `;

  webAttackSection.appendChild(
    webAttackInvestigation
  );

  const webAttackButtons =
    webAttackInvestigation.querySelectorAll(
      ".web-attack-answer"
    );

  const webAttackResult =
    webAttackInvestigation.querySelector(
      "#web-attack-investigation-result"
    );

  webAttackButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const answer = button.dataset.answer;

      if (answer === "sqli") {

        webAttackResult.textContent =
          "✅ Correct! The suspicious input attempts to manipulate the SQL query, indicating a SQL injection attack.";

        webAttackResult.style.color =
          "#38bdf8";

        completeInvestigation("betterHackerWebAttackInvestigationComplete");

      } else {

        webAttackResult.textContent =
          "❌ Not quite. Examine how the input could affect a database query.";

        webAttackResult.style.color =
          "#f87171";

      }

    });

  });

}

/* =========================
   INVESTIGATION NAVIGATION & HINTS
========================= */

if (investigationSection) {
  const investigationCards = [];
  const investigationOverview = document.createElement("nav");
  investigationOverview.className = "investigation-overview";
  investigationOverview.setAttribute("aria-labelledby", "investigation-overview-title");
  renderInvestigationOverview = function () {
    investigationOverview.innerHTML = '<h3 id="investigation-overview-title">Defensive Investigations</h3>' +
      '<p>Open an investigation, separate relevant evidence from background details, and choose the safest defensive conclusion. Content remains available for review.</p><ul>' +
      INVESTIGATIONS.map(function (investigation) {
        const complete = localStorage.getItem(investigation.key) === "true";
        return '<li><a href="#' + investigation.anchor + '"><strong>' + (complete ? 'Review' : 'Start') + ':</strong> ' + investigation.name +
          '<span>' + (complete ? 'Completed · review without duplicate XP' : 'Not started') + '</span></a></li>';
      }).join("") + '</ul>';
  };
  renderInvestigationOverview();

  INVESTIGATIONS.forEach(function (investigation) {
    const card = document.querySelector(investigation.selector);
    if (!card) return;
    investigationCards.push(card);
    card.id = investigation.anchor;
    const heading = card.querySelector("h3");
    if (heading) heading.tabIndex = -1;
    const evidence = card.querySelector(".command-list");
    if (evidence) {
      evidence.setAttribute("aria-label", "Simulated evidence to analyze");
      const guide = document.createElement("p");
      guide.className = "evidence-guide";
      guide.innerHTML = "<strong>Evidence analysis:</strong> identify the clue that changes risk, note supporting clues, and do not over-weight ordinary or non-diagnostic details.";
      evidence.parentElement.insertBefore(guide, evidence);
    }
    const result = card.querySelector('[role="status"]');
    if (result) {
      const hintButton = document.createElement("button");
      hintButton.type = "button";
      hintButton.className = "secondary-button investigation-hint";
      hintButton.textContent = "Show Hint";
      hintButton.addEventListener("click", function () {
        result.className = "feedback-review";
        result.textContent = "Hint: " + investigation.hint;
        companion.setContext({ type: "investigation", topic: investigation.name, hint: investigation.hint, submitted: false });
      });
      result.parentElement.insertBefore(hintButton, result);
    }
  });

  if (investigationCards.length) {
    investigationSection.insertBefore(investigationOverview, investigationCards[0]);
    if (investigationProgress) investigationSection.insertBefore(investigationProgress, investigationCards[0]);
  }

  function focusInvestigationFromHash() {
    const investigation = INVESTIGATIONS.find(function (item) { return location.hash === "#" + item.anchor; });
    if (!investigation) return;
    const card = document.querySelector(investigation.selector);
    const heading = card && card.querySelector("h3");
    companion.setContext({ type: "investigation", topic: investigation.name, hint: investigation.hint, submitted: false });
    if (heading) heading.focus();
  }

  NAVIGATION_HANDLERS.push(focusInvestigationFromHash);
  focusInvestigationFromHash();
}
/* =========================
   WAITLIST SIGNUP
========================= */

/* =========================
   LEARNER DASHBOARD & COURSE REVIEW
========================= */

const COURSE_REVIEW_QUESTIONS = [
  {
    id: "fundamentals-least-privilege",
       type: "choice", topic: "Cybersecurity Fundamentals", lesson: "#fundamentals-lesson",
    scenario: "A teammate needs access to one shared project folder, but asks for an administrator account because it is faster.",
    prompt: "What is the safest response?",
    options: ["Give temporary administrator access", "Grant only the folder permission needed", "Share your own account", "Disable authentication for the folder"], answer: 1,
    why: "Least privilege means granting only the access needed for the task.",
    misconception: "Administrator access is tempting for convenience, but it unnecessarily increases the impact of mistakes or account compromise."
  },
  {
    id: "networking-dns-resolution",
       type: "choice", topic: "Networking", lesson: "#networking-lesson",
    scenario: "A browser can reach a training site by IP address but not by its domain name.",
    prompt: "Which service should you check first?",
    options: ["DNS", "Bluetooth", "File permissions", "Disk encryption"], answer: 0,
    why: "DNS translates domain names into IP addresses, so this symptom points first to name resolution.",
    misconception: "The web server may be working because its IP responds; changing file permissions would not repair domain lookup."
  },
  {
    id: "linux-current-directory",
       type: "short", topic: "Linux", lesson: "#linux-lesson",
    scenario: "You are in an authorized practice terminal and need to confirm your current directory before opening a file.",
    prompt: "Which Linux command should you run?", answers: ["pwd", "/bin/pwd"], displayAnswer: "pwd",
    why: "pwd prints the full path of the current working directory.",
    misconception: "Commands such as ls show directory contents, but do not directly answer which directory you are in."
  },
  {
    id: "web-parameterized-queries",
       type: "choice", topic: "Web Security", lesson: "#web-security-lesson",
    scenario: "A developer builds a database query by directly joining it with text submitted in a login form.",
    prompt: "What is the most appropriate defensive improvement?",
    options: ["Hide the login button", "Use parameterized queries and validate input", "Move the form lower on the page", "Publish the database password"], answer: 1,
    why: "Parameterized queries keep submitted values separate from SQL instructions; validation adds another useful control.",
    misconception: "Changing the interface does not address unsafe query construction and can create a false sense of security."
  },
  {
    id: "cryptography-password-hashing",
       type: "choice", topic: "Cryptography", lesson: "#cryptography-lesson",
    scenario: "A service must verify passwords without needing to recover the original passwords.",
    prompt: "Which approach is most appropriate?",
    options: ["Store plaintext", "Use reversible encryption with a public key", "Store salted password hashes", "Put passwords in filenames"], answer: 2,
    why: "A unique salt and a suitable password-hashing function allow verification without storing recoverable passwords.",
    misconception: "Reversible encryption still creates a key that could expose every password if compromised."
  },
  {
    id: "active-directory-access-review",
       type: "choice", topic: "Active Directory", lesson: "#active-directory-lesson",
    scenario: "An employee changes departments and no longer needs access to finance resources.",
    prompt: "What should an administrator do next?",
    options: ["Leave access indefinitely", "Review group membership and remove unneeded access", "Delete all finance files", "Give the employee a second account"], answer: 1,
    why: "Reviewing group membership applies least privilege while preserving the employee's legitimate account needs.",
    misconception: "Leaving historical access is convenient, but creates unnecessary risk as roles change."
  },
  {
    id: "soc-alert-validation",
       type: "choice", topic: "SOC & SIEM", lesson: "#soc-siem-lesson",
    scenario: "A SIEM alert reports many failed logins followed by one success from an unfamiliar location.",
    prompt: "What would you do next?",
    options: ["Immediately erase every log", "Validate the alert using related authentication and account activity", "Ignore it because one login succeeded", "Post the username publicly"], answer: 1,
    why: "Correlating related logs and context helps determine whether the alert represents account compromise before responding.",
    misconception: "A successful login after repeated failures can increase concern; ignoring it would discard an important signal."
  },
  {
    id: "testing-authorization",
       type: "choice", topic: "Security Testing", lesson: "#security-testing-lesson",
    scenario: "You discover a public website that looks interesting to scan for weaknesses.",
    prompt: "Which action is appropriate?",
    options: ["Scan it quietly", "Get explicit authorization and a defined scope first", "Test only late at night", "Ask a friend to scan it"], answer: 1,
    why: "Security testing requires explicit permission and an agreed scope before any testing begins.",
    misconception: "Low visibility or using someone else does not replace authorization and can still cause harm."
  },
  {
    id: "fundamentals-confidentiality",
       type: "choice", topic: "Cybersecurity Fundamentals", lesson: "#fundamentals-lesson",
    scenario: "A laptop containing confidential work is stolen, but its storage was strongly encrypted and the key was protected.",
    prompt: "Which part of the CIA triad did encryption primarily support?",
    options: ["Confidentiality", "Availability", "Convenience", "Performance"], answer: 0,
    why: "Encryption primarily protects confidentiality by making data unreadable without the key.",
    misconception: "Encryption can support a broader security plan, but it does not make a stolen laptop more available."
  },
  {
    id: "networking-https",
       type: "short", topic: "Networking", lesson: "#networking-lesson",
    scenario: "An approved inventory lists a web service using encrypted browser connections on its standard port.",
    prompt: "What protocol should appear in the inventory?", answers: ["https", "https protocol", "the https protocol", "https/tls", "https tls", "https://"], displayAnswer: "HTTPS",
    why: "HTTPS protects browser-to-server HTTP traffic with TLS.",
    misconception: "HTTP alone does not provide the encrypted transport described in the scenario."
  },
  {
    id: "linux-file-permissions",
       type: "choice", topic: "Linux", lesson: "#linux-lesson",
    scenario: "A script only needs to be read by its service account, but it is writable by every user.",
    prompt: "What is the safest general next step?",
    options: ["Review ownership and reduce permissions to what is required", "Make every file world-writable", "Disable logging", "Publish the script"], answer: 0,
    why: "Reviewing ownership and tightening permissions reduces unauthorized modification while keeping required access.",
    misconception: "Broad write permission may feel easier, but lets unrelated accounts alter the script."
  },
  {
    id: "web-object-authorization",
       type: "choice", topic: "Web Security", lesson: "#web-security-lesson",
    scenario: "A signed-in learner changes an ID in a URL and can view another learner's private record.",
    prompt: "Which control is most important to add?",
    options: ["A brighter error page", "Server-side authorization for every record request", "A longer URL", "Client-side hiding only"], answer: 1,
    why: "The server must verify that the signed-in user is authorized to access the requested object every time.",
    misconception: "Hiding links in the browser does not stop a user from requesting a changed URL directly."
  },
  {
    id: "cryptography-integrity-hash",
       type: "choice", topic: "Cryptography", lesson: "#cryptography-lesson",
    scenario: "You downloaded a legitimate training image and want to check whether the file changed during transfer.",
    prompt: "What should you compare?",
    options: ["Screen brightness", "A trusted published hash", "The filename length", "The folder color"], answer: 1,
    why: "Matching a freshly calculated hash to a trusted published value provides an integrity check.",
    misconception: "A filename can remain the same even when file contents have been altered."
  },
  {
    id: "soc-containment",
       type: "choice", topic: "SOC & SIEM", lesson: "#soc-siem-lesson",
    scenario: "Investigation confirms a workstation is communicating with known malicious infrastructure.",
    prompt: "What is the safest immediate response among these choices?",
    options: ["Contain the workstation using the approved incident plan", "Delete all company backups", "Announce unverified details", "Keep it connected for convenience"], answer: 0,
    why: "Approved containment limits further harm while preserving a coordinated investigation and response.",
    misconception: "Leaving a confirmed affected device connected prioritizes convenience over limiting impact."
  }
];

function isReviewAnswerCorrect(question, value) {
  if (question.type === "choice") return Number(value) === question.answer;
  const normalized = String(value).trim().toLowerCase().replace(/[.!?]+$/, "");
  return question.answers.includes(normalized);
}

function countCompletedExtensionLessons() {
  return countCompleted(EXTENSION_LESSONS.map(function (lesson) { return lesson.key; }));
}

function completeExtensionLesson(id, answer) {
  const lesson = EXTENSION_LESSONS.concat(PRACTICE_LESSONS).find(function (item) { return item.id === id; });
  if (!lesson || answer !== lesson.answer) return { correct: false, newlyCompleted: false };
  const newlyCompleted = localStorage.getItem(lesson.key) !== "true";
  if (newlyCompleted) localStorage.setItem(lesson.key, "true");
  return { correct: true, newlyCompleted: newlyCompleted };
}

function countCompleted(keys) {
  return keys.filter(function (key) { return localStorage.getItem(key) === "true"; }).length;
}

function readReviewResult() {
  try {
    const result = JSON.parse(localStorage.getItem(COURSE_REVIEW_STORAGE_KEY));
    if (!result || result.completed !== true || !Number.isInteger(result.score) ||
        result.total !== COURSE_REVIEW_QUESTIONS.length || result.score < 0 || result.score > result.total ||
        result.percentage !== Math.round((result.score / result.total) * 100) ||
        typeof result.completedAt !== "string" || !Number.isFinite(Date.parse(result.completedAt)) ||
        !result.topics || typeof result.topics !== "object" || Array.isArray(result.topics)) return null;
    const topicDefinitions = {};
    COURSE_REVIEW_QUESTIONS.forEach(function (question) {
      if (!topicDefinitions[question.topic]) topicDefinitions[question.topic] = { total: 0, lesson: question.lesson };
      topicDefinitions[question.topic].total++;
    });
    const topicEntries = Object.entries(result.topics);
    if (topicEntries.length !== Object.keys(topicDefinitions).length || topicEntries.some(function (entry) {
      const topic = entry[0];
      const value = entry[1];
      const expected = topicDefinitions[topic];
      return !expected || !value || !Number.isInteger(value.correct) || value.total !== expected.total ||
        value.correct < 0 || value.correct > value.total || value.lesson !== expected.lesson;
    })) return null;
    return result;
  } catch (error) {
    return null;
  }
}

function getDashboardState() {
  const lessonsCompleted = countCompleted(LESSON_PROGRESS.map(function (lesson) { return lesson.key; }));
  const exercisesCompleted = readCompletedLabs();
  const investigationsCompleted = countCompleted(INVESTIGATIONS.map(function (investigation) { return investigation.key; }));
  const reviewResult = readReviewResult();
  const extensionLessonsCompleted = countCompletedExtensionLessons();
  const completedActivities = lessonsCompleted + exercisesCompleted + investigationsCompleted + (reviewResult ? 1 : 0);
  const percentage = Math.round((completedActivities / CORE_ACTIVITY_TOTAL) * 100);
  let recommendation;
  const nextLesson = LESSON_PROGRESS.find(function (lesson) { return localStorage.getItem(lesson.key) !== "true"; });

  if (nextLesson) {
    recommendation = { target: nextLesson.target, name: nextLesson.name, type: "Lesson", xp: 100,
      why: "Lessons establish the concepts used in every later hands-on activity.", practice: "Build the next cybersecurity foundation in the lesson sequence.", action: completedActivities === 0 ? "Start first lesson" : "Continue lesson" };
  } else if (exercisesCompleted < GUIDED_EXERCISE_TOTAL) {
    const lab = GUIDED_LABS[exercisesCompleted];
    recommendation = { target: "#lab-" + lab.id, name: lab.title, type: "Guided Lab", xp: 75,
      why: "The lessons are complete, so the next step is structured hands-on practice.", practice: lab.learn, action: "Open guided lab" };
  } else if (investigationsCompleted < INVESTIGATIONS.length) {
    const investigation = INVESTIGATIONS.find(function (item) { return localStorage.getItem(item.key) !== "true"; });
    recommendation = { target: "#" + investigation.anchor, name: investigation.name, type: "Defensive Investigation", xp: 125,
      why: "Guided labs are complete; now apply those skills to simulated defensive evidence.", practice: investigation.hint, action: "Open investigation" };
  } else if (!reviewResult) {
    recommendation = { target: "#course-review", name: "Course Review", type: "Knowledge Checkpoint", xp: 200,
      why: "All lessons, labs, and investigations are complete; consolidate them in the final review.", practice: "Apply concepts from all eight lessons to 14 defensive decisions.", action: "Start Course Review" };
  } else if (extensionLessonsCompleted < EXTENSION_LESSONS.length) {
    const extension = EXTENSION_LESSONS.find(function (item) { return localStorage.getItem(item.key) !== "true"; });
    recommendation = { target: extension.target, name: extension.name, type: "Supplemental Lesson", xp: 0,
      why: "The Core Path is complete; this optional lesson expands a roadmap topic without changing 8/8 progress.", practice: "Extend your defensive foundations with a lesson and knowledge check.", action: "Open supplemental lesson" };
  } else {
    recommendation = { target: "#daily-challenge", name: "Daily Cyber Challenge", type: "Optional maintenance", xp: 50,
      why: "Core Path Complete. Daily practice can maintain recall without adding a 21st core activity.", practice: "Practice one safe defensive decision and maintain your streak.", action: "Try today’s challenge", secondaryTarget: "#course-review", secondaryAction: "Repeat Course Review" };
  }
  recommendation.label = completedActivities === CORE_ACTIVITY_TOTAL ? "Core Path Complete — " + recommendation.name :
    completedActivities === 0 ? "Start Learning: " + recommendation.name : "Continue Learning: " + recommendation.name;

  const stageDefinitions = [
    { name: "Foundations", completed: countCompleted(LESSON_PROGRESS.slice(0, 3).map(function (item) { return item.key; })), total: 3, target: (LESSON_PROGRESS.slice(0, 3).find(function (item) { return localStorage.getItem(item.key) !== "true"; }) || LESSON_PROGRESS[0]).target },
    { name: "Security Fundamentals", completed: countCompleted(LESSON_PROGRESS.slice(3).map(function (item) { return item.key; })), total: 5, target: (LESSON_PROGRESS.slice(3).find(function (item) { return localStorage.getItem(item.key) !== "true"; }) || LESSON_PROGRESS[3]).target },
    { name: "Defensive Operations", completed: exercisesCompleted, total: 4, target: exercisesCompleted < 4 ? "#lab-" + GUIDED_LABS[exercisesCompleted].id : "#lab-overview" },
    { name: "Investigation Skills", completed: investigationsCompleted, total: 7, target: investigationsCompleted < 7 ? "#" + INVESTIGATIONS.find(function (item) { return localStorage.getItem(item.key) !== "true"; }).anchor : "#investigation-soc" },
    { name: "Knowledge Checkpoint", completed: reviewResult ? 1 : 0, total: 1, target: "#course-review" }
  ];
  const stages = stageDefinitions.map(function (stage) {
    return Object.assign({}, stage, { status: stage.completed === 0 ? "Not Started" : stage.completed === stage.total ? "Complete" : "In Progress" });
  });
  const skillDefinitions = [
    ["Cybersecurity Foundations", [LESSON_PROGRESS[0].key]], ["Networking Fundamentals", [LESSON_PROGRESS[1].key, INVESTIGATIONS[1].key]],
    ["Linux Fundamentals", [LESSON_PROGRESS[2].key]], ["Web Security", [LESSON_PROGRESS[3].key, INVESTIGATIONS[6].key]],
    ["Cryptography", [LESSON_PROGRESS[4].key]], ["Active Directory", [LESSON_PROGRESS[5].key, INVESTIGATIONS[3].key]],
    ["SOC & SIEM", [LESSON_PROGRESS[6].key, INVESTIGATIONS[0].key]], ["Security Testing", [LESSON_PROGRESS[7].key]],
    ["Evidence Analysis", INVESTIGATIONS.map(function (item) { return item.key; })], ["Defensive Investigation", INVESTIGATIONS.map(function (item) { return item.key; })]
  ];
  const skills = skillDefinitions.map(function (definition) {
    const evidenceCount = countCompleted(definition[1]);
    return { name: definition[0], evidenceCount: evidenceCount, status: evidenceCount ? "Supported by completed learning" : "Upcoming learning" };
  });
  return { lessonsCompleted: lessonsCompleted, exercisesCompleted: exercisesCompleted, investigationsCompleted: investigationsCompleted,
    reviewResult: reviewResult, completedActivities: completedActivities, totalActivities: CORE_ACTIVITY_TOTAL, percentage: percentage,
    coreComplete: completedActivities === CORE_ACTIVITY_TOTAL, extensionLessonsCompleted: extensionLessonsCompleted,
    recommendation: recommendation, stages: stages, skills: skills };
}

function buildRetentionSnapshot() {
  const dashboard = getDashboardState();
  const completedKeys = new Set();
  LESSON_PROGRESS.forEach(function (item) { if (localStorage.getItem(item.key) === "true") completedKeys.add(item.key); });
  INVESTIGATIONS.forEach(function (item) { if (localStorage.getItem(item.key) === "true") completedKeys.add(item.key); });
  const attackBox = globalThis.BetterHackerAttackBox;
  const attackBoxXp = attackBox ? attackBox.totalXp(attackBox.read(localStorage)) : 0;
  return Object.assign({}, dashboard, { completedKeys: completedKeys, daily: RetentionState.readDailyState(localStorage), attackBoxXp: attackBoxXp });
}

function renderRetentionSummary() {
  const snapshot = buildRetentionSnapshot();
  const xp = RetentionState.deriveXp(snapshot, snapshot.daily, snapshot.attackBoxXp);
  const level = RetentionState.getLevel(xp);
  const achievements = Milestones.evaluateAchievements(snapshot);
  const badges = Milestones.evaluateBadges(snapshot);
  const set = function (selector, value) { const element=document.querySelector(selector); if (element) element.textContent=value; };
  set("#dashboard-xp", xp + " XP");
  set("#dashboard-level", "Level " + level.level + " — " + level.name);
  const today=RetentionState.localDateKey(new Date());
  const dailyComplete=snapshot.daily.records.some(function(record){return record.date===today;});
  set("#dashboard-daily", dailyComplete ? "Daily Practice completed today" : "Daily Practice available today");
  set("#dashboard-practice-count", "Daily Activities Completed: " + snapshot.daily.totalCompleted);
  set("#dashboard-streak", "Current streak: " + RetentionState.formatDayCount(RetentionState.activeDailyStreak(snapshot.daily, today)));
  set("#dashboard-longest-streak", "Longest streak: " + RetentionState.formatDayCount(snapshot.daily.longestStreak));
  set("#dashboard-achievements", achievements.filter(function (a) { return a.earned; }).length + " achievements");
  set("#dashboard-badges", badges.filter(function (b) { return b.earned; }).length + " skill badges");
  const progress=document.querySelector("#level-progress");
  const fill=document.querySelector("#level-progress-fill");
  if (progress) progress.setAttribute("aria-valuenow", String(level.progress));
  if (fill) fill.style.width=level.progress + "%";
  set("#level-progress-text", level.next ? level.xpToNext + " XP to " + level.next.name : "Top current level — more progression will be added");
  const achievementList=document.querySelector("#achievements-list");
  if (achievementList) achievementList.innerHTML=achievements.map(function (a) { return '<article class="milestone ' + (a.earned?'earned':'locked') + '"><strong>' + a.name + '</strong><span>' + (a.earned?'Earned':'Locked') + '</span><p>' + a.description + '</p></article>'; }).join("");
  const badgeList=document.querySelector("#skill-badges-list");
  if (badgeList) badgeList.innerHTML=badges.map(function (b) { const status=b.earned?'Earned':b.completed===0?'Not started':'In progress — '+b.completed+'/'+b.total+' requirements'; return '<article class="milestone ' + (b.earned?'earned':'locked') + '"><strong>' + b.name + '</strong><span>' + status + '</span><p>' + b.requirement + '</p><ul>' + b.evidence.map(function(e){return '<li>'+e+'</li>';}).join('') + '</ul></article>'; }).join("");
  const skillsSummary=document.querySelector("#skills-summary");
  if (skillsSummary) skillsSummary.textContent=achievements.filter(function(a){return a.earned;}).length + " of " + achievements.length + " achievements and " + badges.filter(function(b){return b.earned;}).length + " of " + badges.length + " skill badges earned.";
  return { snapshot:snapshot, xp:xp, level:level, achievements:achievements, badges:badges };
}

document.addEventListener("attack-box-completed", renderRetentionSummary);

function setDashboardCompanionContext(state) {
  const snapshot = buildRetentionSnapshot();
  const xp = RetentionState.deriveXp(snapshot, snapshot.daily);
  const level = RetentionState.getLevel(xp);
  const earnedAchievements = Milestones.evaluateAchievements(snapshot).filter(function (item) { return item.earned; }).map(function (item) { return item.name; });
  const earnedBadges = Milestones.evaluateBadges(snapshot).filter(function (item) { return item.earned; }).map(function (item) { return item.name; });
  const stageSummary = state.stages.map(function (stage) { return stage.name + ": " + stage.status; }).join("; ");
  companion.setContext({ type: "dashboard", topic: "Learner Dashboard", submitted: true,
    recommendation: state.recommendation.name + " (" + state.recommendation.type + ") because " + state.recommendation.why,
    stages: stageSummary, coreProgress: state.completedActivities + "/" + state.totalActivities + " (" + state.percentage + "%)",
    xpSummary: xp + " XP, Level " + level.level + " — " + level.name,
    rewards: (earnedAchievements.length ? earnedAchievements.join(", ") : "No achievements earned yet") + "; " + (earnedBadges.length ? earnedBadges.join(", ") : "no skill badges earned yet"),
    dailyRule: "A valid Daily Cyber Challenge completion awards 50 XP once per local date; repeats do not award duplicate XP." });
}

function renderDashboard() {
  const state = getDashboardState();
  const setText = function (selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };
  setText("#dashboard-hands-on", countCompleted(PRACTICE_LESSONS.map(function (lesson) { return lesson.key; })) + " / " + PRACTICE_LESSONS.length + " completed");
  setText("#dashboard-library", RetentionState.readPracticeLibraryState(localStorage).completed.length + " / " + globalThis.BetterHackerChallenges.CHALLENGES.length + " practiced");
  setText("#dashboard-topics", readAssistantProgress().length + " / " + ASSISTANT_TOPICS.length + " completed");
  setText("#dashboard-lessons", state.lessonsCompleted + " / " + LESSON_PROGRESS.length + " completed");
  setText("#dashboard-extension-lessons", state.extensionLessonsCompleted + " / " + EXTENSION_LESSONS.length + " completed");
  setText("#dashboard-exercises", state.exercisesCompleted + " / " + GUIDED_EXERCISE_TOTAL + " completed");
  setText("#dashboard-investigations", state.investigationsCompleted + " / " + INVESTIGATIONS.length + " completed");
  setText("#dashboard-review-status", state.reviewResult ? "Completed — " + state.reviewResult.score + " / " + state.reviewResult.total + " (" + state.reviewResult.percentage + "%)" : "Not Started");
  setText("#core-path-count", state.completedActivities + " / " + state.totalActivities + " activities completed");
  setText("#core-path-percent", state.percentage + "% complete");
  const coreProgress = document.querySelector("#core-path-progress");
  const coreFill = document.querySelector("#core-path-progress-fill");
  if (coreProgress) {
    coreProgress.setAttribute("aria-valuenow", String(state.percentage));
    coreProgress.setAttribute("aria-valuetext", state.completedActivities + " of " + state.totalActivities + " Core Path activities completed");
  }
  if (coreFill) coreFill.style.width = state.percentage + "%";

  const path = document.querySelector("#learning-path-stages");
  if (path) path.innerHTML = state.stages.map(function (stage, index) {
    return '<li><a href="' + stage.target + '"><span>Stage ' + (index + 1) + '</span><strong>' + stage.name + '</strong><em>' + stage.status + ' · ' + stage.completed + '/' + stage.total + '</em></a></li>';
  }).join("");

  const next = document.querySelector("#dashboard-next");
  if (next) next.innerHTML = '<strong>' + (state.coreComplete ? 'Core Path Complete' : 'Recommended next activity') + '</strong><h3>' + state.recommendation.name + ' <span>(' + state.recommendation.type + ')</span></h3>' +
    '<p><b>Why next:</b> ' + state.recommendation.why + '</p><p><b>You will practice:</b> ' + state.recommendation.practice + '</p><p><b>XP contribution:</b> ' + state.recommendation.xp + ' XP' + '</p>' +
    '<a class="primary-button" href="' + state.recommendation.target + '">' + state.recommendation.action + '</a>' + (state.recommendation.secondaryTarget ? ' <a class="secondary-button" href="' + state.recommendation.secondaryTarget + '">' + state.recommendation.secondaryAction + '</a>' : '');

  const daily = RetentionState.readDailyState(localStorage);
  const dailyComplete = daily.records.some(function (record) { return record.date === RetentionState.localDateKey(new Date()); });
  setText("#today-daily", dailyComplete ? "Today’s Daily Challenge is completed." : "Today’s Daily Challenge is available.");
  setText("#today-streaks", "Current streak: " + RetentionState.formatDayCount(RetentionState.activeDailyStreak(daily, RetentionState.localDateKey(new Date()))) + " · Longest streak: " + RetentionState.formatDayCount(daily.longestStreak));
  setText("#today-next", state.coreComplete ? "Core Path Complete — next optional activity: " + state.recommendation.name + "." : "Next core activity: " + state.recommendation.name + " (" + state.recommendation.type + ").");
  const todayAction = document.querySelector("#today-action");
  if (todayAction) { todayAction.href = state.recommendation.target; todayAction.textContent = state.recommendation.action; }

  const skillList = document.querySelector("#learning-indicators");
  if (skillList) skillList.innerHTML = state.skills.map(function (skill) {
    return '<li class="' + (skill.evidenceCount ? 'supported' : 'upcoming') + '"><strong>' + skill.name + '</strong><span>' + skill.status + '</span></li>';
  }).join("");

  const achievement = document.querySelector("#knowledge-checkpoint");
  if (achievement && state.reviewResult) {
    achievement.classList.add("achievement-unlocked");
    achievement.setAttribute("aria-label", "Knowledge Checkpoint achievement unlocked");
    achievement.querySelector("span").textContent = "✓";
  }
  const existingContinueButton = document.querySelector(".continue-learning-button");
  if (existingContinueButton) {
    existingContinueButton.href = state.recommendation.target;
    existingContinueButton.textContent = "▶ " + state.recommendation.label;
  }
  renderRetentionSummary();
  setDashboardCompanionContext(state);
  return state;
}

const continueLearningButton = document.createElement("a");
const dashboardState = renderDashboard();
continueLearningButton.href = dashboardState.recommendation.target;
continueLearningButton.textContent = "▶ " + dashboardState.recommendation.label;
continueLearningButton.className = "primary-button continue-learning-button";
const learnSection = document.querySelector("#learn");
if (learnSection) {
  const progressText = document.querySelector("#course-progress-text");
  if (progressText) progressText.insertAdjacentElement("afterend", continueLearningButton);
}

const dashboardActivitySection = document.querySelector("#labs");
if (dashboardActivitySection) {
  dashboardActivitySection.addEventListener("click", function () {
    setTimeout(renderDashboard, 0);
  });
}

const reviewIntro = document.querySelector("#review-intro");
const reviewForm = document.querySelector("#review-question");
const reviewResults = document.querySelector("#review-results");
let reviewIndex = 0;
let reviewScore = 0;
let reviewTopicResults = {};
let reviewAnswered = false;

function showStoredReviewResult() {
  const result = readReviewResult();
  const previous = document.querySelector("#review-previous-result");
  const details = document.querySelector("#review-previous-topics");
  if (previous) previous.textContent = result
    ? "Most recent result: " + result.score + " / " + result.total + " (" + result.percentage + "%)."
    : "No course review completed yet.";
  if (details) {
    details.innerHTML = result
      ? "<h4>Most recent topic review</h4><ul>" + Object.keys(result.topics).map(function (topic) {
          const value = result.topics[topic];
          return '<li><a href="' + value.lesson + '">' + topic + '</a>: ' + value.correct + ' / ' + value.total + ' answered correctly</li>';
        }).join("") + "</ul>"
      : "";
  }
}
globalThis.BetterHackerRefreshCourseReview = showStoredReviewResult;

function renderReviewQuestion() {
  const question = COURSE_REVIEW_QUESTIONS[reviewIndex];
  reviewAnswered = false;
  if (typeof companion !== "undefined") companion.setContext({ type:"review", topic:question.topic, hint:question.misconception, explanation:question.why, submitted:false });
  document.querySelector("#review-progress").textContent = "Question " + (reviewIndex + 1) + " of " + COURSE_REVIEW_QUESTIONS.length;
  document.querySelector("#review-topic").textContent = question.topic;
  document.querySelector("#review-prompt").textContent = question.prompt;
  const scenario = document.querySelector("#review-scenario");
  scenario.textContent = question.scenario;
  scenario.hidden = !question.scenario;
  const answers = document.querySelector("#review-answers");
  answers.innerHTML = "";

  if (question.type === "choice") {
    question.options.forEach(function (option, index) {
      const label = document.createElement("label");
      label.className = "review-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "review-answer";
      input.value = String(index);
      label.appendChild(input);
      label.appendChild(document.createTextNode(option));
      answers.appendChild(label);
    });
  } else {
    const label = document.createElement("label");
    label.setAttribute("for", "review-short-answer");
    label.textContent = "Your answer";
    const input = document.createElement("input");
    input.id = "review-short-answer";
    input.name = "review-answer";
    input.type = "text";
    input.autocomplete = "off";
    answers.appendChild(label);
    answers.appendChild(input);
  }
  document.querySelector("#review-feedback").hidden = true;
  document.querySelector("#next-review-question").hidden = true;
  document.querySelector("#submit-review-answer").hidden = false;
  const firstControl = answers.querySelector("input");
  if (firstControl) firstControl.focus();
}

function startCourseReview() {
  reviewIndex = 0;
  reviewScore = 0;
  reviewTopicResults = {};
  reviewIntro.hidden = true;
  reviewResults.hidden = true;
  reviewForm.hidden = false;
  renderReviewQuestion();
}

function submitReviewAnswer(event) {
  event.preventDefault();
  if (reviewAnswered) return;
  const question = COURSE_REVIEW_QUESTIONS[reviewIndex];
  const selected = reviewForm.querySelector('input[name="review-answer"]:checked');
  const shortInput = reviewForm.querySelector('#review-short-answer');
  if (!selected && (!shortInput || !shortInput.value.trim())) {
    const feedback = document.querySelector("#review-feedback");
    feedback.hidden = false;
    feedback.className = "review-feedback review-feedback-neutral";
    feedback.textContent = "Choose or enter an answer before submitting.";
    return;
  }
  const correct = isReviewAnswerCorrect(question, question.type === "choice" ? selected.value : shortInput.value);
  reviewAnswered = true;
  if (typeof companion !== "undefined") companion.setContext({ submitted:true, explanation:question.why });
  if (!reviewTopicResults[question.topic]) reviewTopicResults[question.topic] = { correct: 0, total: 0, lesson: question.lesson };
  reviewTopicResults[question.topic].total++;
  if (correct) {
    reviewScore++;
    reviewTopicResults[question.topic].correct++;
  }
  reviewForm.querySelectorAll("input").forEach(function (input) { input.disabled = true; });
  const correctAnswer = question.type === "choice" ? question.options[question.answer] : question.displayAnswer;
  const feedback = document.querySelector("#review-feedback");
  feedback.hidden = false;
  feedback.className = "review-feedback " + (correct ? "review-feedback-correct" : "review-feedback-learning");
  feedback.innerHTML = "<h3>" + (correct ? "That’s right" : "A useful concept to revisit") + "</h3>" +
    (correct ? "" : "<p><strong>Best answer:</strong> " + correctAnswer + "</p>") +
    "<p>" + question.why + "</p><p><strong>Why another choice may be tempting:</strong> " + question.misconception + "</p>" +
    '<p><strong>Lesson connection:</strong> <a href="' + question.lesson + '">' + question.topic + "</a></p>";
  document.querySelector("#submit-review-answer").hidden = true;
  const next = document.querySelector("#next-review-question");
  next.textContent = reviewIndex === COURSE_REVIEW_QUESTIONS.length - 1 ? "See My Results" : "Next Question";
  next.hidden = false;
  next.focus();
}

function finishCourseReview() {
  const total = COURSE_REVIEW_QUESTIONS.length;
  const percentage = Math.round((reviewScore / total) * 100);
  const result = { completed: true, score: reviewScore, total: total, percentage: percentage, completedAt: new Date().toISOString(), topics: reviewTopicResults };
  localStorage.setItem(COURSE_REVIEW_STORAGE_KEY, JSON.stringify(result));
  showStoredReviewResult();
  reviewForm.hidden = true;
  reviewResults.hidden = false;
  const strong = [];
  const review = [];
  Object.keys(reviewTopicResults).forEach(function (topic) {
    const value = reviewTopicResults[topic];
    (value.correct / value.total >= 0.5 ? strong : review).push({ topic: topic, lesson: value.lesson });
  });
  const links = function (items) { return items.length ? '<ul>' + items.map(function (item) { return '<li><a href="' + item.lesson + '">' + item.topic + '</a></li>'; }).join("") + '</ul>' : '<p>Keep using the lesson links below to reinforce every topic.</p>'; };
  reviewResults.innerHTML = '<p role="status">' + localStorage.feedback('Review result saved.', COURSE_REVIEW_STORAGE_KEY) + '</p><h3>Course Review Complete</h3><p class="review-score"><strong>' + reviewScore + ' / ' + total + '</strong><span>' + percentage + '%</span></p>' +
    '<div class="review-topic-columns"><div><h4>Answered correctly</h4>' + links(strong) + '</div><div><h4>Worth revisiting</h4>' + links(review) + '</div></div>' +
    '<p>Your result is a study guide, not a label. Revisit any lesson and try again whenever you are ready.</p><button id="review-again" class="primary-button" type="button">Review Again</button>';
  document.querySelector("#review-again").addEventListener("click", startCourseReview);
  renderDashboard();
  reviewResults.focus();
}

if (reviewIntro && reviewForm && reviewResults) {
  reviewResults.tabIndex = -1;
  showStoredReviewResult();
  document.querySelector("#start-course-review").addEventListener("click", startCourseReview);
  reviewForm.addEventListener("submit", submitReviewAnswer);
  document.querySelector("#next-review-question").addEventListener("click", function () {
    if (reviewIndex < COURSE_REVIEW_QUESTIONS.length - 1) {
      reviewIndex++;
      renderReviewQuestion();
    } else {
      finishCourseReview();
    }
  });
}

/* =========================
   DAILY CHALLENGE & AUTHORED COMPANION
========================= */
const dailyCard = document.querySelector("#daily-challenge-card");
const dailyPracticeUI = dailyCard ? globalThis.BetterHackerDailyPracticeUI.create({
  root: document.querySelector("#daily-challenge"), storage: localStorage, companion: companion,
  onComplete: function () { renderDashboard(); }
}) : null;
function renderDailyChallenge() { if (dailyPracticeUI) dailyPracticeUI.refresh(); }
NAVIGATION_HANDLERS.push(function () { if (dailyPracticeUI) dailyPracticeUI.navigate(location.hash || ""); });
renderDailyChallenge();

function renderExtensionLessonProgress() {
  renderPracticeProgress();
  EXTENSION_LESSONS.forEach(function (lesson) {
    const complete = localStorage.getItem(lesson.key) === "true";
    const card = document.querySelector('.extension-lesson-card[data-extension-id="' + lesson.id + '"]');
    if (card) card.classList.toggle("activity-complete", complete);
  });
}

document.querySelectorAll(".extension-check").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const extensionLesson = EXTENSION_LESSONS.find(function (item) { return item.id === form.dataset.extensionId; });
    const selected = form.querySelector('input[type="radio"]:checked');
    const feedback = form.querySelector(".extension-feedback");
    if (!extensionLesson || !feedback) return;
    if (!selected) {
      feedback.className = "extension-feedback feedback-review";
      feedback.textContent = "Choose an answer first. Review the lesson or ask Byte for a conceptual hint.";
      return;
    }
    const result = completeExtensionLesson(extensionLesson.id, selected.value);
    if (!result.correct) {
      feedback.className = "extension-feedback feedback-review";
      feedback.textContent = "Not quite. Choose the authorized response that observes or contains safely and preserves evidence.";
      companion.setContext({ type: "lesson", activityId: extensionLesson.id, topic: extensionLesson.name, hint: extensionLesson.hint, lookFor: extensionLesson.lookFor, submitted: true, explanation: feedback.textContent });
      return;
    }
    feedback.className = "extension-feedback feedback-success";
    feedback.textContent = "Correct. " + localStorage.feedback(result.newlyCompleted ? "Lesson complete. Your supplemental progress has been saved." : "You already completed this lesson, so reviewing it does not award duplicate completion or XP.", extensionLesson.key);
    companion.setContext({ type: "lesson", activityId: extensionLesson.id, topic: extensionLesson.name, hint: extensionLesson.hint, lookFor: extensionLesson.lookFor, submitted: true, explanation: feedback.textContent });
    renderExtensionLessonProgress();
    renderDashboard();
  });
});
renderExtensionLessonProgress();

document.querySelectorAll(".lesson-card").forEach(function(card){card.addEventListener("click",function(){companion.setContext({type:"lesson",topic:card.querySelector("h3").textContent,submitted:false});});});
function updateCompanionForLessonHash() {
  const lesson = LESSON_PROGRESS.find(function (item) { return location.hash === item.target; });
  if (lesson) {
    companion.setContext({ type: "lesson", topic: lesson.name, hint: "Review the learning objectives, then connect the Try It evidence to the principle asked about in the knowledge check.", lookFor: "the key term and the security goal it supports", submitted: false });
    const section = document.querySelector(lesson.target);
    const heading = section && section.querySelector("h2");
    if (heading) heading.focus();
  }
  const extensionLesson = EXTENSION_LESSONS.find(function (item) { return location.hash === item.target; });
  if (extensionLesson) {
    companion.setContext({ type: "lesson", activityId: extensionLesson.id, topic: extensionLesson.name, hint: extensionLesson.hint, lookFor: extensionLesson.lookFor, submitted: false });
    const extensionSection = document.querySelector(extensionLesson.target);
    const extensionHeading = extensionSection && extensionSection.querySelector("h2");
    if (extensionHeading) extensionHeading.focus();
  }
}

function checkPracticeAnswers(id, answers) {
  const lesson = PRACTICE_LESSONS.find(function (item) { return item.id === id; });
  if (!lesson || answers.length !== lesson.answers.length || !lesson.answers.every(function (answer, index) { return answer === answers[index]; })) return { correct: false, newlyCompleted: false };
  return completeExtensionLesson(id, "complete");
}
function setPracticeContext(lesson, submitted, explanation) {
  companion.setContext({ type: "activity", activityId: lesson.id, topic: lesson.name, hint: lesson.hint, lookFor: lesson.lookFor, submitted: submitted, explanation: explanation || "" });
}
function renderSkillPractice() {
  const cards = document.querySelector("#skill-practice-cards");
  const sections = document.querySelector("#skill-practice-sections");
  if (!cards || !sections) return;
  PRACTICE_LESSONS.filter(function (lesson) { return Array.isArray(lesson.questions); }).forEach(function (lesson) {
    const card = document.createElement("a");
    card.className = "card platform-entry-card";
    card.dataset.practiceId = lesson.id;
    card.href = lesson.target;
    const cardTitle = document.createElement("h3"); cardTitle.textContent = lesson.name;
    const cardCopy = document.createElement("p"); cardCopy.textContent = lesson.intro;
    const action = document.createElement("span"); action.className = "platform-entry-action"; action.textContent = "Start Practice →";
    const cardStatus = document.createElement("span"); cardStatus.className = "practice-status"; cardStatus.textContent = "Not completed";
    card.append(cardTitle, cardCopy, action, cardStatus); cards.appendChild(card);

    const section = document.createElement("section"); section.id = lesson.target.slice(1); section.className = "section extension-lesson";
    section.setAttribute("aria-labelledby", lesson.id + "-title");
    const label = document.createElement("p"); label.className = "section-label"; label.textContent = "SUPPLEMENTAL HANDS-ON PRACTICE — NO CORE XP";
    const title = document.createElement("h2"); title.id = lesson.id + "-title"; title.tabIndex = -1; title.textContent = lesson.name;
    const intro = document.createElement("p"); intro.textContent = lesson.intro;
    const status = document.createElement("p"); status.className = "practice-status"; status.setAttribute("role", "status"); status.textContent = "Not completed";
    const evidenceBlock = document.createElement("div"); evidenceBlock.className = "lesson-block";
    const evidenceTitle = document.createElement("h3"); evidenceTitle.textContent = "Supplied simulated evidence";
    const evidence = document.createElement("pre"); evidence.textContent = lesson.evidence;
    evidenceBlock.append(evidenceTitle, evidence);
    const hintDetails = document.createElement("details"); hintDetails.className = "lesson-block";
    const summary = document.createElement("summary"); summary.textContent = "Reasoning hint";
    const hint = document.createElement("p"); hint.textContent = lesson.hint;
    const clue = document.createElement("p"); clue.textContent = lesson.lookFor;
    hintDetails.append(summary, hint, clue);
    const form = document.createElement("form"); form.className = "lesson-block practice-check"; form.dataset.practiceId = lesson.id;
    lesson.questions.forEach(function (question, index) {
      const fieldset = document.createElement("fieldset");
      const legend = document.createElement("legend"); legend.textContent = question.prompt; fieldset.appendChild(legend);
      question.options.forEach(function (option, optionIndex) {
        const input = document.createElement("input"); input.type = "radio"; input.name = lesson.id + "-" + index; input.id = lesson.id + "-" + index + "-" + optionIndex; input.value = String(optionIndex);
        const optionLabel = document.createElement("label"); optionLabel.htmlFor = input.id; optionLabel.append(input, document.createTextNode(" " + option)); fieldset.appendChild(optionLabel);
      });
      form.appendChild(fieldset);
    });
    const submit = document.createElement("button"); submit.type = "submit"; submit.className = "primary-button"; submit.textContent = "Check Practice";
    const feedback = document.createElement("p"); feedback.className = "practice-feedback"; feedback.setAttribute("role", "status"); feedback.setAttribute("aria-live", "polite");
    const help = document.createElement("a"); help.className = "secondary-button"; help.href = "#coach"; help.dataset.practiceHelp = lesson.id; help.textContent = "Get Help With This Practice";
    const back = document.createElement("a"); back.href = "#labs"; back.textContent = "Return to Hands-On Practice";
    form.append(submit, feedback, help, document.createTextNode(" "), back);
    section.append(label, title, intro, status, evidenceBlock, hintDetails, form); sections.appendChild(section);
  });
}
renderSkillPractice();
function renderPracticeProgress() {
  PRACTICE_LESSONS.forEach(function (lesson) {
    const complete = localStorage.getItem(lesson.key) === "true";
    const card = document.querySelector('[data-practice-id="' + lesson.id + '"].card');
    const section = document.querySelector(lesson.target);
    [card, section].forEach(function (element) {
      if (!element) return;
      const status = element.querySelector(".practice-status");
      if (status) status.textContent = complete ? "✓ Completed — Review Practice" : "Not completed";
      element.classList.toggle("activity-complete", complete);
    });
  });
}
document.querySelectorAll(".practice-check").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const lesson = PRACTICE_LESSONS.find(function (item) { return item.id === form.dataset.practiceId; });
    if (!lesson) return;
    const answers = lesson.answers.map(function (_, index) {
      const selected = form.querySelector('input[name="' + lesson.id + '-' + index + '"]:checked');
      return selected ? selected.value : null;
    });
    const feedback = form.querySelector(".practice-feedback");
    if (answers.includes(null)) { feedback.textContent = "Answer every step first. Use the evidence and reasoning hint."; return; }
    const result = checkPracticeAnswers(lesson.id, answers);
    feedback.className = "practice-feedback " + (result.correct ? "feedback-success" : "feedback-review");
    feedback.textContent = (result.correct ? ("Correct. " + localStorage.feedback(result.newlyCompleted ? "Supplemental practice completed and saved. " : "Reviewing your completed practice. ", lesson.key)) : "Not quite — review the evidence and retry. Completion has not changed. ") + lesson.explanation;
    setPracticeContext(lesson, true, lesson.explanation);
    renderPracticeProgress();
    renderDashboard();
  });
});
document.querySelectorAll("[data-practice-help]").forEach(function (link) {
  link.addEventListener("click", function () {
    const lesson = PRACTICE_LESSONS.find(function (item) { return item.id === link.dataset.practiceHelp; });
    if (lesson) setPracticeContext(lesson, false);
  });
});
NAVIGATION_HANDLERS.push(function () {
  const lesson = PRACTICE_LESSONS.find(function (item) { return location.hash === item.target; });
  if (!lesson) return;
  setPracticeContext(lesson, false);
  const section = document.querySelector(lesson.target);
  const heading = section && section.querySelector("h2");
  if (heading) heading.focus();
});
renderPracticeProgress();

function handleNavigation() {
  NAVIGATION_HANDLERS.forEach(function (handler) { handler(); });
  updateCompanionForLessonHash();
  if (typeof location !== "undefined" && location.hash === "#dashboard") setDashboardCompanionContext(getDashboardState());
}
if (typeof window !== "undefined") window.addEventListener("hashchange", handleNavigation);
handleNavigation();
const labsForCompanion=document.querySelector("#labs");
if(labsForCompanion)labsForCompanion.addEventListener("click",function(event){const card=event.target.closest&&event.target.closest(".lab-challenge");if(card){const heading=card.querySelector("h3");companion.setContext({type:"activity",topic:heading?heading.textContent:"Cybersecurity practice",submitted:false});}});

const companionToggle=document.querySelector("#companion-toggle");
const companionPanel=document.querySelector("#companion-panel");
const companionClose=document.querySelector("#companion-close");
const companionResponse=document.querySelector("#companion-response");
let companionReturnFocus=null;
function openCompanion(){companionReturnFocus=document.activeElement;companionPanel.hidden=false;companionToggle.setAttribute("aria-expanded","true");companionClose.focus();}
function closeCompanion(){companionPanel.hidden=true;companionToggle.setAttribute("aria-expanded","false");if(companionReturnFocus&&companionReturnFocus.focus)companionReturnFocus.focus();}
if(companionToggle&&companionPanel&&companionClose){
  companionToggle.addEventListener("click",openCompanion); companionClose.addEventListener("click",closeCompanion);
  companionPanel.addEventListener("click",function(event){const action=event.target.dataset.companionAction;if(action)companionResponse.textContent=companion.respond(action);});
  document.addEventListener("keydown",function(event){if(event.key==="Escape"&&!companionPanel.hidden)closeCompanion();});
}

/* =========================
   RESET LEARNING PROGRESS
========================= */

const resetProgressButton =
  document.createElement("button");

resetProgressButton.textContent =
  "↻ Reset Learning Progress";

resetProgressButton.className =
  "secondary-button reset-progress-button";

if (learnSection) {

  continueLearningButton.insertAdjacentElement(
    "afterend",
    resetProgressButton
  );

  resetProgressButton.addEventListener(
    "click",
    function () {

      const confirmed =
        confirm(
          "Reset Better Hacker learning, Practice Library, Daily Challenge, XP, streak, achievement, and skill badge progress? Your authored portfolio projects and confirmed waitlist email will be kept."
        );

      if (!confirmed) {
        return;
      }

      localStorage.keys().forEach(
        function (key) {

          if (
            key.startsWith("betterHacker") &&
            key !== "betterHackerWaitlistEmail" &&
            key !== "betterHackerPortfolioProjects"
          ) {
            localStorage.removeItem(key);
          }

        }
      );

      if (!localStorage.hasFailures()) location.reload();
      else {
        refreshLearningUI(); renderDailyChallenge(); renderExtensionLessonProgress();
        if (typeof globalThis.BetterHackerRefreshLabCards === "function") globalThis.BetterHackerRefreshLabCards();
        if (typeof globalThis.BetterHackerRefreshAssistantProgress === "function") globalThis.BetterHackerRefreshAssistantProgress();
        if (typeof globalThis.BetterHackerRefreshCourseReview === "function") globalThis.BetterHackerRefreshCourseReview();
        document.dispatchEvent(new Event("daily-practice-completed"));
      }
    }
  );
}
  const waitlistForm = document.querySelector("#waitlist-form");
const waitlistButton = document.querySelector("#waitlist-button");
const waitlistEmail = document.querySelector("#waitlist-email");
const waitlistResult = document.querySelector("#waitlist-result");
let waitlistPending = false;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function renderJoinedWaitlistState() {
  const joinedEmail = localStorage.getItem("betterHackerWaitlistEmail");
  if (!joinedEmail || !waitlistResult) return;
  waitlistResult.textContent = "✓ Joined with " + joinedEmail + ".";
  waitlistResult.className = "feedback-success";
  if (waitlistEmail) waitlistEmail.value = joinedEmail;
  if (waitlistButton) waitlistButton.textContent = "Update Waitlist Email";
}

if (waitlistForm && waitlistButton && waitlistEmail && waitlistResult) {
  renderJoinedWaitlistState();
  waitlistForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (waitlistPending) return;
    const email = waitlistEmail.value.trim().toLowerCase();
    if (!isValidEmail(email)) {
      waitlistResult.textContent = "Enter a complete email address, such as you@example.com.";
      waitlistResult.className = "feedback-review";
      waitlistEmail.setAttribute("aria-invalid", "true");
      waitlistEmail.focus();
      return;
    }
    waitlistEmail.removeAttribute("aria-invalid");
    waitlistPending = true;
    waitlistButton.disabled = true;
    waitlistButton.textContent = "Joining…";
    waitlistResult.textContent = "Submitting your email…";
    try {
      const response = await fetch("https://formspree.io/f/xdeobdjl", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: email })
      });
      if (!response.ok) throw new Error("Waitlist request failed with status " + response.status);
      const emailSaved = localStorage.setItem("betterHackerWaitlistEmail", email);
      waitlistResult.textContent = "✓ You’re confirmed on the Better Hacker early-access list." + (emailSaved ? "" : " Your email could not be saved on this device; the signup was confirmed by Formspree.");
      waitlistResult.className = "feedback-success";
      waitlistButton.textContent = "Update Waitlist Email";
    } catch (error) {
      waitlistResult.textContent = "We couldn’t confirm your signup. Check your connection and try again.";
      waitlistResult.className = "feedback-review";
      waitlistButton.textContent = "Retry Joining";
    } finally {
      waitlistPending = false;
      waitlistButton.disabled = false;
    }
  });
}


// Keep open tabs in sync when another tab changes saved learning progress.
window.addEventListener("storage", function (event) {
  if (event.storageArea !== window.localStorage) return;
  // Any same-origin storage change may affect a visible learning summary.
  refreshLearningUI();
  renderDailyChallenge();
  renderExtensionLessonProgress();
  renderPracticeProgress();
  if (typeof globalThis.BetterHackerRefreshLabCards === "function") {
    globalThis.BetterHackerRefreshLabCards();
  }
  if (typeof globalThis.BetterHackerRefreshAssistantProgress === "function") {
    globalThis.BetterHackerRefreshAssistantProgress();
  }
  if (typeof globalThis.BetterHackerRefreshCourseReview === "function") {
    globalThis.BetterHackerRefreshCourseReview();
  }
});

});

