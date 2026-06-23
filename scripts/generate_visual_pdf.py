from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "output" / "pdf"
OUT_DIR.mkdir(parents=True, exist_ok=True)
OUT = OUT_DIR / "AssetIQ_Operations_Brain_Submission.pdf"

W, H = A4
M = 0.55 * inch

INK = colors.HexColor("#172026")
MUTED = colors.HexColor("#63717a")
LINE = colors.HexColor("#d9e1e5")
PAPER = colors.HexColor("#f4f7f6")
TEAL = colors.HexColor("#147f91")
GREEN = colors.HexColor("#16885a")
AMBER = colors.HexColor("#b86e00")
RED = colors.HexColor("#b43d36")
BLUE = colors.HexColor("#3267b8")
DARK = colors.HexColor("#16242a")


def header(c, page):
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 8.5)
    c.drawString(M, H - 0.38 * inch, "AssetIQ Operations Brain | ET AI Hackathon 2.0")
    c.setStrokeColor(LINE)
    c.setLineWidth(1)
    c.line(M, H - 0.52 * inch, W - M, H - 0.52 * inch)
    c.setFillColor(MUTED)
    c.drawRightString(W - M, 0.36 * inch, f"Page {page}")


def title(c, text, y, size=22, color=INK):
    c.setFillColor(color)
    c.setFont("Helvetica-Bold", size)
    c.drawString(M, y, text)


def small_caps(c, text, x, y, color=TEAL):
    c.setFillColor(color)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(x, y, text.upper())


def paragraph(c, text, x, y, width, size=10.2, leading=14.2, color=INK):
    words = text.split()
    lines = []
    current = ""
    c.setFont("Helvetica", size)
    for word in words:
        test = f"{current} {word}".strip()
        if c.stringWidth(test, "Helvetica", size) <= width:
            current = test
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    c.setFillColor(color)
    for line in lines:
        c.drawString(x, y, line)
        y -= leading
    return y


def pill(c, x, y, text, fill, text_color=colors.white):
    c.setFillColor(fill)
    c.roundRect(x, y - 12, c.stringWidth(text, "Helvetica-Bold", 8) + 16, 20, 8, fill=1, stroke=0)
    c.setFillColor(text_color)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(x + 8, y - 6, text)


def card(c, x, y, w, h, heading, body, accent=TEAL):
    c.setFillColor(colors.white)
    c.setStrokeColor(LINE)
    c.roundRect(x, y - h, w, h, 8, fill=1, stroke=1)
    c.setFillColor(accent)
    c.rect(x, y - h, 5, h, fill=1, stroke=0)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 11)
    c.drawString(x + 14, y - 20, heading)
    paragraph(c, body, x + 14, y - 39, w - 28, size=8.8, leading=11.8, color=MUTED)


def arrow(c, x1, y1, x2, y2, color=TEAL):
    c.setStrokeColor(color)
    c.setFillColor(color)
    c.setLineWidth(1.4)
    c.line(x1, y1, x2, y2)
    if x2 >= x1:
        c.line(x2, y2, x2 - 7, y2 + 4)
        c.line(x2, y2, x2 - 7, y2 - 4)
    else:
        c.line(x2, y2, x2 + 7, y2 + 4)
        c.line(x2, y2, x2 + 7, y2 - 4)


def arrow_line(c, x1, y1, x2, y2, color=TEAL):
    c.setStrokeColor(color)
    c.setFillColor(color)
    c.setLineWidth(1.4)
    c.line(x1, y1, x2, y2)
    import math

    angle = math.atan2(y2 - y1, x2 - x1)
    for delta in (0.45, -0.45):
        ax = x2 - 8 * math.cos(angle + delta)
        ay = y2 - 8 * math.sin(angle + delta)
        c.line(x2, y2, ax, ay)


def flow_box(c, x, y, w, h, label, color):
    c.setFillColor(colors.white)
    c.setStrokeColor(color)
    c.setLineWidth(1.2)
    c.roundRect(x, y - h, w, h, 8, fill=1, stroke=1)
    c.setFillColor(color)
    c.setFont("Helvetica-Bold", 9.2)
    lines = label.split("|")
    offset = 18 if len(lines) == 1 else 13
    for line in lines:
        c.drawCentredString(x + w / 2, y - offset, line)
        offset += 12


def metric(c, x, y, value, label, color, w=112):
    c.setFillColor(colors.white)
    c.setStrokeColor(LINE)
    c.roundRect(x, y - 78, w, 78, 8, fill=1, stroke=1)
    c.setFillColor(color)
    c.setFont("Helvetica-Bold", 23)
    c.drawCentredString(x + w / 2, y - 31, value)
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 8.5)
    words = label.split()
    lines = []
    current = ""
    for word in words:
        test = f"{current} {word}".strip()
        if c.stringWidth(test, "Helvetica", 8.5) <= w - 12:
            current = test
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    start_y = y - 52 if len(lines) == 1 else y - 48
    for line in lines[:2]:
        c.drawCentredString(x + w / 2, start_y, line)
        start_y -= 10


def node(c, x, y, label, color, r=24):
    c.setFillColor(color)
    c.circle(x, y, r, fill=1, stroke=0)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 7.8)
    c.drawCentredString(x, y - 3, label)


def make_pdf():
    c = canvas.Canvas(str(OUT), pagesize=A4)

    # Page 1 - cover
    c.setFillColor(PAPER)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(DARK)
    c.rect(0, H - 2.1 * inch, W, 2.1 * inch, fill=1, stroke=0)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 30)
    c.drawString(M, H - 1.0 * inch, "AssetIQ Operations Brain")
    c.setFont("Helvetica", 13)
    c.drawString(M, H - 1.32 * inch, "AI for Industrial Knowledge Intelligence")
    pill(c, M, H - 1.66 * inch, "ET AI Hackathon 2.0", TEAL)
    pill(c, M + 1.65 * inch, H - 1.66 * inch, "Problem Statement 8", GREEN)

    title(c, "Unified Asset & Operations Brain", H - 2.8 * inch, 20)
    paragraph(
        c,
        "A visual prototype that turns disconnected plant records into cited answers, knowledge graph links, maintenance RCA, and audit-ready evidence packages.",
        M,
        H - 3.15 * inch,
        W - 2 * M,
        size=11,
        leading=15.5,
        color=MUTED,
    )
    metric(c, M, H - 4.05 * inch, "8", "document types", TEAL)
    metric(c, M + 1.45 * inch, H - 4.05 * inch, "35+", "entities linked", GREEN)
    metric(c, M + 2.9 * inch, H - 4.05 * inch, "4", "agent views", BLUE)
    metric(c, M + 4.35 * inch, H - 4.05 * inch, "94%", "demo confidence", AMBER)
    card(c, M, H - 5.2 * inch, W - 2 * M, 78, "GitHub Repository", "github.com/preethivardhan19/assetiq-operations-brain", BLUE)
    header(c, 1)
    c.showPage()

    # Page 2 - problem and solution
    header(c, 2)
    title(c, "Problem to Solution View", H - 0.95 * inch, 21)
    paragraph(c, "Industrial teams lose time and context because asset history, SOPs, inspection reports, quality records, MOCs, and audit evidence live in different systems.", M, H - 1.28 * inch, W - 2 * M, color=MUTED)
    left_x, right_x = M, W / 2 + 0.2 * inch
    y = H - 2.0 * inch
    for heading, body, color in [
        ("Information fragmentation", "Engineers search across many disconnected repositories before making decisions.", RED),
        ("Hidden failure patterns", "Recurring signals stay buried across work orders, OEM manuals, inspections, and near-miss reports.", AMBER),
        ("Audit evidence gaps", "Compliance teams struggle to prove closure because evidence is not linked to assets and controls.", RED),
    ]:
        card(c, left_x, y, 230, 78, heading, body, color)
        y -= 92
    y = H - 2.0 * inch
    for heading, body, color in [
        ("Cited operational answers", "RAG-style copilot answers questions with source evidence and confidence scoring.", TEAL),
        ("Knowledge graph", "Assets, risks, procedures, and regulations are connected for multi-hop reasoning.", GREEN),
        ("Agentic workflows", "Maintenance RCA and compliance agents generate work queues and audit packs.", BLUE),
    ]:
        card(c, right_x, y, 230, 78, heading, body, color)
        y -= 92
    arrow(c, W / 2 - 0.08 * inch, H - 3.05 * inch, W / 2 + 0.12 * inch, H - 3.05 * inch)
    arrow(c, W / 2 - 0.08 * inch, H - 4.33 * inch, W / 2 + 0.12 * inch, H - 4.33 * inch)
    arrow(c, W / 2 - 0.08 * inch, H - 5.61 * inch, W / 2 + 0.12 * inch, H - 5.61 * inch)
    c.showPage()

    # Page 3 - architecture diagram
    header(c, 3)
    title(c, "System Architecture", H - 0.95 * inch, 21)
    paragraph(c, "The prototype demonstrates the intelligence layer that would sit above plant systems and documents.", M, H - 1.25 * inch, W - 2 * M, color=MUTED)
    y = H - 2.0 * inch
    boxes = [
        (M, y, 95, 48, "Plant docs|SOP, WO, MOC", TEAL),
        (M + 1.45 * inch, y, 95, 48, "OCR +|parsers", GREEN),
        (M + 2.9 * inch, y, 95, 48, "Entity|extraction", BLUE),
        (M + 4.35 * inch, y, 95, 48, "Knowledge|graph", AMBER),
    ]
    for b in boxes:
        flow_box(c, *b)
    for i in range(len(boxes) - 1):
        arrow_line(c, boxes[i][0] + boxes[i][2] + 5, y - 24, boxes[i + 1][0] - 7, y - 24)
    flow_box(c, M + 1.0 * inch, H - 3.35 * inch, 110, 52, "Vector +|keyword index", BLUE)
    flow_box(c, M + 3.0 * inch, H - 3.35 * inch, 110, 52, "Graph RAG|reasoning", TEAL)
    arrow_line(c, M + 4.35 * inch + 48, y - 50, M + 3.0 * inch + 55, H - 3.35 * inch + 3)
    arrow_line(c, M + 2.9 * inch + 48, y - 50, M + 1.0 * inch + 55, H - 3.35 * inch + 3)
    agent_y = H - 4.75 * inch
    for x, label, col in [
        (M, "Expert|Copilot", TEAL),
        (M + 1.75 * inch, "Maintenance|RCA Agent", GREEN),
        (M + 3.5 * inch, "Compliance|Agent", BLUE),
        (M + 5.25 * inch, "Audit|Pack", AMBER),
    ]:
        flow_box(c, x, agent_y, 105, 50, label, col)
    arrow_line(c, M + 1.0 * inch + 55, H - 3.35 * inch - 55, M + 52, agent_y + 5)
    arrow_line(c, M + 3.0 * inch + 55, H - 3.35 * inch - 55, M + 1.75 * inch + 52, agent_y + 5)
    arrow_line(c, M + 3.0 * inch + 55, H - 3.35 * inch - 55, M + 3.5 * inch + 52, agent_y + 5)
    arrow_line(c, M + 3.5 * inch + 105, agent_y - 25, M + 5.25 * inch - 8, agent_y - 25)
    card(c, M, H - 6.3 * inch, W - 2 * M, 70, "Prototype Implementation", "The demo runs entirely in the browser with synthetic industrial records. Production deployment would connect to CMMS, QMS, DMS, historian, ERP, and email archives.", TEAL)
    c.showPage()

    # Page 4 - graph and agents
    header(c, 4)
    title(c, "Knowledge Graph + Agent Reasoning", H - 0.95 * inch, 21)
    paragraph(c, "AssetIQ links operational evidence so a user can trace why a recommendation was made.", M, H - 1.25 * inch, W - 2 * M, color=MUTED)
    cx, cy = W / 2, H - 3.2 * inch
    positions = {
        "P-204": (cx - 130, cy + 60, TEAL),
        "Dry-run": (cx, cy + 80, AMBER),
        "Seal": (cx + 130, cy + 35, RED),
        "SOP": (cx - 120, cy - 70, GREEN),
        "MOC": (cx + 10, cy - 70, BLUE),
        "Audit": (cx + 135, cy - 85, DARK),
    }
    for a, b in [("P-204", "Dry-run"), ("Dry-run", "Seal"), ("P-204", "SOP"), ("SOP", "MOC"), ("MOC", "Audit"), ("Seal", "Audit")]:
        x1, y1, _ = positions[a]
        x2, y2, _ = positions[b]
        arrow_line(c, x1, y1, x2, y2, MUTED)
    for label, (x, y, col) in positions.items():
        node(c, x, y, label, col)
    card(c, M, H - 5.35 * inch, 160, 90, "1. Retrieve", "Find relevant work orders, SOPs, manuals, MOCs, and audit checklists.", TEAL)
    card(c, M + 2.05 * inch, H - 5.35 * inch, 160, 90, "2. Connect", "Map evidence to assets, failure modes, procedures, and regulations.", GREEN)
    card(c, M + 4.1 * inch, H - 5.35 * inch, 160, 90, "3. Act", "Generate RCA, work queue, and audit-ready evidence package.", BLUE)
    c.showPage()

    # Page 5 - impact and evaluation
    header(c, 5)
    title(c, "Impact and Evaluation", H - 0.95 * inch, 21)
    paragraph(c, "The evaluation focuses on measurable improvements in discovery, reasoning, and audit readiness.", M, H - 1.25 * inch, W - 2 * M, color=MUTED)
    metric(c, M, H - 2.15 * inch, "35%", "time lost searching", RED, w=116)
    metric(c, M + 1.75 * inch, H - 2.15 * inch, "18-22%", "downtime fragmentation", AMBER, w=116)
    metric(c, M + 3.5 * inch, H - 2.15 * inch, "4", "agentic workflows", TEAL, w=116)
    metric(c, M + 5.25 * inch, H - 2.15 * inch, "1", "intelligence layer", GREEN, w=116)
    y = H - 3.5 * inch
    for heading, body, color in [
        ("Entity extraction accuracy", "Measure how correctly assets, documents, risks, dates, and regulatory references are extracted.", TEAL),
        ("Answer quality", "Benchmark cited answers against expert questions and compare confidence with source coverage.", GREEN),
        ("Time-to-answer", "Compare technician or engineer task completion against traditional manual document search.", BLUE),
        ("Compliance precision", "Measure true positive and false positive rates for audit evidence gap detection.", AMBER),
    ]:
        card(c, M, y, W - 2 * M, 62, heading, body, color)
        y -= 74
    c.showPage()

    # Page 6 - demo roadmap
    header(c, 6)
    title(c, "3-4 Minute Demo Roadmap", H - 0.95 * inch, 21)
    paragraph(c, "Use this exact flow for the submission video.", M, H - 1.25 * inch, W - 2 * M, color=MUTED)
    steps = [
        ("00:00", "Introduce Problem 8 and the knowledge fragmentation challenge."),
        ("00:30", "Open Command view and ask the P-204 seal failure question."),
        ("01:10", "Highlight cited evidence from work order, OEM manual, and SOP."),
        ("01:45", "Open Knowledge Graph and show asset-risk-regulation links."),
        ("02:20", "Open Maintenance and show RCA plus predicted work queue."),
        ("03:00", "Open Compliance and generate the audit evidence package."),
        ("03:30", "Close with business impact and GitHub repository link."),
    ]
    y = H - 1.8 * inch
    for time, body in steps:
        c.setFillColor(TEAL)
        c.roundRect(M, y - 26, 58, 28, 8, fill=1, stroke=0)
        c.setFillColor(colors.white)
        c.setFont("Helvetica-Bold", 9)
        c.drawCentredString(M + 29, y - 15, time)
        paragraph(c, body, M + 0.9 * inch, y - 9, W - 2 * M - 0.95 * inch, size=10.2, leading=13.5)
        y -= 48
    card(c, M, H - 6.1 * inch, W - 2 * M, 76, "Submission Checklist", "Detailed PDF, 3-4 minute demo video, GitHub URL, and optional screenshots/additional files. Deadline: Wednesday, July 22, 2026, 11:59 PM.", GREEN)
    c.save()


if __name__ == "__main__":
    make_pdf()
    print(OUT)
