const documents = [
  {
    id: "WO-1187",
    type: "Work order",
    title: "P-204 seal replacement and vibration follow-up",
    asset: "P-204",
    date: "2026-06-08",
    owner: "Maintenance",
    risk: "High",
    text:
      "Pump P-204 in the solvent recovery unit recorded recurring mechanical seal leakage after replacement. Vibration rose from 4.1 mm/s to 7.8 mm/s within 36 hours. Work order notes mention suction strainer fouling, coupling alignment tolerance near upper limit, and repeated dry-run alarms during night shift start-up.",
    tags: ["P-204", "seal failure", "vibration", "dry-run", "solvent recovery"]
  },
  {
    id: "OEM-P204-09",
    type: "OEM manual",
    title: "Centrifugal pump seal and bearing operating envelope",
    asset: "P-204",
    date: "2024-11-16",
    owner: "Reliability",
    risk: "Medium",
    text:
      "The mechanical seal must not operate below 1.2 bar suction pressure. Repeated operation below minimum suction pressure causes heat build-up, elastomer hardening, and seal face scoring. Recommended response is inspect suction strainer, confirm NPSH margin, verify coupling alignment, and check bearing temperature trend.",
    tags: ["P-204", "NPSH", "suction pressure", "seal", "bearing"]
  },
  {
    id: "SOP-SRU-14",
    type: "SOP",
    title: "Solvent recovery start-up procedure",
    asset: "SRU",
    date: "2026-02-01",
    owner: "Operations",
    risk: "High",
    text:
      "Night shift start-up requires pre-start suction valve confirmation, strainer differential pressure check, seal flush verification, and permit closure confirmation. Any dry-run alarm during start-up requires immediate stop, root cause log, and maintenance notification before restart.",
    tags: ["start-up", "dry-run", "permit", "shift handover", "SRU"]
  },
  {
    id: "INSP-771",
    type: "Inspection report",
    title: "Heat exchanger HX-12 wall thinning inspection",
    asset: "HX-12",
    date: "2026-05-28",
    owner: "Inspection",
    risk: "Medium",
    text:
      "Ultrasonic thickness readings on HX-12 show local wall thinning near shell inlet. Current minimum thickness is above retirement limit, but corrosion rate has increased versus the prior inspection. Recommendation: shorten inspection interval, verify inhibitor dosing, and review upstream chloride excursions.",
    tags: ["HX-12", "wall thinning", "corrosion", "inspection"]
  },
  {
    id: "AUD-FACT-33",
    type: "Compliance",
    title: "Factory Act pressure systems evidence checklist",
    asset: "Plant",
    date: "2026-04-19",
    owner: "EHS",
    risk: "High",
    text:
      "Pressure systems must maintain inspection records, relief valve calibration certificates, operator training evidence, and closure proof for corrective actions. Missing evidence should be escalated before statutory audits and linked to responsible asset owners.",
    tags: ["Factory Act", "pressure systems", "audit", "evidence"]
  },
  {
    id: "MOC-226",
    type: "MOC",
    title: "Temporary bypass line for SRU feed stabilization",
    asset: "SRU",
    date: "2026-06-02",
    owner: "Process Engineering",
    risk: "High",
    text:
      "Temporary bypass line was approved for SRU feed stabilization. MOC conditions require updated P&ID markup, operator briefing, revised start-up checklist, and removal by 2026-07-02. No evidence of revised checklist acknowledgement is attached.",
    tags: ["MOC", "bypass", "P&ID", "operator briefing", "SRU"]
  },
  {
    id: "NCR-504",
    type: "Quality NCR",
    title: "Valve actuator batch non-conformance",
    asset: "V-118",
    date: "2026-05-11",
    owner: "Quality",
    risk: "Medium",
    text:
      "Incoming inspection found actuator response delay above acceptance criteria for three valves in the V-118 batch. Supplier certificate did not include final stroke test evidence. Containment action: hold remaining batch and require supplier 8D response.",
    tags: ["V-118", "quality", "supplier", "8D", "stroke test"]
  },
  {
    id: "NM-092",
    type: "Near miss",
    title: "Confined space entry attempted near active hot work",
    asset: "TK-07",
    date: "2026-03-17",
    owner: "Safety",
    risk: "High",
    text:
      "Near miss recorded when confined space entry permit for TK-07 overlapped with hot work in the same bay. Gas testing was valid, but permit coordination failed during shift handover. Corrective action requires simultaneous operations review for overlapping permits.",
    tags: ["TK-07", "confined space", "hot work", "permit", "SIMOPS"]
  }
];

const graphNodes = [
  { id: "P-204", label: "P-204 Pump", type: "equipment", risk: "High" },
  { id: "SRU", label: "Solvent Recovery", type: "equipment", risk: "High" },
  { id: "HX-12", label: "HX-12", type: "equipment", risk: "Medium" },
  { id: "TK-07", label: "TK-07", type: "equipment", risk: "High" },
  { id: "Dry-run", label: "Dry-run alarm", type: "risk", risk: "High" },
  { id: "Seal", label: "Seal failure", type: "risk", risk: "High" },
  { id: "MOC", label: "MOC-226", type: "risk", risk: "High" },
  { id: "Factory Act", label: "Factory Act", type: "regulation", risk: "High" },
  { id: "SIMOPS", label: "SIMOPS control", type: "regulation", risk: "High" },
  { id: "Quality", label: "Supplier quality", type: "risk", risk: "Medium" }
];

const graphEdges = [
  ["P-204", "Dry-run", "triggered by"],
  ["Dry-run", "Seal", "contributes to"],
  ["P-204", "SRU", "installed in"],
  ["SRU", "MOC", "modified by"],
  ["MOC", "Factory Act", "evidence needed"],
  ["TK-07", "SIMOPS", "requires"],
  ["HX-12", "Factory Act", "inspection record"],
  ["Quality", "Factory Act", "audit evidence"],
  ["Seal", "Factory Act", "corrective action"]
];

const workQueue = [
  {
    asset: "P-204",
    severity: "High",
    action: "Stop restart attempts until suction strainer DP, seal flush, and alignment are verified.",
    due: "Next shift"
  },
  {
    asset: "SRU",
    severity: "High",
    action: "Attach revised start-up checklist acknowledgement to MOC-226.",
    due: "24 hours"
  },
  {
    asset: "HX-12",
    severity: "Medium",
    action: "Move ultrasonic inspection interval from 90 days to 45 days and review chloride excursions.",
    due: "7 days"
  },
  {
    asset: "V-118",
    severity: "Medium",
    action: "Hold remaining valve actuator batch pending supplier 8D and stroke test evidence.",
    due: "48 hours"
  }
];

const complianceGaps = [
  {
    rule: "MOC closure evidence",
    severity: "High",
    gap: "MOC-226 lacks revised start-up checklist acknowledgement.",
    evidence: ["MOC-226", "SOP-SRU-14"]
  },
  {
    rule: "Corrective action closure",
    severity: "High",
    gap: "P-204 repeated dry-run alarms do not show root cause closure before restart.",
    evidence: ["WO-1187", "OEM-P204-09"]
  },
  {
    rule: "Supplier quality evidence",
    severity: "Medium",
    gap: "V-118 actuator batch certificate excludes final stroke test evidence.",
    evidence: ["NCR-504"]
  },
  {
    rule: "Inspection interval control",
    severity: "Medium",
    gap: "HX-12 corrosion rate increased; inspection interval should be shortened.",
    evidence: ["INSP-771"]
  }
];

const suggestionQuestions = [
  "Which assets have unresolved audit evidence?",
  "Show failure patterns linked to P-204.",
  "What changed in the SRU before the seal failures?",
  "Which findings need action before the statutory audit?"
];

const state = {
  activeAsset: "P-204",
  lastConfidence: 86
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function tokenize(text) {
  return text.toLowerCase().match(/[a-z0-9&-]+/g) || [];
}

function scoreDocument(query, doc) {
  const terms = tokenize(query);
  const haystack = tokenize(`${doc.title} ${doc.text} ${doc.tags.join(" ")}`);
  const unique = new Set(haystack);
  let score = 0;
  for (const term of terms) {
    if (unique.has(term)) score += 2;
    if (doc.asset.toLowerCase() === term) score += 3;
    if (doc.tags.some((tag) => tag.toLowerCase().includes(term))) score += 2;
  }
  return score;
}

function answerQuery(query) {
  const ranked = documents
    .map((doc) => ({ doc, score: scoreDocument(query, doc) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const useful = ranked.filter((item) => item.score > 0);
  const citations = useful.length ? useful : ranked;
  const hasP204 = query.toLowerCase().includes("p-204") || citations.some((item) => item.doc.asset === "P-204");
  const hasAudit = query.toLowerCase().includes("audit") || query.toLowerCase().includes("compliance");
  const hasSRU = query.toLowerCase().includes("sru") || citations.some((item) => item.doc.asset === "SRU");

  let summary = "The strongest linked evidence points to unresolved operational knowledge across maintenance history, procedures, and compliance records.";
  let recommendation = "Create a single corrective action, assign an owner, and attach closure evidence back to the asset record.";

  if (hasP204) {
    summary =
      "P-204 failures are most consistent with operation below the pump seal envelope: dry-run alarms, suction strainer fouling, and marginal alignment appear together across the work order, OEM guidance, and SRU start-up procedure.";
    recommendation =
      "For the next shift, stop repeat restarts, inspect suction strainer differential pressure, verify seal flush, confirm NPSH margin, and log RCA closure before releasing the pump.";
  } else if (hasAudit || hasSRU) {
    summary =
      "The main audit exposure is not missing documents; it is missing linkage between MOC-226, the revised SRU start-up checklist, and operator acknowledgement evidence.";
    recommendation =
      "Attach acknowledgement evidence, update the P&ID markup reference, and close the MOC with EHS and Operations sign-off before the statutory audit window.";
  }

  const confidence = Math.min(94, 72 + citations.reduce((sum, item) => sum + Math.min(item.score, 8), 0));
  state.lastConfidence = confidence;
  return { summary, recommendation, citations, confidence };
}

function renderAnswer(query) {
  const result = answerQuery(query);
  $("#answerBox").innerHTML = `
    <h3>Answer</h3>
    <p>${result.summary}</p>
    <h3>Recommended action</h3>
    <p>${result.recommendation}</p>
    <div class="tag-row">
      <span class="tag blue">Confidence ${result.confidence}%</span>
      <span class="tag">Cited sources ${result.citations.length}</span>
      <span class="tag amber">Human approval required</span>
    </div>
    <div class="citation-list">
      ${result.citations
        .map(
          ({ doc, score }) => `
          <article class="citation">
            <strong>${doc.id} - ${doc.title}</strong>
            <span>${doc.type} | ${doc.owner} | ${doc.date} | Match score ${score}</span>
            <p>${doc.text}</p>
          </article>`
        )
        .join("")}
    </div>
  `;
  renderMetrics();
}

function renderMetrics() {
  const entityCount = new Set(documents.flatMap((doc) => doc.tags.concat(doc.asset))).size;
  $("#metricDocs").textContent = documents.length;
  $("#metricEntities").textContent = entityCount;
  $("#metricRisks").textContent = complianceGaps.filter((gap) => gap.severity === "High").length + workQueue.filter((item) => item.severity === "High").length;
  $("#metricConfidence").textContent = `${state.lastConfidence}%`;
}

function renderPriorityActions() {
  $("#priorityActions").innerHTML = workQueue
    .slice(0, 3)
    .map(
      (item) => `
      <article class="action">
        <strong>${item.asset}</strong>
        <span>${item.action}</span>
        <div class="tag-row">
          <span class="tag ${item.severity === "High" ? "red" : "amber"}">${item.severity}</span>
          <span class="tag">Due ${item.due}</span>
        </div>
      </article>`
    )
    .join("");
}

function renderTimeline() {
  $("#evidenceTimeline").innerHTML = documents
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map(
      (doc) => `
      <article class="event">
        <strong>${doc.date}</strong>
        <span>${doc.id} | ${doc.title}</span>
      </article>`
    )
    .join("");
}

function renderDocuments() {
  $("#documentList").innerHTML = documents
    .map(
      (doc) => `
      <article class="doc">
        <strong>${doc.id} - ${doc.title}</strong>
        <span>${doc.type} | ${doc.asset} | ${doc.owner}</span>
        <div class="tag-row">${doc.tags.slice(0, 4).map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      </article>`
    )
    .join("");
}

function renderSuggestions() {
  $("#suggestions").innerHTML = suggestionQuestions
    .map((question) => `<button class="suggestion" type="button">${question}</button>`)
    .join("");
  $$("#suggestions button").forEach((button) => {
    button.addEventListener("click", () => {
      $("#queryInput").value = button.textContent;
      switchView("command");
      renderAnswer(button.textContent);
    });
  });
}

function renderGraph() {
  const filter = $("#graphFilter").value;
  const svg = $("#knowledgeGraph");
  const width = svg.clientWidth || 760;
  const height = 520;
  const centerX = width / 2;
  const centerY = height / 2;
  const nodes = graphNodes.filter((node) => filter === "all" || node.type === filter);
  const nodeIds = new Set(nodes.map((node) => node.id));
  const edges = graphEdges.filter(([from, to]) => nodeIds.has(from) && nodeIds.has(to));
  const radius = Math.min(width, height) * 0.35;
  const positions = new Map();

  nodes.forEach((node, index) => {
    const angle = (Math.PI * 2 * index) / nodes.length - Math.PI / 2;
    positions.set(node.id, {
      x: centerX + Math.cos(angle) * radius,
      y: centerY + Math.sin(angle) * radius
    });
  });

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = `
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#8aa0a4"></path>
      </marker>
    </defs>
    ${edges
      .map(([from, to, label]) => {
        const a = positions.get(from);
        const b = positions.get(to);
        const lx = (a.x + b.x) / 2;
        const ly = (a.y + b.y) / 2;
        return `<g>
          <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#8aa0a4" stroke-width="2" marker-end="url(#arrow)"></line>
          <text x="${lx}" y="${ly}" text-anchor="middle" fill="#63717a" font-size="11">${label}</text>
        </g>`;
      })
      .join("")}
    ${nodes
      .map((node) => {
        const p = positions.get(node.id);
        const color = node.type === "equipment" ? "#147f91" : node.type === "regulation" ? "#3267b8" : "#b86e00";
        return `<g class="graph-node" data-node="${node.id}" tabindex="0">
          <circle cx="${p.x}" cy="${p.y}" r="34" fill="${color}"></circle>
          <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">${node.id}</text>
        </g>`;
      })
      .join("")}
  `;

  svg.querySelectorAll(".graph-node").forEach((nodeEl) => {
    nodeEl.addEventListener("click", () => renderNodeDetails(nodeEl.dataset.node));
  });
  renderNodeDetails(nodes[0]?.id || "P-204");
}

function renderNodeDetails(nodeId) {
  const node = graphNodes.find((item) => item.id === nodeId) || graphNodes[0];
  const linkedDocs = documents.filter((doc) => doc.tags.includes(node.id) || doc.asset === node.id || doc.text.includes(node.id));
  $("#nodeDetails").innerHTML = `
    <p class="eyebrow">${node.type}</p>
    <h2>${node.label}</h2>
    <div class="tag-row">
      <span class="tag ${node.risk === "High" ? "red" : "amber"}">${node.risk} risk</span>
      <span class="tag">${linkedDocs.length} linked docs</span>
    </div>
    <div class="citation-list">
      ${linkedDocs
        .map((doc) => `<article class="citation"><strong>${doc.id}</strong><span>${doc.title}</span></article>`)
        .join("") || "<p>No linked documents in current filter.</p>"}
    </div>
  `;
}

function renderMaintenance() {
  const assets = [...new Set(workQueue.map((item) => item.asset))];
  $("#assetSelector").innerHTML = assets
    .map((asset) => `<button class="${asset === state.activeAsset ? "active" : ""}" type="button">${asset}</button>`)
    .join("");
  $$("#assetSelector button").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeAsset = button.textContent;
      renderMaintenance();
    });
  });

  const relatedDocs = documents.filter((doc) => doc.asset === state.activeAsset || doc.tags.includes(state.activeAsset));
  const queueItem = workQueue.find((item) => item.asset === state.activeAsset) || workQueue[0];
  $("#rcaBox").innerHTML = `
    <h3>${state.activeAsset} root-cause hypothesis</h3>
    <p>${queueItem.action}</p>
    <div class="tag-row">
      <span class="tag ${queueItem.severity === "High" ? "red" : "amber"}">${queueItem.severity}</span>
      <span class="tag">Due ${queueItem.due}</span>
      <span class="tag blue">${relatedDocs.length} evidence links</span>
    </div>
  `;
  $("#workQueue").innerHTML = workQueue
    .map(
      (item) => `
      <article class="work-item">
        <strong>${item.asset}</strong>
        <span>${item.action}</span>
        <div class="tag-row">
          <span class="tag ${item.severity === "High" ? "red" : "amber"}">${item.severity}</span>
          <span class="tag">Due ${item.due}</span>
        </div>
      </article>`
    )
    .join("");
}

function renderCompliance() {
  $("#complianceList").innerHTML = complianceGaps
    .map(
      (gap) => `
      <article class="gap">
        <strong>${gap.rule}</strong>
        <span>${gap.gap}</span>
        <div class="tag-row">
          <span class="tag ${gap.severity === "High" ? "red" : "amber"}">${gap.severity}</span>
          ${gap.evidence.map((id) => `<span class="tag blue">${id}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
  generateAuditPack();
}

function generateAuditPack() {
  const lines = [
    "AssetIQ audit evidence package",
    `Generated: ${new Date().toLocaleString()}`,
    "",
    "Open gaps:",
    ...complianceGaps.map((gap, index) => `${index + 1}. ${gap.rule} [${gap.severity}] - ${gap.gap} Evidence: ${gap.evidence.join(", ")}`),
    "",
    "Recommended approvals:",
    "- EHS: verify statutory evidence completeness.",
    "- Operations: acknowledge revised SRU start-up checklist.",
    "- Maintenance: close P-204 RCA before restart.",
    "- Quality: confirm supplier 8D for V-118 actuator batch."
  ];
  $("#auditPack").textContent = lines.join("\n");
}

function handleIngestion(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || "");
    const words = tokenize(text);
    const detectedTags = graphNodes
      .map((node) => node.id)
      .filter((id) => text.toLowerCase().includes(id.toLowerCase()));
    const topTerms = [...new Set(words.filter((word) => word.length > 4))].slice(0, 8);
    $("#ingestionResult").innerHTML = `
      <strong>${file.name}</strong>
      <p>${words.length} tokens parsed. ${detectedTags.length} known graph entities detected.</p>
      <div class="tag-row">
        ${detectedTags.map((tag) => `<span class="tag blue">${tag}</span>`).join("")}
        ${topTerms.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
    `;
  };
  reader.readAsText(file);
}

function switchView(viewId) {
  $$(".nav-item").forEach((button) => button.classList.toggle("active", button.dataset.view === viewId));
  $$(".view").forEach((view) => view.classList.toggle("active", view.id === viewId));
  if (viewId === "graph") renderGraph();
}

function init() {
  $$(".nav-item").forEach((button) => button.addEventListener("click", () => switchView(button.dataset.view)));
  $("#askBtn").addEventListener("click", () => renderAnswer($("#queryInput").value));
  $("#queryInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") renderAnswer($("#queryInput").value);
  });
  $("#refreshBtn").addEventListener("click", () => {
    renderAnswer($("#queryInput").value);
    renderGraph();
  });
  $("#auditPackBtn").addEventListener("click", () => {
    switchView("compliance");
    generateAuditPack();
  });
  $("#graphFilter").addEventListener("change", renderGraph);
  $("#fileInput").addEventListener("change", (event) => handleIngestion(event.target.files[0]));

  renderMetrics();
  renderAnswer($("#queryInput").value);
  renderPriorityActions();
  renderTimeline();
  renderDocuments();
  renderSuggestions();
  renderGraph();
  renderMaintenance();
  renderCompliance();
}

document.addEventListener("DOMContentLoaded", init);
