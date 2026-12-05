const projectData = {
  sentinel: {
    number: "CASE FILE / 001",
    category: "SOC MONITORING / DETECTION ENGINEERING",
    title: "Microsoft Sentinel SOC Lab",
    subtitle: "From endpoint telemetry to alert investigation.",
    intro: "A practical SOC monitoring environment built to understand how endpoint security events are collected, turned into detections and investigated by an analyst.",
    stats: [{value:"07",label:"custom analytics rules"},{value:"04",label:"documented investigation cases"},{value:"Windows 11",label:"monitored endpoint"}],
    why: "I wanted hands-on experience with Microsoft Sentinel and a clearer understanding of how SOC analysts collect security telemetry, create detections, investigate alerts and distinguish malicious activity from false positives.",
    objective: "Build a practical monitoring environment, collect Windows endpoint security events, create and validate seven custom analytics rules, and investigate the generated alerts.",
    tools: ["Microsoft Sentinel","Azure Log Analytics Workspace","Azure Arc","Azure Monitor Agent (AMA)","Data Collection Rules (DCR)","Kusto Query Language (KQL)","Windows Security Event Logs","MITRE ATT&CK"],
    actions: ["Connected a Windows 11 endpoint to Azure using Azure Arc.","Configured Azure Monitor Agent and Data Collection Rules for telemetry collection.","Connected the Log Analytics Workspace with Microsoft Sentinel.","Collected and analyzed Windows Security Event Logs.","Developed seven custom KQL-based analytics rules and generated controlled activity to validate them.","Investigated alerts involving suspicious PowerShell execution, failed logins and account modifications.","Analyzed process execution, parent-child process relationships and command-line activity.","Mapped detected behaviours to MITRE ATT&CK, identified false positives and documented findings."],
    skills: ["Sentinel workspace and data-collection fundamentals","KQL query development","Analytics rule creation and validation","Windows Event ID analysis","Alert triage and investigation","Process relationship analysis","False-positive assessment","MITRE ATT&CK mapping"],
    outcome: "Built a practical Microsoft Sentinel SOC lab with seven custom detection rules and documented four investigation cases. The work demonstrates the workflow from endpoint telemetry collection to detection, alert investigation, ATT&CK mapping and an analyst verdict.",
    relevance: "The workflow reflects common SOC L1 activities: understanding data sources, validating alerts, examining endpoint evidence, identifying false positives and documenting findings for escalation or response.",
    evidence: ["Sentinel lab architecture","Seven custom detection rule queries","Four investigation reports","Windows Security Event Log analysis","Alert investigation screenshots","Process execution investigation evidence","MITRE ATT&CK mapping","False-positive investigation findings"]
  },
  splunk: {
    number: "CASE FILE / 002",
    category: "SIEM / INCIDENT INVESTIGATION",
    title: "Investigating a Cyberattack with Splunk",
    subtitle: "Correlating evidence across a simulated breach.",
    intro: "A multi-source SIEM investigation focused on identifying attacker activity, connecting events and reconstructing the sequence of a simulated company breach.",
    stats: [{value:"61K+",label:"events analyzed"},{value:"13",label:"log sources"},{value:"Splunk",label:"SIEM platform"}],
    why: "I wanted to understand how a SOC analyst investigates a simulated cyberattack by correlating logs from different sources and reconstructing an attack timeline.",
    objective: "Analyze more than 61,000 events across 13 log sources, identify attacker activities, reconstruct the attack timeline and document the findings using Splunk.",
    tools: ["Splunk Enterprise","Search Processing Language (SPL)","Windows Security Logs","Sysmon Logs","Linux Authentication Logs","Firewall, VPN, DNS, Proxy and Email Logs","MITRE ATT&CK"],
    actions: ["Imported and analyzed logs from multiple sources into Splunk.","Investigated failed login attempts across VPN, SSH and SMB.","Identified successful logins following repeated authentication failures.","Investigated suspicious PowerShell activity and credential theft.","Identified unauthorized account creation and persistence mechanisms.","Analyzed command-and-control beaconing and suspicious outbound traffic.","Correlated events across log sources and reconstructed the attack timeline.","Created a Splunk dashboard to visualize findings.","Mapped identified attacker activities to MITRE ATT&CK and documented recommended response actions."],
    skills: ["SPL search and data analysis","Cross-source log correlation","Authentication investigation","Suspicious process and PowerShell analysis","Timeline reconstruction","Potential data-exfiltration analysis","Evidence-based findings and uncertainty handling","MITRE ATT&CK mapping"],
    outcome: "Reconstructed a simulated company breach using evidence from multiple log sources and created an investigation report and Splunk dashboard documenting the attack, timeline, findings and recommended response actions.",
    relevance: "This project reflects SIEM-based SOC investigation: searching large event volumes, correlating identity, endpoint and network activity, building a timeline and communicating evidence-backed conclusions.",
    evidence: ["Splunk investigation searches","Attack timeline","Splunk dashboard","Failed login investigation screenshots","Account creation and suspicious activity evidence","Beaconing and data-exfiltration visualizations","MITRE ATT&CK mapping","Incident investigation report"]
  },
  phishing: {
    number: "CASE FILE / 003",
    category: "EMAIL SECURITY / IOC ANALYSIS",
    title: "Phishing Email Analysis & IOC Extraction",
    subtitle: "Investigating suspicious messages with evidence.",
    intro: "An email security investigation exercise examining suspicious messages, their sending infrastructure, embedded links and indicators of compromise.",
    stats: [{value:"06",label:"emails investigated"},{value:"IOC",label:"extraction and review"},{value:"Email",label:"security analysis"}],
    why: "I wanted to understand how a SOC analyst investigates a suspicious email reported by an employee and determines whether it is malicious or legitimate.",
    objective: "Investigate six real-world phishing emails, analyze their characteristics, identify malicious indicators and determine whether each email was malicious.",
    tools: ["Email Header Analysis","VirusTotal","CyberChef","URL and Domain Analysis","Threat Intelligence"],
    actions: ["Analyzed suspicious emails and their headers.","Checked sender information and sending infrastructure.","Extracted URLs and other indicators of compromise (IOCs).","Analyzed suspicious links and domains.","Checked extracted indicators against threat intelligence sources.","Documented investigation evidence and reached a final verdict for each email."],
    skills: ["Email header interpretation","Sender and infrastructure review","IOC extraction","URL and domain analysis","Threat intelligence lookups","Investigation documentation","Evidence-based verdicts"],
    outcome: "Created a structured phishing investigation report containing evidence, analysis, extracted IOCs and final verdicts.",
    relevance: "Email investigation is a common security operations task. Analysts need to inspect message details, assess links and domains, use threat intelligence carefully and document whether a message should be escalated or treated as malicious.",
    evidence: ["Individual investigation reports","Screenshots of the analysis","Sample email headers","Extracted IOC lists","Investigation findings and verdicts"]
  },
  network: {
    number: "CASE FILE / 004",
    category: "NETWORK SECURITY / TROUBLESHOOTING",
    title: "Small Company Network Lab Using Cisco Packet Tracer",
    subtitle: "Designing, segmenting and troubleshooting a company network.",
    intro: "A simulated small-company network built to explore how network segmentation, access controls and centralized device logging work together.",
    stats: [{value:"03",label:"department VLANs"},{value:"03",label:"troubleshooting exercises"},{value:"Syslog",label:"centralized logging"}],
    why: "I wanted to understand how a company's internal network operates, how network segmentation and access controls work, and how network-related security events can be investigated by a SOC analyst.",
    objective: "Design and simulate a small company network, implement segmentation and security controls, configure centralized logging and perform troubleshooting exercises.",
    tools: ["Cisco Packet Tracer","Cisco 2960 Switch","Cisco 2911 Router","VLANs","Inter-VLAN Routing","DHCP","NAT/PAT","Access Control Lists (ACLs)","Port Security","Syslog"],
    actions: ["Designed a small-company network topology.","Created separate VLANs for Sales, HR and Servers.","Configured 802.1Q trunking and router-on-a-stick inter-VLAN routing.","Configured DHCP pools for different VLANs and NAT/PAT for internet connectivity.","Implemented extended ACLs to restrict communication between Sales and HR.","Configured switch port security using sticky MAC addresses.","Configured centralized Syslog logging for network devices.","Verified connectivity and security configurations.","Introduced network faults and completed three troubleshooting exercises.","Investigated port-security violations using switch outputs and Syslog messages."],
    skills: ["VLAN segmentation","Inter-VLAN routing","DHCP and NAT/PAT configuration","ACL-based traffic restrictions","Switch port security","Network device log analysis","Structured troubleshooting","Network security event investigation"],
    outcome: "Built a simulated small-company network with VLAN segmentation, routing, access controls, port security and centralized logging. Completed three troubleshooting exercises by identifying faults through network evidence and implementing appropriate fixes.",
    relevance: "Understanding network structure and device logs helps security analysts interpret traffic paths, segmentation boundaries, access-control behaviour and network security events.",
    evidence: ["Network topology diagram","Cisco Packet Tracer project file","Router and switch configurations","VLAN and trunk verification screenshots","Routing, NAT and ACL verification","Port-security violation logs","Syslog evidence","Three troubleshooting reports"]
  }
};

const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalClose = document.getElementById("modalClose");
let lastFocusedElement = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  }[char]));
}

function list(items) {
  return `<ul>${items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
}

function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  lastFocusedElement = document.activeElement;
  modalEyebrow.textContent = project.number;
  modalContent.innerHTML = `
    <div class="modal-subtitle">${escapeHTML(project.category)}</div>
    <h2 id="modalTitle">${escapeHTML(project.title)}</h2>
    <p class="modal-intro">${escapeHTML(project.intro)}</p>
    <div class="modal-stats">${project.stats.map(stat => `<div class="modal-stat"><strong>${escapeHTML(stat.value)}</strong>${escapeHTML(stat.label)}</div>`).join("")}</div>
    <div class="detail-grid">
      <section class="detail-block"><h3>01 / WHY I BUILT IT</h3><p>${escapeHTML(project.why)}</p></section>
      <section class="detail-block"><h3>02 / OBJECTIVE</h3><p>${escapeHTML(project.objective)}</p></section>
      <section class="detail-block full"><h3>03 / TOOLS & TECHNOLOGIES</h3><div class="card-tags">${project.tools.map(tool => `<span>${escapeHTML(tool)}</span>`).join("")}</div></section>
      <section class="detail-block full"><h3>04 / WHAT I DID</h3>${list(project.actions)}</section>
      <section class="detail-block full"><h3>05 / SKILLS DEVELOPED</h3>${list(project.skills)}</section>
      <section class="detail-block"><h3>06 / OUTCOME</h3><p>${escapeHTML(project.outcome)}</p></section>
      <section class="detail-block"><h3>07 / REAL-WORLD RELEVANCE</h3><p>${escapeHTML(project.relevance)}</p></section>
      <section class="detail-block full"><h3>08 / EVIDENCE & PROJECT MATERIALS</h3><div class="evidence-grid">${project.evidence.map(item => `<span class="evidence-item">${escapeHTML(item)}</span>`).join("")}</div><p class="modal-footnote">Evidence items are clearly marked as placeholders until the corresponding repository, screenshot, report or documentation link is added. No evidence URL has been invented.</p></section>
    </div>`;
  modal.classList.add("is-open");
  modal.querySelector(".modal-panel").scrollTop = 0;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeProject() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("[data-project]").forEach(card => {
  card.addEventListener("click", () => openProject(card.dataset.project));
});
modalClose.addEventListener("click", closeProject);
modal.querySelector("[data-close-modal]").addEventListener("click", closeProject);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeProject();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
