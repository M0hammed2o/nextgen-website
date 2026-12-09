import type { IllustrationId } from "./types";

/**
 * Data for the interactive "how it works" illustrations.
 * These are CONCEPTUAL demonstrations with sample data — the component always labels them
 * "Illustrative · sample data". They never show real customers or claim a deployed system.
 */
export interface IllustrationEvent {
  /** Who or what produced the event */
  actor: string;
  text: string;
  /** in = from a person outside, out = system reply, system = internal step, alert = needs attention, done = resolved */
  kind: "in" | "out" | "system" | "alert" | "done";
  /** Index into `stages` this event belongs to */
  stage: number;
}

export interface Illustration {
  id: IllustrationId;
  title: string;
  /** Plain description for screen readers and the caption */
  caption: string;
  variant: "chat" | "timeline";
  stages: string[];
  events: IllustrationEvent[];
  /** Water-meter balance (kilolitres, sample) */
  meters?: { main: number; units: { label: string; kl: number }[] };
  /** Tank construction stages visual */
  tank?: boolean;
}

export const illustrations: Record<IllustrationId, Illustration> = {
  "whatsapp-order": {
    id: "whatsapp-order",
    title: "A WhatsApp message becomes a kitchen order",
    caption:
      "A customer orders in their own words on WhatsApp. The order is built from the restaurant's menu, priced from menu data, paid by link and sent to the POS and kitchen.",
    variant: "chat",
    stages: ["Message", "Understand", "Menu & price", "Payment", "Kitchen"],
    events: [
      { actor: "Customer", text: "Hi, can I get 2 smash burgers, one with no tomato, and a large chips?", kind: "in", stage: 0 },
      { actor: "Assistant", text: "Sure — 2× Classic Smash Burger (1× no tomato) and 1× Large Chips. Pickup or delivery?", kind: "out", stage: 1 },
      { actor: "Customer", text: "Delivery please", kind: "in", stage: 1 },
      { actor: "Menu data", text: "Prices, options and delivery fee taken from the restaurant's configured menu", kind: "system", stage: 2 },
      { actor: "Assistant", text: "Your total is ready. Pay securely here: pay.example/abc123", kind: "out", stage: 3 },
      { actor: "Payment", text: "Payment confirmed by the provider", kind: "done", stage: 3 },
      { actor: "POS · Kitchen", text: "Order #1042 printed: 2 burgers (1 no tomato), 1 large chips", kind: "done", stage: 4 },
    ],
  },
  "tenant-agent": {
    id: "tenant-agent",
    title: "A tenant reports a leak to the WhatsApp property assistant",
    caption:
      "The tenant reports a problem on WhatsApp. The assistant identifies the request, creates a maintenance ticket in the property system, notifies the administrator and keeps the tenant updated. Everything is recorded.",
    variant: "chat",
    stages: ["Message", "Identify", "Create request", "Notify", "Update & record"],
    events: [
      { actor: "Tenant · Unit 4B", text: "Hi, there's water leaking under the kitchen sink", kind: "in", stage: 0 },
      { actor: "Assistant", text: "Sorry to hear that. Please send a photo of the leak so we can log it.", kind: "out", stage: 1 },
      { actor: "Tenant · Unit 4B", text: "📷 photo attached", kind: "in", stage: 1 },
      { actor: "Property system", text: "Verified tenant · Maintenance request MR-2318 created · Category: plumbing · Priority: high", kind: "system", stage: 2 },
      { actor: "Administrator", text: "Notified with photo and unit details", kind: "alert", stage: 3 },
      { actor: "Assistant", text: "Logged as MR-2318. A plumber is being arranged; we'll update you here.", kind: "out", stage: 4 },
      { actor: "Audit trail", text: "Conversation and request linked to the unit's maintenance history", kind: "done", stage: 4 },
    ],
  },
  "maintenance-flow": {
    id: "maintenance-flow",
    title: "From reported issue to resolved repair",
    caption: "A maintenance request moves from tenant to administrator to contractor and back, with evidence at each step.",
    variant: "timeline",
    stages: ["Reported", "Triaged", "Assigned", "Repaired", "Closed"],
    events: [
      { actor: "Tenant", text: "Reports a broken geyser with photos", kind: "in", stage: 0 },
      { actor: "Administrator", text: "Categorises as plumbing, priority urgent", kind: "system", stage: 1 },
      { actor: "Contractor", text: "Job assigned with access instructions", kind: "alert", stage: 2 },
      { actor: "Contractor", text: "Uploads completion photos and invoice", kind: "system", stage: 3 },
      { actor: "Property system", text: "Tenant confirms; cost recorded against the unit", kind: "done", stage: 4 },
    ],
  },
  "procurement-flow": {
    id: "procurement-flow",
    title: "A site material request becomes a matched, paid purchase",
    caption:
      "Site staff request materials, management approves, a purchase order goes to the supplier, AI extracts invoice and delivery-note details for review, documents are matched and accounts see the update.",
    variant: "timeline",
    stages: ["Request", "Approve", "Order", "Deliver", "Match"],
    events: [
      { actor: "Site supervisor", text: "Requests 40 × 50 kg cement bags for Block C slab", kind: "in", stage: 0 },
      { actor: "Project manager", text: "Approves against the project budget", kind: "system", stage: 1 },
      { actor: "Procurement", text: "Purchase order PO-0457 issued to the selected supplier", kind: "system", stage: 2 },
      { actor: "AI extraction", text: "Invoice read: supplier, quantities, VAT and total — sent for human review", kind: "alert", stage: 3 },
      { actor: "Site", text: "Delivery note captured: 40 bags received", kind: "system", stage: 3 },
      { actor: "Matching", text: "PO, delivery note and invoice agree · Accounts notified", kind: "done", stage: 4 },
    ],
  },
  "camera-alert": {
    id: "camera-alert",
    title: "A camera detects a person in a protected zone",
    caption:
      "A camera feed is analysed at the edge. A person crossing a configured zone after hours raises an event with a snapshot for an operator to review and escalate.",
    variant: "timeline",
    stages: ["Feed", "Detect", "Classify", "Operator", "Escalate"],
    events: [
      { actor: "Camera 07 · Perimeter", text: "Live feed processed on the site's edge device", kind: "system", stage: 0 },
      { actor: "Detection", text: "Person detected crossing the north fence line (configured zone)", kind: "alert", stage: 1 },
      { actor: "Rules", text: "After-hours rule matched · snapshot and 10-second clip attached", kind: "system", stage: 2 },
      { actor: "Control room", text: "Operator reviews the snapshot and confirms the event", kind: "alert", stage: 3 },
      { actor: "Response", text: "Escalated to the response team · event logged", kind: "done", stage: 4 },
    ],
  },
  "tank-progress": {
    id: "tank-progress",
    title: "An industrial tank build tracked through measurable stages",
    caption:
      "Camera captures and project data document each construction stage and compare observed progress with the planned sequence. Inspection sign-off stays with qualified personnel.",
    variant: "timeline",
    tank: true,
    stages: ["Foundation", "Floor & roof", "Jacking", "Shell", "Inspection"],
    events: [
      { actor: "Camera 02", text: "Foundation ring complete — matches planned milestone", kind: "done", stage: 0 },
      { actor: "Camera 01", text: "Roof structure assembled on the floor plates", kind: "system", stage: 1 },
      { actor: "Activity", text: "Hydraulic jacking stage 3 of 8 documented", kind: "system", stage: 2 },
      { actor: "Schedule", text: "Shell course 6 two days behind plan — flagged to the project manager", kind: "alert", stage: 3 },
      { actor: "Inspector", text: "Inspection checkpoint scheduled — sign-off by qualified personnel", kind: "system", stage: 4 },
    ],
  },
  "water-meter": {
    id: "water-meter",
    title: "Smart water meters feed a property dashboard",
    caption:
      "Unit meters and the main property meter report readings. The dashboard compares them to estimate residual communal or unaccounted-for usage — a prompt to investigate, not a confirmed leak.",
    variant: "timeline",
    meters: {
      main: 96,
      units: [
        { label: "Unit 1", kl: 14 },
        { label: "Unit 2", kl: 11 },
        { label: "Unit 3", kl: 18 },
        { label: "Unit 4", kl: 12 },
        { label: "Unit 5", kl: 16 },
      ],
    },
    stages: ["Read", "Transmit", "Compare", "Flag", "Bill"],
    events: [
      { actor: "Unit meters", text: "Monthly readings received over the meter network", kind: "system", stage: 0 },
      { actor: "Gateway", text: "Battery and signal healthy on 5 of 5 meters", kind: "done", stage: 1 },
      { actor: "Dashboard", text: "Main meter 96 kL · units 71 kL · residual 25 kL estimated", kind: "system", stage: 2 },
      { actor: "Alert", text: "Residual higher than usual — investigate communal use or a possible leak", kind: "alert", stage: 3 },
      { actor: "Billing", text: "Unit consumption ready for configured utility charges", kind: "done", stage: 4 },
    ],
  },
  "fleet-gate": {
    id: "fleet-gate",
    title: "A vehicle leaves the yard under governance",
    caption:
      "Driver verification, inspection evidence, load and fuel approvals are recorded as one governed event sequence with an audit trail.",
    variant: "timeline",
    stages: ["Driver", "Inspect", "Load", "Gate-out", "Audit"],
    events: [
      { actor: "Gate", text: "Driver verified against the vehicle assignment", kind: "done", stage: 0 },
      { actor: "Inspection", text: "Pre-trip inspection · 12 photos · minor scratch noted on rear door", kind: "system", stage: 1 },
      { actor: "Load", text: "Cargo checked against the delivery instruction", kind: "system", stage: 2 },
      { actor: "Approval", text: "Operations manager approves gate-out", kind: "alert", stage: 3 },
      { actor: "Audit trail", text: "Sequence sealed and available for the external audit pack", kind: "done", stage: 4 },
    ],
  },
  "agent-workflow": {
    id: "agent-workflow",
    title: "An AI agent handles a request within defined limits",
    caption:
      "The agent understands a request, retrieves only authorised information from connected systems, proposes an action, waits for human approval where required and records everything.",
    variant: "timeline",
    stages: ["Request", "Retrieve", "Propose", "Approve", "Record"],
    events: [
      { actor: "Email", text: "Supplier invoice received for account 2207", kind: "in", stage: 0 },
      { actor: "Agent", text: "Extracts supplier, amount and order number; matches the open purchase order", kind: "system", stage: 1 },
      { actor: "Agent", text: "Proposes posting to the accounting system", kind: "system", stage: 2 },
      { actor: "Finance clerk", text: "Approval required above the configured threshold — approved", kind: "alert", stage: 3 },
      { actor: "Audit trail", text: "Source document, extraction, approval and posting linked", kind: "done", stage: 4 },
    ],
  },
  "drone-mission": {
    id: "drone-mission",
    title: "A simulated inspection mission",
    caption:
      "Research concept: a mission is planned, checked against constraints and flown in simulation, with captured imagery handed to computer-vision analysis. Not a commercial service.",
    variant: "timeline",
    stages: ["Plan", "Check", "Simulate", "Capture", "Analyse"],
    events: [
      { actor: "Mission planner", text: "Route generated around the site perimeter", kind: "system", stage: 0 },
      { actor: "Constraints", text: "No-fly areas, altitude and battery limits checked", kind: "system", stage: 1 },
      { actor: "Simulator", text: "Mission flown in simulation — no real-world flight", kind: "done", stage: 2 },
      { actor: "Payload", text: "Simulated imagery captured at waypoints", kind: "system", stage: 3 },
      { actor: "Vision model", text: "Imagery passed to analysis for review", kind: "done", stage: 4 },
    ],
  },
};
