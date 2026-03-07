import { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; background: #F0F4F8; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes pop { 0%{transform:scale(.92);opacity:0} 70%{transform:scale(1.03)} 100%{transform:scale(1);opacity:1} }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
    @keyframes slideDown { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }
    .fade-up { animation: fadeUp .5s ease both; }
    .fade-in { animation: fadeIn .4s ease both; }
    .pop { animation: pop .3s cubic-bezier(.22,1,.36,1) both; }
    .slide-down { animation: slideDown .25s ease both; }
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: #0D1B2A; }
    ::-webkit-scrollbar-thumb { background: #E8520A; border-radius: 10px; }
    .card { background:#fff; border-radius:14px; box-shadow:0 1px 3px rgba(0,0,0,.06),0 4px 16px rgba(0,0,0,.04); transition:box-shadow .2s; }
    .card:hover { box-shadow:0 4px 20px rgba(0,0,0,.1); }
    .btn-primary { background:#E8520A; color:#fff; border:none; border-radius:8px; padding:9px 18px; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:600; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; gap:6px; }
    .btn-primary:hover { background:#C94308; box-shadow:0 4px 14px rgba(232,82,10,.35); transform:translateY(-1px); }
    .btn-primary:active { transform:translateY(0); }
    .btn-primary:disabled { background:#E2E8F0; color:#94A3B8; box-shadow:none; transform:none; cursor:not-allowed; }
    .btn-secondary { background:#fff; color:#0D1B2A; border:1.5px solid #E2E8F0; border-radius:8px; padding:8px 16px; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; gap:6px; }
    .btn-secondary:hover { border-color:#E8520A; color:#E8520A; background:#FFF5F0; }
    .btn-ghost { background:transparent; color:#64748B; border:none; border-radius:8px; padding:7px 12px; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; gap:5px; }
    .btn-ghost:hover { background:#F1F5F9; color:#0D1B2A; }
    .btn-danger { background:transparent; color:#EF4444; border:1.5px solid #FECACA; border-radius:7px; padding:5px 10px; font-family:'DM Sans',sans-serif; font-size:12px; font-weight:600; cursor:pointer; transition:all .18s; }
    .btn-danger:hover { background:#FEF2F2; border-color:#EF4444; }
    .btn-success { background:#10B981; color:#fff; border:none; border-radius:8px; padding:7px 14px; font-family:'DM Sans',sans-serif; font-size:12px; font-weight:600; cursor:pointer; transition:all .2s; display:inline-flex; align-items:center; gap:5px; }
    .btn-success:hover { background:#059669; }
    .inp { width:100%; padding:9px 13px; border:1.5px solid #E2E8F0; border-radius:9px; font-size:13px; color:#0D1B2A; outline:none; background:#fff; font-family:'DM Sans',sans-serif; transition:border-color .18s,box-shadow .18s; }
    .inp:focus { border-color:#E8520A; box-shadow:0 0 0 3px rgba(232,82,10,.11); }
    .inp:disabled { background:#F8FAFC; color:#94A3B8; cursor:not-allowed; }
    input, select, textarea { font-family:'DM Sans',sans-serif; border:1.5px solid #E2E8F0; border-radius:8px; padding:9px 13px; font-size:13px; color:#0D1B2A; outline:none; transition:border-color .2s,box-shadow .2s; background:#fff; width:100%; }
    input:focus, select:focus, textarea:focus { border-color:#E8520A; box-shadow:0 0 0 3px rgba(232,82,10,.12); }
    table { width:100%; border-collapse:collapse; }
    thead th { background:#F8FAFC; color:#64748B; font-size:11px; font-weight:600; letter-spacing:.6px; text-transform:uppercase; padding:10px 14px; text-align:left; border-bottom:1px solid #E2E8F0; }
    tbody td { padding:12px 14px; font-size:13px; color:#1E293B; border-bottom:1px solid #F1F5F9; vertical-align:middle; }
    tbody tr:hover td { background:#FAFBFF; }
    tbody tr:last-child td { border-bottom:none; }
    .sidebar-item { display:flex; align-items:center; gap:11px; padding:10px 14px; border-radius:10px; cursor:pointer; transition:all .2s; color:#8CA4BE; font-size:13.5px; font-weight:500; position:relative; }
    .sidebar-item:hover { background:rgba(255,255,255,.07); color:#fff; }
    .sidebar-item.active { background:rgba(232,82,10,.18); color:#fff; font-weight:600; }
    .sidebar-item.active::before { content:''; position:absolute; left:0; top:50%; transform:translateY(-50%); width:3px; height:60%; background:#E8520A; border-radius:0 3px 3px 0; }
    .kpi-card { padding:22px 24px; border-radius:14px; background:#fff; box-shadow:0 1px 3px rgba(0,0,0,.06),0 4px 16px rgba(0,0,0,.04); animation:fadeUp .5s ease both; }
    .progress-bar { height:6px; background:#F1F5F9; border-radius:100px; overflow:hidden; }
    .progress-fill { height:100%; border-radius:100px; background:linear-gradient(90deg,#E8520A,#FF8C5A); transition:width 1s ease; }
    .badge { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:100px; font-size:11px; font-weight:600; letter-spacing:.3px; }
    .tab { padding:8px 16px; border-radius:8px; cursor:pointer; font-size:13px; font-weight:500; color:#64748B; transition:all .2s; border:none; background:transparent; }
    .tab.active { background:#E8520A; color:#fff; font-weight:600; }
    .tab:not(.active):hover { background:#F1F5F9; color:#0D1B2A; }
    .notification-dot { width:7px; height:7px; background:#E8520A; border-radius:50%; position:absolute; top:2px; right:2px; animation:pulse 2s infinite; }
    .modal-overlay { position:fixed; inset:0; background:rgba(13,27,42,.6); backdrop-filter:blur(4px); z-index:200; display:flex; align-items:center; justify-content:center; animation:fadeIn .2s ease; }
    .modal { background:#fff; border-radius:18px; width:560px; max-width:96vw; max-height:92vh; overflow-y:auto; box-shadow:0 24px 80px rgba(0,0,0,.28); animation:fadeUp .3s ease; }
  `}</style>
);

// ─── Shared Data ─────────────────────────────────────────────────────────────

const CLIENT_COLORS = { CL001:"#E8520A", CL002:"#3B82F6", CL003:"#10B981", CL004:"#8B5CF6" };

const CLIENTS_INIT = [
  { id:"CL001", code:"CL001", name:"HCL Healthcare", industry:"Healthcare", domain:"hcl.com",
    domains:["hcl.com","hcl.in"], status:"active",
    primaryContact:{ name:"Dr. Arjun Nair", email:"arjun.nair@hcl.com", phone:"+91 98400 12345" },
    departments:[{ id:"D1", name:"Medical Coding" },{ id:"D2", name:"Medical Billing" }],
    stakeholders:[
      { id:"S1", name:"Dr. Arjun Nair",   email:"arjun.nair@hcl.com",   designation:"Senior Director", level:"client", deptId:null, active:true  },
      { id:"S2", name:"Dr. Priya Sharma", email:"priya.sharma@hcl.com",  designation:"VP Operations",   level:"client", deptId:null, active:true  },
      { id:"S3", name:"Meena Iyer",       email:"meena.iyer@hcl.com",    designation:"Dept Manager",    level:"dept",   deptId:"D1", active:true  },
      { id:"S4", name:"Sundar Raj",       email:"sundar.raj@hcl.com",    designation:"Team Lead",       level:"dept",   deptId:"D2", active:false },
    ]
  },
  { id:"CL002", code:"CL002", name:"Verizon Consumer Group", industry:"Telecom", domain:"verizon.com",
    domains:["verizon.com"], status:"active",
    primaryContact:{ name:"Mark Stevens", email:"mark.stevens@verizon.com", phone:"+1 212 555 0191" },
    departments:[{ id:"D3", name:"Network Ops" },{ id:"D4", name:"Software Dev" }],
    stakeholders:[
      { id:"S5", name:"Mark Stevens", email:"mark.stevens@verizon.com", designation:"Director Engineering", level:"client", deptId:null, active:true },
      { id:"S6", name:"Lisa Romano",  email:"lisa.romano@verizon.com",  designation:"Sr. Manager",          level:"dept",   deptId:"D4", active:true },
    ]
  },
  { id:"CL003", code:"CL003", name:"City Union Bank", industry:"Banking", domain:"cityunionbank.com",
    domains:["cityunionbank.com","cub.co.in"], status:"active",
    primaryContact:{ name:"Kavya Krishnan", email:"kavya.k@cityunionbank.com", phone:"+91 98765 43210" },
    departments:[{ id:"D5", name:"IT & Systems" },{ id:"D6", name:"Digital Banking" }],
    stakeholders:[
      { id:"S7", name:"Kavya Krishnan", email:"kavya.k@cityunionbank.com", designation:"Senior Manager IT", level:"client", deptId:null, active:true },
    ]
  },
  { id:"CL004", code:"CL004", name:"Tata Motors", industry:"Automobile", domain:"tatamotors.com",
    domains:["tatamotors.com"], status:"onboarding",
    primaryContact:{ name:"Rohit Sharma", email:"rohit.sharma@tatamotors.com", phone:"+91 99001 88234" },
    departments:[{ id:"D7", name:"Supply Chain Tech" }],
    stakeholders:[]
  },
];

const EMPLOYEES_INIT = [
  { id:"E1",  code:"DZIND106", name:"Prasanth M",  role:"Medical Coder",        ctc:1977, allocations:[{ clientId:"CL001", deptId:"D1", clientName:"HCL Healthcare",         pct:100, color:"#E8520A" }] },
  { id:"E2",  code:"DZIND132", name:"Janani R",    role:"Medical Biller",       ctc:880,  allocations:[{ clientId:"CL001", deptId:"D2", clientName:"HCL Healthcare",         pct:100, color:"#E8520A" }] },
  { id:"E3",  code:"DZIND116", name:"Prashant G",  role:"Full Stack Dev",       ctc:1812, allocations:[{ clientId:"CL002", deptId:"D4", clientName:"Verizon Consumer Group", pct:100, color:"#3B82F6" }] },
  { id:"E4",  code:"DZIND119", name:"Ratna G",     role:"QA Engineer",          ctc:1820, allocations:[{ clientId:"CL002", deptId:"D3", clientName:"Verizon Consumer Group", pct:100, color:"#3B82F6" }] },
  { id:"E5",  code:"DZIND136", name:"Rajasekar S", role:"Backend Dev",          ctc:1172, allocations:[{ clientId:"CL003", deptId:"D5", clientName:"City Union Bank",        pct:100, color:"#10B981" }] },
  { id:"E6",  code:"DZIND137", name:"Aniket T",    role:"Frontend Dev",         ctc:1172, allocations:[{ clientId:"CL003", deptId:"D6", clientName:"City Union Bank", pct:75, color:"#10B981" },{ clientId:"CL001", deptId:"D1", clientName:"HCL Healthcare", pct:25, color:"#E8520A" }] },
  { id:"E7",  code:"DZIND138", name:"Sameer K",    role:"Data Analyst",         ctc:1172, allocations:[{ clientId:"CL001", deptId:"D1", clientName:"HCL Healthcare", pct:50, color:"#E8520A" },{ clientId:"CL002", deptId:"D4", clientName:"Verizon Consumer Group", pct:25, color:"#3B82F6" },{ clientId:"CL003", deptId:"D5", clientName:"City Union Bank", pct:25, color:"#10B981" }] },
  { id:"E8",  code:"DZIND109", name:"Rajesh T",    role:"Reimbursement Coord.", ctc:1200, allocations:[{ clientId:"CL001", deptId:"D2", clientName:"HCL Healthcare",         pct:100, color:"#E8520A" }] },
  { id:"E9",  code:"DZIND141", name:"Divya N",     role:"Medical Coder",        ctc:950,  allocations:[{ clientId:"CL001", deptId:"D1", clientName:"HCL Healthcare",         pct:60,  color:"#E8520A" }] },
  { id:"E10", code:"DZIND142", name:"Karan M",     role:"Backend Dev",          ctc:1100, allocations:[] },
  { id:"E11", code:"DZIND143", name:"Sneha P",     role:"QA Engineer",          ctc:1050, allocations:[{ clientId:"CL002", deptId:"D3", clientName:"Verizon Consumer Group", pct:40,  color:"#3B82F6" }] },
];

const ALL_REVIEWS = [
  // ── Q1 2025 — Closed / All Approved ──────────────────────────────────────
  { id:"R1_01", employee:"Prasanth M",  empId:"DZIND106", client:"HCL Healthcare",         quarter:"Q1 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Feb 14, 2025", hikeGiven:"14.40" },
  { id:"R1_02", employee:"Janani R",    empId:"DZIND132", client:"HCL Healthcare",         quarter:"Q1 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Feb 10, 2025", hikeGiven:"16.56" },
  { id:"R1_03", employee:"Prashant G",  empId:"DZIND116", client:"Verizon Consumer Group", quarter:"Q1 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Feb 18, 2025", hikeGiven:"18.84" },
  { id:"R1_04", employee:"Ratna G",     empId:"DZIND119", client:"Verizon Consumer Group", quarter:"Q1 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Feb 16, 2025", hikeGiven:"17.28" },
  { id:"R1_05", employee:"Rajasekar S", empId:"DZIND136", client:"City Union Bank",        quarter:"Q1 2025", status:"Approved", stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:"Feb 20, 2025", hikeGiven:"16.20" },
  { id:"R1_06", employee:"Aniket T",    empId:"DZIND137", client:"City Union Bank",        quarter:"Q1 2025", status:"Approved", stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:"Feb 17, 2025", hikeGiven:"16.80" },
  { id:"R1_07", employee:"Sameer K",    empId:"DZIND138", client:"HCL Healthcare",         quarter:"Q1 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Feb 12, 2025", hikeGiven:"20.16" },
  { id:"R1_08", employee:"Rajesh T",    empId:"DZIND109", client:"HCL Healthcare",         quarter:"Q1 2025", status:"Approved", stakeholder:"Dr. Priya Sharma", stakeholderEmail:"priya.sharma@hcl.com",      submittedAt:"Feb 22, 2025", hikeGiven:"15.72" },
  // ── Q2 2025 — Closed / All Approved ──────────────────────────────────────
  { id:"R2_01", employee:"Prasanth M",  empId:"DZIND106", client:"HCL Healthcare",         quarter:"Q2 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"May 12, 2025", hikeGiven:"14.94" },
  { id:"R2_02", employee:"Janani R",    empId:"DZIND132", client:"HCL Healthcare",         quarter:"Q2 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"May 08, 2025", hikeGiven:"17.16" },
  { id:"R2_03", employee:"Prashant G",  empId:"DZIND116", client:"Verizon Consumer Group", quarter:"Q2 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"May 15, 2025", hikeGiven:"19.44" },
  { id:"R2_04", employee:"Ratna G",     empId:"DZIND119", client:"Verizon Consumer Group", quarter:"Q2 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"May 14, 2025", hikeGiven:"18.00" },
  { id:"R2_05", employee:"Rajasekar S", empId:"DZIND136", client:"City Union Bank",        quarter:"Q2 2025", status:"Approved", stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:"May 18, 2025", hikeGiven:"16.80" },
  { id:"R2_06", employee:"Aniket T",    empId:"DZIND137", client:"City Union Bank",        quarter:"Q2 2025", status:"Approved", stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:"May 16, 2025", hikeGiven:"17.40" },
  { id:"R2_07", employee:"Sameer K",    empId:"DZIND138", client:"HCL Healthcare",         quarter:"Q2 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"May 10, 2025", hikeGiven:"20.70" },
  { id:"R2_08", employee:"Rajesh T",    empId:"DZIND109", client:"HCL Healthcare",         quarter:"Q2 2025", status:"Approved", stakeholder:"Dr. Priya Sharma", stakeholderEmail:"priya.sharma@hcl.com",      submittedAt:"May 20, 2025", hikeGiven:"16.32" },
  // ── Q3 2025 — Closed / All Approved  (Aniket T now split across 2 clients) ─
  { id:"R3_01", employee:"Prasanth M",  empId:"DZIND106", client:"HCL Healthcare",         quarter:"Q3 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Aug 14, 2025", hikeGiven:"15.60" },
  { id:"R3_02", employee:"Janani R",    empId:"DZIND132", client:"HCL Healthcare",         quarter:"Q3 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Aug 10, 2025", hikeGiven:"17.88" },
  { id:"R3_03", employee:"Prashant G",  empId:"DZIND116", client:"Verizon Consumer Group", quarter:"Q3 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Aug 18, 2025", hikeGiven:"20.10" },
  { id:"R3_04", employee:"Ratna G",     empId:"DZIND119", client:"Verizon Consumer Group", quarter:"Q3 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Aug 16, 2025", hikeGiven:"18.53" },
  { id:"R3_05", employee:"Rajasekar S", empId:"DZIND136", client:"City Union Bank",        quarter:"Q3 2025", status:"Approved", stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:"Aug 20, 2025", hikeGiven:"17.55" },
  { id:"R3_06", employee:"Aniket T",    empId:"DZIND137", client:"City Union Bank",        quarter:"Q3 2025", status:"Approved", stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:"Aug 17, 2025", hikeGiven:"18.15" },
  { id:"R3_07", employee:"Aniket T",    empId:"DZIND137", client:"HCL Healthcare",         quarter:"Q3 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Aug 15, 2025", hikeGiven:"18.15" },
  { id:"R3_08", employee:"Sameer K",    empId:"DZIND138", client:"HCL Healthcare",         quarter:"Q3 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Aug 12, 2025", hikeGiven:"21.30" },
  { id:"R3_09", employee:"Sameer K",    empId:"DZIND138", client:"Verizon Consumer Group", quarter:"Q3 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Aug 13, 2025", hikeGiven:"21.30" },
  { id:"R3_10", employee:"Rajesh T",    empId:"DZIND109", client:"HCL Healthcare",         quarter:"Q3 2025", status:"Approved", stakeholder:"Dr. Priya Sharma", stakeholderEmail:"priya.sharma@hcl.com",      submittedAt:"Aug 22, 2025", hikeGiven:"16.80" },
  // ── Q4 2025 — Closed / All Approved ──────────────────────────────────────
  { id:"R4_01", employee:"Prasanth M",  empId:"DZIND106", client:"HCL Healthcare",         quarter:"Q4 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Nov 14, 2025", hikeGiven:"16.44" },
  { id:"R4_02", employee:"Janani R",    empId:"DZIND132", client:"HCL Healthcare",         quarter:"Q4 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Nov 11, 2025", hikeGiven:"18.54" },
  { id:"R4_03", employee:"Prashant G",  empId:"DZIND116", client:"Verizon Consumer Group", quarter:"Q4 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Nov 19, 2025", hikeGiven:"20.40" },
  { id:"R4_04", employee:"Ratna G",     empId:"DZIND119", client:"Verizon Consumer Group", quarter:"Q4 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Nov 17, 2025", hikeGiven:"19.05" },
  { id:"R4_05", employee:"Rajasekar S", empId:"DZIND136", client:"City Union Bank",        quarter:"Q4 2025", status:"Approved", stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:"Nov 21, 2025", hikeGiven:"18.45" },
  { id:"R4_06", employee:"Aniket T",    empId:"DZIND137", client:"City Union Bank",        quarter:"Q4 2025", status:"Approved", stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:"Nov 18, 2025", hikeGiven:"18.75" },
  { id:"R4_07", employee:"Aniket T",    empId:"DZIND137", client:"HCL Healthcare",         quarter:"Q4 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Nov 15, 2025", hikeGiven:"18.75" },
  { id:"R4_08", employee:"Sameer K",    empId:"DZIND138", client:"HCL Healthcare",         quarter:"Q4 2025", status:"Approved", stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Nov 13, 2025", hikeGiven:"21.60" },
  { id:"R4_09", employee:"Sameer K",    empId:"DZIND138", client:"Verizon Consumer Group", quarter:"Q4 2025", status:"Approved", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Nov 16, 2025", hikeGiven:"21.60" },
  { id:"R4_10", employee:"Rajesh T",    empId:"DZIND109", client:"HCL Healthcare",         quarter:"Q4 2025", status:"Approved", stakeholder:"Dr. Priya Sharma", stakeholderEmail:"priya.sharma@hcl.com",      submittedAt:"Nov 20, 2025", hikeGiven:"17.40" },
  // ── Q1 2026 — Active / Mixed statuses ─────────────────────────────────────
  { id:"RV001", employee:"Prasanth M",  empId:"DZIND106", client:"HCL Healthcare",         quarter:"Q1 2026", status:"Submitted",   stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Feb 28, 2026", hikeGiven:null },
  { id:"RV002", employee:"Janani R",    empId:"DZIND132", client:"HCL Healthcare",         quarter:"Q1 2026", status:"Approved",    stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:"Feb 25, 2026", hikeGiven:"19.31" },
  { id:"RV003", employee:"Prashant G",  empId:"DZIND116", client:"Verizon Consumer Group", quarter:"Q1 2026", status:"Approved",    stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:"Mar 01, 2026", hikeGiven:"21.30" },
  { id:"RV004", employee:"Ratna G",     empId:"DZIND119", client:"Verizon Consumer Group", quarter:"Q1 2026", status:"In Progress", stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:null, hikeGiven:null },
  { id:"RV005", employee:"Rajasekar S", empId:"DZIND136", client:"City Union Bank",        quarter:"Q1 2026", status:"Pending",     stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:null, hikeGiven:null },
  { id:"RV006", employee:"Aniket T",    empId:"DZIND137", client:"City Union Bank",        quarter:"Q1 2026", status:"Pending",     stakeholder:"Kavya Krishnan",   stakeholderEmail:"kavya.k@cityunionbank.com", submittedAt:null, hikeGiven:null },
  { id:"RV007", employee:"Aniket T",    empId:"DZIND137", client:"HCL Healthcare",         quarter:"Q1 2026", status:"Email Sent",  stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:null, hikeGiven:null },
  { id:"RV008", employee:"Sameer K",    empId:"DZIND138", client:"HCL Healthcare",         quarter:"Q1 2026", status:"Overdue",     stakeholder:"Dr. Arjun Nair",   stakeholderEmail:"arjun.nair@hcl.com",        submittedAt:null, hikeGiven:null },
  { id:"RV009", employee:"Sameer K",    empId:"DZIND138", client:"Verizon Consumer Group", quarter:"Q1 2026", status:"Email Sent",  stakeholder:"Mark Stevens",     stakeholderEmail:"mark.stevens@verizon.com",  submittedAt:null, hikeGiven:null },
  { id:"RV010", employee:"Rajesh T",    empId:"DZIND109", client:"HCL Healthcare",         quarter:"Q1 2026", status:"Email Sent",  stakeholder:"Dr. Priya Sharma", stakeholderEmail:"priya.sharma@hcl.com",      submittedAt:null, hikeGiven:null },
];

// Derived: current active quarter only — used by notifications, dashboard, badge counts
const REVIEWS_DATA = ALL_REVIEWS.filter(r => r.quarter === "Q1 2026");

// ─── Helpers ──────────────────────────────────────────────────────────────────

const totalPct = (e) => e.allocations.reduce((s, a) => s + a.pct, 0);
const gapPct   = (e) => 100 - totalPct(e);
const uid      = () => Math.random().toString(36).slice(2, 8);

const Avatar = ({ name, size = 32 }) => {
  const cols = ["#E8520A","#3B82F6","#10B981","#8B5CF6","#F59E0B","#EC4899","#06B6D4"];
  const bg   = cols[name.charCodeAt(0) % cols.length];
  const ini  = name.split(" ").slice(0,2).map(w => w[0]).join("").toUpperCase();
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:bg, color:"#fff",
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:size*0.36, fontWeight:700, flexShrink:0 }}>
      {ini}
    </div>
  );
};

const STATUS_CFG = {
  Approved:     { bg:"#D1FAE5", tc:"#065F46", dot:"#10B981" },
  Submitted:    { bg:"#DBEAFE", tc:"#1E40AF", dot:"#3B82F6" },
  "In Progress":{ bg:"#FEF3C7", tc:"#92400E", dot:"#F59E0B" },
  "Email Sent": { bg:"#E0E7FF", tc:"#3730A3", dot:"#6366F1" },
  Pending:      { bg:"#F1F5F9", tc:"#475569", dot:"#94A3B8" },
  Overdue:      { bg:"#FEE2E2", tc:"#991B1B", dot:"#EF4444" },
  active:       { bg:"#D1FAE5", tc:"#065F46", dot:"#10B981" },
  Active:       { bg:"#D1FAE5", tc:"#065F46", dot:"#10B981" },
  onboarding:   { bg:"#FEF3C7", tc:"#92400E", dot:"#F59E0B" },
  Scheduled:    { bg:"#F1F5F9", tc:"#475569", dot:"#94A3B8" },
  inactive:     { bg:"#F1F5F9", tc:"#475569", dot:"#94A3B8" },
  Closed:       { bg:"#F1F5F9", tc:"#475569", dot:"#94A3B8" },
  Draft:        { bg:"#F1F5F9", tc:"#64748B", dot:"#CBD5E1" },
  Locked:       { bg:"#EDE9FE", tc:"#5B21B6", dot:"#8B5CF6" },
};

const Badge = ({ status }) => {
  const c = STATUS_CFG[status] || STATUS_CFG.inactive;
  return (
    <span className="badge" style={{ background:c.bg, color:c.tc }}>
      <span style={{ width:6, height:6, borderRadius:"50%", background:c.dot, display:"inline-block" }} />
      {status}
    </span>
  );
};

const NOTIF_CFG = {
  overdue:   { bg:"#FEF2F2", border:"#FECACA", dot:"#EF4444", icon:"🔴" },
  leakage:   { bg:"#FFF7ED", border:"#FED7AA", dot:"#F59E0B", icon:"⚠️" },
  deadline:  { bg:"#EFF6FF", border:"#BFDBFE", dot:"#3B82F6", icon:"📅" },
  submitted: { bg:"#F0FDF4", border:"#BBF7D0", dot:"#10B981", icon:"✅" },
  pending:   { bg:"#F8FAFC", border:"#E2E8F0", dot:"#94A3B8", icon:"🕐" },
  info:      { bg:"#F5F3FF", border:"#DDD6FE", dot:"#8B5CF6", icon:"ℹ️" },
};

const TopBar = ({ title, subtitle, onNewCycle, notifications = [], setPage }) => {
  const [bellOpen, setBellOpen] = useState(false);
  const [readIds,  setReadIds]  = useState(new Set());

  const unread    = notifications.filter(n => !readIds.has(n.id)).length;
  const markAll   = () => setReadIds(new Set(notifications.map(n => n.id)));
  const handleNotif = (n) => {
    setReadIds(p => new Set([...p, n.id]));
    setBellOpen(false);
    if (setPage && n.page) setPage(n.page);
  };

  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:28 }}>
      <div>
        <h1 style={{ fontFamily:"'Sora',sans-serif", fontSize:22, fontWeight:700, color:"#0D1B2A", letterSpacing:-0.5 }}>{title}</h1>
        {subtitle && <p style={{ fontSize:13, color:"#64748B", marginTop:3 }}>{subtitle}</p>}
      </div>

      <div style={{ display:"flex", alignItems:"center", gap:10, position:"relative" }}>

        {/* ── Bell ── */}
        <div style={{ position:"relative" }}>
          <button onClick={() => setBellOpen(o => !o)}
            style={{ padding:"9px 13px", background:"#fff", border:`1.5px solid ${bellOpen?"#E8520A":"#E2E8F0"}`, borderRadius:10, cursor:"pointer", fontSize:16, lineHeight:1, display:"flex", alignItems:"center" }}>
            🔔
          </button>
          {unread > 0 && (
            <div style={{ position:"absolute", top:-6, right:-6, background:"#EF4444", color:"#fff",
              borderRadius:"50%", minWidth:18, height:18, display:"flex", alignItems:"center",
              justifyContent:"center", fontSize:10, fontWeight:800, border:"2px solid #F0F4F8", padding:"0 3px" }}>
              {unread > 9 ? "9+" : unread}
            </div>
          )}

          {bellOpen && (
            <div style={{ position:"absolute", top:"calc(100% + 10px)", right:0, width:370, background:"#fff",
              borderRadius:14, boxShadow:"0 12px 48px rgba(0,0,0,.18)", border:"1.5px solid #E2E8F0",
              zIndex:300, overflow:"hidden", animation:"fadeUp .2s ease" }}>

              {/* Panel header */}
              <div style={{ padding:"14px 18px", borderBottom:"1px solid #F1F5F9", background:"#FAFBFF",
                display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A" }}>Notifications</div>
                  <div style={{ fontSize:11, color: unread>0 ? "#E8520A" : "#94A3B8", fontWeight:600, marginTop:2 }}>
                    {unread > 0 ? `${unread} unread · action required` : "All caught up"}
                  </div>
                </div>
                {unread > 0 && (
                  <button onClick={markAll} style={{ fontSize:11, color:"#64748B", background:"none", border:"none",
                    cursor:"pointer", fontFamily:"'DM Sans',sans-serif", textDecoration:"underline" }}>
                    Mark all read
                  </button>
                )}
              </div>

              {/* Notification list */}
              <div style={{ maxHeight:380, overflowY:"auto" }}>
                {notifications.length === 0 ? (
                  <div style={{ padding:"36px 18px", textAlign:"center" }}>
                    <div style={{ fontSize:32, marginBottom:8 }}>✅</div>
                    <div style={{ fontSize:13, color:"#64748B" }}>No notifications right now</div>
                  </div>
                ) : notifications.map(n => {
                  const isRead = readIds.has(n.id);
                  const cfg = NOTIF_CFG[n.type] || NOTIF_CFG.info;
                  return (
                    <div key={n.id} onClick={() => handleNotif(n)}
                      style={{ padding:"13px 18px", borderBottom:"1px solid #F8FAFC", cursor:"pointer",
                        background: isRead ? "#fff" : "#FAFBFF", display:"flex", gap:12, alignItems:"flex-start",
                        transition:"background .15s" }}
                      onMouseEnter={e => e.currentTarget.style.background="#F1F5F9"}
                      onMouseLeave={e => e.currentTarget.style.background=isRead?"#fff":"#FAFBFF"}>
                      <div style={{ width:38, height:38, borderRadius:10, background:cfg.bg,
                        border:`1.5px solid ${cfg.border}`, display:"flex", alignItems:"center",
                        justifyContent:"center", fontSize:17, flexShrink:0 }}>{cfg.icon}</div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontWeight: isRead ? 500 : 700, fontSize:13, color:"#0D1B2A", marginBottom:2 }}>{n.title}</div>
                        <div style={{ fontSize:12, color:"#64748B", lineHeight:1.45 }}>{n.body}</div>
                        <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:5 }}>
                          <span style={{ fontSize:10, color:"#94A3B8" }}>{n.time}</span>
                          {n.page && <span style={{ fontSize:10, color:cfg.dot, fontWeight:600,
                            background:cfg.bg, border:`1px solid ${cfg.border}`, padding:"1px 7px", borderRadius:100 }}>
                            Go to {n.page === "resources" ? "Allocation" : n.page.charAt(0).toUpperCase()+n.page.slice(1)} →
                          </span>}
                        </div>
                      </div>
                      {!isRead && <div style={{ width:8, height:8, borderRadius:"50%", background:cfg.dot,
                        flexShrink:0, marginTop:5 }} />}
                    </div>
                  );
                })}
              </div>

              {/* Panel footer */}
              <div style={{ padding:"10px 18px", borderTop:"1px solid #F1F5F9", background:"#FAFBFF",
                display:"flex", justifyContent:"center" }}>
                <button onClick={() => { if (setPage) setPage("reviews"); setBellOpen(false); }}
                  style={{ fontSize:12, color:"#E8520A", fontWeight:600, background:"none",
                    border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
                  View all review activity →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── New Review Cycle ── */}
        <button className="btn-primary" onClick={onNewCycle || (() => {})}>
          + New Review Cycle
        </button>
      </div>

      {/* Overlay to close bell panel */}
      {bellOpen && (
        <div onClick={() => setBellOpen(false)}
          style={{ position:"fixed", inset:0, zIndex:299 }} />
      )}
    </div>
  );
};

const KpiCard = ({ label, value, sub, icon, color, delay=0 }) => (
  <div className="kpi-card" style={{ animationDelay:`${delay}ms`, flex:1 }}>
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
      <div>
        <div style={{ fontSize:12, color:"#64748B", fontWeight:600, textTransform:"uppercase", letterSpacing:0.8, marginBottom:8 }}>{label}</div>
        <div style={{ fontFamily:"'Sora',sans-serif", fontSize:32, fontWeight:800, color:"#0D1B2A", lineHeight:1, letterSpacing:-1 }}>{value}</div>
        <div style={{ fontSize:12, color:"#64748B", marginTop:6 }}>{sub}</div>
      </div>
      <div style={{ width:44, height:44, borderRadius:12, background:`${color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{icon}</div>
    </div>
  </div>
);

const FieldRow = ({ label, children }) => (
  <div>
    <label style={{ fontSize:11, color:"#94A3B8", fontWeight:600, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:0.6 }}>{label}</label>
    {children}
  </div>
);

const Toast = ({ msg }) => (
  <div className="pop" style={{ position:"fixed", bottom:24, right:24, background:"#0D1B2A", color:"#fff",
    padding:"12px 20px", borderRadius:10, fontSize:13, fontWeight:600,
    boxShadow:"0 8px 24px rgba(0,0,0,.25)", zIndex:999, display:"flex", alignItems:"center", gap:8 }}>
    <span style={{ color:"#10B981" }}>&#10003;</span> {msg}
  </div>
);

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id:"dashboard",  icon:"&#9635;",  label:"Dashboard" },
  { id:"clients",    icon:"&#127962;",label:"Client Configuration" },
  { id:"resources",  icon:"&#128101;",label:"Allocation & Leakage" },
  { id:"employees",  icon:"&#128100;",label:"Employee Database" },
  { id:"reviews",    icon:"&#128203;",label:"Review Management" },
  { id:"scoring",    icon:"&#128202;",label:"Scoring & Hikes" },
  { id:"scheduler",  icon:"&#128197;",label:"Cycle Scheduler" },
  { id:"reports",    icon:"&#128200;",label:"Reports" },
  { id:"settings",   icon:"&#9881;",  label:"Settings" },
];

const Sidebar = ({ active, setActive, leakageCount, reviewCount }) => (
  <div style={{ width:236, minHeight:"100vh", background:"#0D1B2A", display:"flex", flexDirection:"column",
    position:"fixed", left:0, top:0, bottom:0, zIndex:50, padding:"0 12px",
    boxShadow:"4px 0 24px rgba(0,0,0,.18)" }}>
    <div style={{ padding:"24px 8px 20px", borderBottom:"1px solid rgba(255,255,255,.07)" }}>
      <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:20, color:"#fff", letterSpacing:-0.5 }}>
        Dolluz<span style={{ color:"#E8520A" }}>.</span>
      </div>
      <div style={{ fontSize:10.5, color:"#4A6FA5", fontWeight:600, letterSpacing:1.5, textTransform:"uppercase", marginTop:2 }}>EPR Portal</div>
    </div>
    <nav style={{ flex:1, padding:"16px 0", display:"flex", flexDirection:"column", gap:2 }}>
      <div style={{ fontSize:10, color:"#4A6FA5", fontWeight:600, letterSpacing:1.5, textTransform:"uppercase", padding:"4px 14px 8px" }}>Main Menu</div>
      {NAV_ITEMS.slice(0,7).map(n => (
        <div key={n.id} className={`sidebar-item${active===n.id?" active":""}`} onClick={() => setActive(n.id)}>
          <span style={{ fontSize:15 }} dangerouslySetInnerHTML={{ __html: n.icon }} />
          <span style={{ flex:1 }}>{n.label}</span>
          {n.id==="reviews"   && reviewCount>0   && <span style={{ background:"#E8520A",   color:"#fff", borderRadius:100, fontSize:10, fontWeight:700, padding:"2px 7px" }}>{reviewCount}</span>}
          {n.id==="resources" && leakageCount>0  && <span style={{ background:"#EF4444",   color:"#fff", borderRadius:100, fontSize:10, fontWeight:700, padding:"2px 7px" }}>!{leakageCount}</span>}
        </div>
      ))}
      <div style={{ fontSize:10, color:"#4A6FA5", fontWeight:600, letterSpacing:1.5, textTransform:"uppercase", padding:"12px 14px 8px" }}>Analytics</div>
      {NAV_ITEMS.slice(7).map(n => (
        <div key={n.id} className={`sidebar-item${active===n.id?" active":""}`} onClick={() => setActive(n.id)}>
          <span style={{ fontSize:15 }} dangerouslySetInnerHTML={{ __html: n.icon }} />
          <span>{n.label}</span>
        </div>
      ))}
    </nav>
    <div style={{ padding:"16px 8px", borderTop:"1px solid rgba(255,255,255,.07)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px", borderRadius:10, cursor:"pointer" }}
        onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,.06)"}
        onMouseLeave={e => e.currentTarget.style.background="transparent"}>
        <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,#E8520A,#FF8C5A)",
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color:"#fff", flexShrink:0 }}>S</div>
        <div>
          <div style={{ fontSize:13, fontWeight:600, color:"#fff" }}>Super Admin</div>
          <div style={{ fontSize:11, color:"#4A6FA5" }}>CEO · Dolluz Corp</div>
        </div>
        <div style={{ marginLeft:"auto", fontSize:14, color:"#4A6FA5" }}>&#8942;</div>
      </div>
    </div>
  </div>
);

// ─── Dashboard ────────────────────────────────────────────────────────────────

const TREND_DATA = [
  { quarter:"Q1 '25", submitted:6, total:8  },
  { quarter:"Q2 '25", submitted:7, total:9  },
  { quarter:"Q3 '25", submitted:8, total:10 },
  { quarter:"Q4 '25", submitted:9, total:10 },
  { quarter:"Q1 '26", submitted:3, total:10 },
];
const SCORE_DIST = [
  { name:"Excellent (>85)", value:2, color:"#10B981" },
  { name:"Good (75-85)",    value:4, color:"#3B82F6" },
  { name:"Fair (65-75)",    value:1, color:"#F59E0B" },
  { name:"Pending",         value:3, color:"#E2E8F0" },
];

const Dashboard = ({ employees, setPage, topBarProps }) => {
  const pending  = REVIEWS_DATA.filter(r => ["Pending","Email Sent","In Progress"].includes(r.status)).length;
  const leaking  = employees.filter(e => gapPct(e) > 0).length;
  const [localRv, setLocalRv] = useState(REVIEWS_DATA);
  const [toast,   setToast]   = useState("");
  const showToast = (msg, color) => { setToast({ msg, color:color||"#0D1B2A" }); setTimeout(() => setToast(""), 2800); };
  const doApprove    = (r) => { setLocalRv(p => p.map(x => x.id===r.id ? { ...x, status:"Approved" } : x)); showToast(r.employee + " review approved", "#10B981"); };
  const doReactivate = (r) => { setLocalRv(p => p.map(x => x.id===r.id ? { ...x, status:"Email Sent" } : x)); showToast("Reactivated — re-sent to " + r.stakeholder, "#EF4444"); };
  const doRemind     = (r) => { showToast("Reminder sent to " + r.stakeholder, "#6366F1"); };
  return (
    <div className="fade-in">
      <TopBar title="Dashboard" subtitle="Q1 2026 · Review cycle in progress" {...topBarProps} />
      <div style={{ display:"flex", gap:16, marginBottom:24 }}>
        <KpiCard label="Active Clients"  value={4}       sub="1 onboarding"     icon="🏢" color="#3B82F6" delay={0}   />
        <KpiCard label="Total Resources" value={11}      sub="8 active · 3 new" icon="👥" color="#10B981" delay={60}  />
        <KpiCard label="Reviews Pending" value={pending} sub="1 overdue"        icon="⏳" color="#F59E0B" delay={120} />
        <KpiCard label="Billing Leakage" value={leaking} sub="under-allocated"  icon="⚠️" color="#EF4444" delay={180} />
      </div>

      {leaking > 0 && (
        <div style={{ background:"#FEF2F2", border:"2px solid #FECACA", borderRadius:12, padding:"13px 18px",
          marginBottom:20, display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:20 }}>&#9888;</span>
          <span style={{ fontSize:13, color:"#991B1B", fontWeight:500 }}>
            <strong>{leaking} employees</strong> have unallocated capacity — potential billing leakage.
          </span>
          <button className="btn-primary" style={{ background:"#EF4444", fontSize:12, marginLeft:"auto" }}
            onClick={() => setPage("resources")}>Fix Now</button>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:16, marginBottom:24 }}>
        <div className="card" style={{ padding:"22px 24px" }}>
          <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#0D1B2A", marginBottom:20 }}>Review Completion Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={TREND_DATA} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="quarter" tick={{ fontSize:11, fill:"#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:"#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:"#0D1B2A", border:"none", borderRadius:8, color:"#fff", fontSize:12 }} />
              <Bar dataKey="submitted" name="Submitted" fill="#E8520A" radius={[5,5,0,0]} />
              <Bar dataKey="total"     name="Total"     fill="#E2E8F0" radius={[5,5,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{ padding:"22px 24px" }}>
          <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#0D1B2A", marginBottom:4 }}>Score Distribution</div>
          <div style={{ fontSize:12, color:"#64748B", marginBottom:16 }}>Q1 2026</div>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={SCORE_DIST} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {SCORE_DIST.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background:"#0D1B2A", border:"none", borderRadius:8, color:"#fff", fontSize:12 }} />
            </PieChart>
          </ResponsiveContainer>
          {SCORE_DIST.map((d, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12, marginBottom:4 }}>
              <span style={{ width:10, height:10, borderRadius:3, background:d.color, flexShrink:0 }} />
              <span style={{ color:"#64748B", flex:1 }}>{d.name}</span>
              <span style={{ fontWeight:700, color:"#0D1B2A" }}>{d.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding:"22px 24px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
          <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#0D1B2A" }}>Q1 2026 — Review Status</div>
          <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => setPage("reviews")}>View All →</button>
        </div>
        <table>
          <thead><tr><th>Employee</th><th>Client</th><th>Stakeholder</th><th>Status</th><th>Submitted</th><th>Action</th></tr></thead>
          <tbody>
            {localRv.slice(0,6).map(r => (
              <tr key={r.id}>
                <td>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <Avatar name={r.employee} size={30} />
                    <div>
                      <div style={{ fontWeight:600, fontSize:13 }}>{r.employee}</div>
                      <div style={{ fontSize:11, color:"#94A3B8" }}>{r.empId}</div>
                    </div>
                  </div>
                </td>
                <td><span style={{ fontSize:13, color:"#475569" }}>{r.client.split(" ")[0]}</span></td>
                <td><span style={{ fontSize:13, color:"#475569" }}>{r.stakeholder}</span></td>
                <td><Badge status={r.status} /></td>
                <td style={{ fontSize:12, color:"#94A3B8" }}>{r.submittedAt || "—"}</td>
                <td>
                  {["Pending","Email Sent"].includes(r.status) && <button className="btn-ghost" style={{ fontSize:12, color:"#E8520A" }} onClick={() => doRemind(r)}>Remind</button>}
                  {r.status==="Submitted"  && <button className="btn-ghost" style={{ fontSize:12, color:"#10B981" }} onClick={() => doApprove(r)}>Approve</button>}
                  {r.status==="Overdue"    && <button className="btn-ghost" style={{ fontSize:12, color:"#EF4444" }} onClick={() => doReactivate(r)}>Reactivate</button>}
                  {r.status==="Approved"   && <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => setPage("reviews")}>View →</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {toast && (
        <div className="pop" style={{ position:"fixed", bottom:24, right:24, background:toast.color, color:"#fff",
          padding:"12px 20px", borderRadius:10, fontSize:13, fontWeight:600, boxShadow:"0 8px 24px rgba(0,0,0,.25)", zIndex:999, display:"flex", alignItems:"center", gap:8 }}>
          ✓ {toast.msg}
        </div>
      )}
    </div>
  );
};

// ─── Client Configuration ─────────────────────────────────────────────────────

const SHTable = ({ rows, onUpdate, onDelete, onToggle, activeEmails = [] }) => {
  if (!rows.length) return null;
  return (
    <div style={{ border:"1.5px solid #F1F5F9", borderRadius:10, overflow:"hidden" }}>
      <table>
        <thead>
          <tr>
            {["Full Name","Email","Designation","Active",""].map(h => (
              <th key={h} style={{ padding:"8px 12px", fontSize:10, color:"#94A3B8", fontWeight:700, letterSpacing:0.7, textTransform:"uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((s, i) => (
            <tr key={s.id} style={{ background: i%2===0 ? "#fff" : "#FAFBFF", opacity: s.active ? 1 : 0.55 }}>
              <td style={{ padding:"9px 12px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <input className="inp" value={s.name} onChange={e => onUpdate(s.id,"name",e.target.value)} style={{ fontSize:12, padding:"6px 9px" }} />
                  {activeEmails.includes(s.email) && (
                    <span style={{ background:"#D1FAE5", color:"#065F46", fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:100, whiteSpace:"nowrap", flexShrink:0 }}>Active Review</span>
                  )}
                </div>
              </td>
              <td style={{ padding:"9px 12px" }}><input className="inp" value={s.email} onChange={e => onUpdate(s.id,"email",e.target.value)} style={{ fontSize:12, padding:"6px 9px" }} /></td>
              <td style={{ padding:"9px 12px" }}><input className="inp" value={s.designation} onChange={e => onUpdate(s.id,"designation",e.target.value)} style={{ fontSize:12, padding:"6px 9px" }} /></td>
              <td style={{ padding:"9px 12px" }}>
                <button onClick={() => onToggle(s.id)} style={{ width:40, height:22, borderRadius:100, border:"none", cursor:"pointer", background: s.active ? "#10B981" : "#E2E8F0", position:"relative" }}>
                  <div style={{ width:16, height:16, borderRadius:"50%", background:"#fff", position:"absolute", top:3, left: s.active ? 21 : 3, transition:"left .2s", boxShadow:"0 1px 3px rgba(0,0,0,.2)" }} />
                </button>
              </td>
              <td style={{ padding:"9px 12px" }}><button className="btn-danger" onClick={() => onDelete(s.id)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const AddClientModal = ({ onAdd, onClose }) => {
  const [tab, setTab] = useState(0);
  const TABS = ["Company Info", "Communication", "Contacts", "Setup"];
  const TAB_COLORS = ["#E8520A","#3B82F6","#8B5CF6","#10B981"];

  const [f, setF] = useState({
    // Identity
    code: "CL00" + Math.floor(Math.random()*90+10),
    status:"onboarding", name:"", legalName:"", industry:"Healthcare",
    companyType:"Private Limited", regNumber:"", domain:"", website:"",
    linkedin:"", founded:"", empRange:"", revenueRange:"",
    // Communication
    landline:"", landlineExtn:"", landline2:"", landline2Extn:"",
    fax:"", fax2:"",
    receptionEmail:"", financeEmail:"", hrEmail:"", supportEmail:"",
    // Address - Registered
    addr1:"", addr2:"", city:"", state:"", pin:"", country:"India",
    // Address - Billing
    billingSame:true,
    bAddr1:"", bAddr2:"", bCity:"", bState:"", bPin:"", bCountry:"India",
    // Primary contact
    pcName:"", pcDesig:"", pcDept:"", pcEmail:"", pcPhone:"", pcMobile:"",
    // First dept
    firstDept:""
  });
  const upd = (k, v) => setF(p => ({ ...p, [k]:v }));

  // Additional contacts
  const [extraContacts, setExtraContacts] = useState([]);
  const addContact = () => setExtraContacts(p => [...p, { id:uid(), name:"", designation:"", department:"", email:"", phone:"", mobile:"", type:"Operations" }]);
  const updContact = (id, fld, v) => setExtraContacts(p => p.map(c => c.id===id ? { ...c, [fld]:v } : c));
  const remContact = id => setExtraContacts(p => p.filter(c => c.id!==id));

  const valid = f.name.trim() && f.domain.trim() && f.pcName.trim() && f.pcEmail.trim();

  const submit = () => {
    if (!valid) return;
    const newClient = {
      id: "CL" + uid(),
      code: f.code,
      name: f.name, legalName: f.legalName, industry: f.industry,
      companyType: f.companyType, regNumber: f.regNumber,
      domain: f.domain, domains: [f.domain], status: f.status,
      website: f.website, linkedin: f.linkedin,
      founded: f.founded, empRange: f.empRange, revenueRange: f.revenueRange,
      communication: {
        landline: f.landline, landlineExtn: f.landlineExtn,
        landline2: f.landline2, landline2Extn: f.landline2Extn,
        fax: f.fax, fax2: f.fax2,
        receptionEmail: f.receptionEmail, financeEmail: f.financeEmail,
        hrEmail: f.hrEmail, supportEmail: f.supportEmail,
      },
      address: { line1:f.addr1, line2:f.addr2, city:f.city, state:f.state, pin:f.pin, country:f.country },
      billingAddress: f.billingSame
        ? { line1:f.addr1, line2:f.addr2, city:f.city, state:f.state, pin:f.pin, country:f.country }
        : { line1:f.bAddr1, line2:f.bAddr2, city:f.bCity, state:f.bState, pin:f.bPin, country:f.bCountry },
      primaryContact: { name:f.pcName, designation:f.pcDesig, department:f.pcDept, email:f.pcEmail, phone:f.pcPhone, mobile:f.pcMobile },
      additionalContacts: extraContacts,
      departments: f.firstDept ? [{ id:"D"+uid(), name:f.firstDept }] : [],
      stakeholders: []
    };
    onAdd(newClient);
  };

  const secStyle = (color) => ({ background:"#FAFBFF", border:`1.5px solid ${color}22`, borderRadius:10, padding:"18px 20px", marginBottom:0 });
  const secHead  = (color, label) => (
    <div style={{ fontSize:11, color, fontWeight:700, textTransform:"uppercase", letterSpacing:0.9, marginBottom:14, display:"flex", alignItems:"center", gap:8 }}>
      <div style={{ width:3, height:14, background:color, borderRadius:2 }} />{label}
    </div>
  );
  const G2 = { display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 };
  const G3 = { display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 };

  return (
    <div className="modal-overlay" onClick={e => { if (e.target===e.currentTarget) onClose(); }}>
      <div className="modal" style={{ width:680 }}>

        {/* Header */}
        <div style={{ padding:"22px 28px 0", background:"linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius:"18px 18px 0 0" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:18 }}>
            <div>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:18, color:"#fff" }}>Add New Client</div>
              <div style={{ fontSize:12, color:"#94A3B8", marginTop:3 }}>Complete client profile — all sections optional except name, domain and primary contact</div>
            </div>
            <button onClick={onClose} style={{ background:"rgba(255,255,255,.1)", border:"none", color:"#fff", width:32, height:32, borderRadius:8, cursor:"pointer", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center" }}>&#215;</button>
          </div>
          {/* Tab bar */}
          <div style={{ display:"flex", gap:0 }}>
            {TABS.map((t, i) => (
              <button key={i} onClick={() => setTab(i)} style={{
                flex:1, padding:"10px 0", border:"none", cursor:"pointer", fontSize:12, fontWeight:600,
                background: tab===i ? "#fff" : "transparent",
                color: tab===i ? TAB_COLORS[i] : "#94A3B8",
                borderRadius: tab===i ? "8px 8px 0 0" : 0,
                transition:"all .2s"
              }}>
                <span style={{ marginRight:6 }}>{["🏢","📞","👥","⚙️"][i]}</span>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding:"22px 28px", display:"flex", flexDirection:"column", gap:14, overflowY:"auto", maxHeight:"60vh" }}>

          {/* ── TAB 0: Company Info ── */}
          {tab===0 && (
            <>
              <div style={secStyle("#E8520A")}>
                {secHead("#E8520A","Client Identity")}
                <div style={G2}>
                  <FieldRow label="Client Code"><input className="inp" value={f.code} onChange={e => upd("code",e.target.value)} placeholder="e.g. CL005" /></FieldRow>
                  <FieldRow label="Onboarding Status">
                    <select className="inp" value={f.status} onChange={e => upd("status",e.target.value)}>
                      <option value="onboarding">Onboarding</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </FieldRow>
                </div>
                <div style={{ marginTop:12 }}>
                  <FieldRow label="Trading / Brand Name *"><input className="inp" value={f.name} onChange={e => upd("name",e.target.value)} placeholder="e.g. Infosys BPM" /></FieldRow>
                </div>
                <div style={{ marginTop:12 }}>
                  <FieldRow label="Registered Legal Name"><input className="inp" value={f.legalName} onChange={e => upd("legalName",e.target.value)} placeholder="e.g. Infosys BPM Limited" /></FieldRow>
                </div>
                <div style={{ ...G3, marginTop:12 }}>
                  <FieldRow label="Industry">
                    <select className="inp" value={f.industry} onChange={e => upd("industry",e.target.value)}>
                      {["Healthcare","Telecom","Banking","Automobile","IT Services","Finance","Insurance","Retail","Manufacturing","Pharma","Education","Other"].map(i => <option key={i}>{i}</option>)}
                    </select>
                  </FieldRow>
                  <FieldRow label="Company Type">
                    <select className="inp" value={f.companyType} onChange={e => upd("companyType",e.target.value)}>
                      {["Private Limited","Public Limited","LLP","Partnership","Sole Proprietorship","Government","NGO","Other"].map(i => <option key={i}>{i}</option>)}
                    </select>
                  </FieldRow>
                  <FieldRow label="Registration No."><input className="inp" value={f.regNumber} onChange={e => upd("regNumber",e.target.value)} placeholder="e.g. U72200MH2006" /></FieldRow>
                </div>
                <div style={{ ...G2, marginTop:12 }}>
                  <FieldRow label="Primary Domain *"><input className="inp" value={f.domain} onChange={e => upd("domain",e.target.value)} placeholder="e.g. infosys.com" /></FieldRow>
                  <FieldRow label="Website"><input className="inp" value={f.website} onChange={e => upd("website",e.target.value)} placeholder="https://www.infosys.com" /></FieldRow>
                </div>
                <div style={{ ...G3, marginTop:12 }}>
                  <FieldRow label="LinkedIn URL"><input className="inp" value={f.linkedin} onChange={e => upd("linkedin",e.target.value)} placeholder="linkedin.com/company/..." /></FieldRow>
                  <FieldRow label="Founded Year"><input className="inp" type="number" value={f.founded} onChange={e => upd("founded",e.target.value)} placeholder="e.g. 1998" /></FieldRow>
                  <FieldRow label="Employee Strength">
                    <select className="inp" value={f.empRange} onChange={e => upd("empRange",e.target.value)}>
                      <option value="">Select range</option>
                      {["1-10","11-50","51-200","201-500","501-1000","1000-5000","5000+"].map(r => <option key={r}>{r}</option>)}
                    </select>
                  </FieldRow>
                </div>
                <div style={{ marginTop:12 }}>
                  <FieldRow label="Annual Revenue Range (USD)">
                    <select className="inp" value={f.revenueRange} onChange={e => upd("revenueRange",e.target.value)}>
                      <option value="">Select range</option>
                      {["Under $1M","$1M–$10M","$10M–$50M","$50M–$200M","$200M–$1B","Above $1B"].map(r => <option key={r}>{r}</option>)}
                    </select>
                  </FieldRow>
                </div>
              </div>
            </>
          )}

          {/* ── TAB 1: Communication ── */}
          {tab===1 && (
            <>
              <div style={secStyle("#3B82F6")}>
                {secHead("#3B82F6","Telephone & Fax")}
                <div style={G3}>
                  <FieldRow label="Landline 1"><input className="inp" value={f.landline} onChange={e => upd("landline",e.target.value)} placeholder="+91 44 2222 0000" /></FieldRow>
                  <FieldRow label="Extn. (Landline 1)"><input className="inp" value={f.landlineExtn} onChange={e => upd("landlineExtn",e.target.value)} placeholder="e.g. 101" /></FieldRow>
                  <FieldRow label="Fax 1"><input className="inp" value={f.fax} onChange={e => upd("fax",e.target.value)} placeholder="+91 44 2222 0001" /></FieldRow>
                </div>
                <div style={{ ...G3, marginTop:12 }}>
                  <FieldRow label="Landline 2"><input className="inp" value={f.landline2} onChange={e => upd("landline2",e.target.value)} placeholder="+91 44 3333 0000" /></FieldRow>
                  <FieldRow label="Extn. (Landline 2)"><input className="inp" value={f.landline2Extn} onChange={e => upd("landline2Extn",e.target.value)} placeholder="e.g. 202" /></FieldRow>
                  <FieldRow label="Fax 2"><input className="inp" value={f.fax2} onChange={e => upd("fax2",e.target.value)} placeholder="+91 44 3333 0001" /></FieldRow>
                </div>
              </div>

              <div style={secStyle("#6366F1")}>
                {secHead("#6366F1","Common / Shared Email IDs")}
                <div style={G2}>
                  <FieldRow label="Reception / General"><input className="inp" value={f.receptionEmail} onChange={e => upd("receptionEmail",e.target.value)} placeholder="info@client.com" /></FieldRow>
                  <FieldRow label="Finance / Accounts"><input className="inp" value={f.financeEmail} onChange={e => upd("financeEmail",e.target.value)} placeholder="accounts@client.com" /></FieldRow>
                </div>
                <div style={{ ...G2, marginTop:12 }}>
                  <FieldRow label="HR / People"><input className="inp" value={f.hrEmail} onChange={e => upd("hrEmail",e.target.value)} placeholder="hr@client.com" /></FieldRow>
                  <FieldRow label="Support / Helpdesk"><input className="inp" value={f.supportEmail} onChange={e => upd("supportEmail",e.target.value)} placeholder="support@client.com" /></FieldRow>
                </div>
              </div>

              <div style={secStyle("#F59E0B")}>
                {secHead("#F59E0B","Registered Office Address")}
                <div style={{ marginBottom:12 }}>
                  <FieldRow label="Address Line 1"><input className="inp" value={f.addr1} onChange={e => upd("addr1",e.target.value)} placeholder="Building name, floor, street" /></FieldRow>
                </div>
                <div style={{ marginBottom:12 }}>
                  <FieldRow label="Address Line 2"><input className="inp" value={f.addr2} onChange={e => upd("addr2",e.target.value)} placeholder="Area, landmark" /></FieldRow>
                </div>
                <div style={G3}>
                  <FieldRow label="City"><input className="inp" value={f.city} onChange={e => upd("city",e.target.value)} placeholder="e.g. Chennai" /></FieldRow>
                  <FieldRow label="State"><input className="inp" value={f.state} onChange={e => upd("state",e.target.value)} placeholder="e.g. Tamil Nadu" /></FieldRow>
                  <FieldRow label="PIN / ZIP"><input className="inp" value={f.pin} onChange={e => upd("pin",e.target.value)} placeholder="600001" /></FieldRow>
                </div>
                <div style={{ marginTop:12 }}>
                  <FieldRow label="Country">
                    <select className="inp" value={f.country} onChange={e => upd("country",e.target.value)}>
                      {["India","USA","UK","Australia","Singapore","UAE","Canada","Germany","Other"].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </FieldRow>
                </div>
              </div>

              <div style={secStyle("#10B981")}>
                {secHead("#10B981","Billing Address")}
                <label style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, color:"#475569", fontWeight:500, cursor:"pointer", marginBottom:14 }}>
                  <input type="checkbox" checked={f.billingSame} onChange={e => upd("billingSame",e.target.checked)} style={{ width:"auto", accentColor:"#E8520A" }} />
                  Same as Registered Office Address
                </label>
                {!f.billingSame && (
                  <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                    <FieldRow label="Address Line 1"><input className="inp" value={f.bAddr1} onChange={e => upd("bAddr1",e.target.value)} placeholder="Building name, floor, street" /></FieldRow>
                    <FieldRow label="Address Line 2"><input className="inp" value={f.bAddr2} onChange={e => upd("bAddr2",e.target.value)} placeholder="Area, landmark" /></FieldRow>
                    <div style={G3}>
                      <FieldRow label="City"><input className="inp" value={f.bCity} onChange={e => upd("bCity",e.target.value)} placeholder="City" /></FieldRow>
                      <FieldRow label="State"><input className="inp" value={f.bState} onChange={e => upd("bState",e.target.value)} placeholder="State" /></FieldRow>
                      <FieldRow label="PIN / ZIP"><input className="inp" value={f.bPin} onChange={e => upd("bPin",e.target.value)} placeholder="PIN" /></FieldRow>
                    </div>
                    <FieldRow label="Country">
                      <select className="inp" value={f.bCountry} onChange={e => upd("bCountry",e.target.value)}>
                        {["India","USA","UK","Australia","Singapore","UAE","Canada","Germany","Other"].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </FieldRow>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ── TAB 2: Contacts ── */}
          {tab===2 && (
            <>
              <div style={secStyle("#3B82F6")}>
                {secHead("#3B82F6","Primary Contact *")}
                <div style={G2}>
                  <FieldRow label="Full Name *"><input className="inp" value={f.pcName} onChange={e => upd("pcName",e.target.value)} placeholder="e.g. Sanjay Mehta" /></FieldRow>
                  <FieldRow label="Designation"><input className="inp" value={f.pcDesig} onChange={e => upd("pcDesig",e.target.value)} placeholder="e.g. VP Operations" /></FieldRow>
                </div>
                <div style={{ marginTop:12 }}>
                  <FieldRow label="Department"><input className="inp" value={f.pcDept} onChange={e => upd("pcDept",e.target.value)} placeholder="e.g. Operations" /></FieldRow>
                </div>
                <div style={{ ...G3, marginTop:12 }}>
                  <FieldRow label="Work Email *"><input className="inp" value={f.pcEmail} onChange={e => upd("pcEmail",e.target.value)} placeholder="sanjay@client.com" /></FieldRow>
                  <FieldRow label="Direct Phone"><input className="inp" value={f.pcPhone} onChange={e => upd("pcPhone",e.target.value)} placeholder="+91 44 2222 0101" /></FieldRow>
                  <FieldRow label="Mobile"><input className="inp" value={f.pcMobile} onChange={e => upd("pcMobile",e.target.value)} placeholder="+91 98765 00000" /></FieldRow>
                </div>
              </div>

              <div style={secStyle("#8B5CF6")}>
                {secHead("#8B5CF6","Additional Contacts")}
                {extraContacts.length===0 && (
                  <div style={{ fontSize:12, color:"#94A3B8", fontStyle:"italic", marginBottom:12 }}>No additional contacts yet. Add Finance, Legal, Operations, Technical or other POCs.</div>
                )}
                {extraContacts.map((c, idx) => (
                  <div key={c.id} style={{ background:"#fff", border:"1.5px solid #EDE9FE", borderLeft:"4px solid #8B5CF6", borderRadius:10, padding:"14px 16px", marginBottom:12 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                      <div style={{ fontSize:12, fontWeight:700, color:"#6D28D9" }}>Contact #{idx+1}</div>
                      <button className="btn-danger" onClick={() => remContact(c.id)} style={{ padding:"3px 8px", fontSize:11 }}>Remove</button>
                    </div>
                    <div style={G2}>
                      <FieldRow label="Full Name"><input className="inp" value={c.name} onChange={e => updContact(c.id,"name",e.target.value)} placeholder="Full name" /></FieldRow>
                      <FieldRow label="Type / Function">
                        <select className="inp" value={c.type} onChange={e => updContact(c.id,"type",e.target.value)}>
                          {["Operations","Finance / Accounts","Legal / Compliance","HR / Talent","IT / Technical","Procurement","Executive","Other"].map(t => <option key={t}>{t}</option>)}
                        </select>
                      </FieldRow>
                    </div>
                    <div style={{ ...G2, marginTop:10 }}>
                      <FieldRow label="Designation"><input className="inp" value={c.designation} onChange={e => updContact(c.id,"designation",e.target.value)} placeholder="e.g. Finance Manager" /></FieldRow>
                      <FieldRow label="Department"><input className="inp" value={c.department} onChange={e => updContact(c.id,"department",e.target.value)} placeholder="e.g. Finance" /></FieldRow>
                    </div>
                    <div style={{ ...G3, marginTop:10 }}>
                      <FieldRow label="Email"><input className="inp" value={c.email} onChange={e => updContact(c.id,"email",e.target.value)} placeholder="email@client.com" /></FieldRow>
                      <FieldRow label="Direct Phone"><input className="inp" value={c.phone} onChange={e => updContact(c.id,"phone",e.target.value)} placeholder="+91 44 xxxx xxxx" /></FieldRow>
                      <FieldRow label="Mobile"><input className="inp" value={c.mobile} onChange={e => updContact(c.id,"mobile",e.target.value)} placeholder="+91 9xxxx xxxxx" /></FieldRow>
                    </div>
                  </div>
                ))}
                <button className="btn-secondary" style={{ fontSize:12, width:"100%", justifyContent:"center" }} onClick={addContact}>+ Add Another Contact</button>
              </div>
            </>
          )}

          {/* ── TAB 3: Setup ── */}
          {tab===3 && (
            <>
              <div style={secStyle("#10B981")}>
                {secHead("#10B981","Initial Department")}
                <FieldRow label="First Department Name">
                  <input className="inp" value={f.firstDept} onChange={e => upd("firstDept",e.target.value)} placeholder="e.g. Medical Coding" />
                </FieldRow>
                <div style={{ marginTop:10, fontSize:11, color:"#94A3B8", fontStyle:"italic" }}>More departments, stakeholders, and authorised domains can be added after creation.</div>
              </div>

              <div style={{ background:"#F0FDF4", border:"1px solid #BBF7D0", borderRadius:10, padding:"16px 18px" }}>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:13, color:"#166534", marginBottom:10 }}>Summary Preview</div>
                {[
                  ["Client Name",    f.name || "—"],
                  ["Legal Name",     f.legalName || "—"],
                  ["Industry",       f.industry],
                  ["Company Type",   f.companyType],
                  ["Domain",         f.domain || "—"],
                  ["Website",        f.website || "—"],
                  ["Primary Contact",f.pcName ? `${f.pcName} (${f.pcEmail || "no email"})` : "—"],
                  ["Phone / Mobile", [f.pcPhone, f.pcMobile].filter(Boolean).join(" · ") || "—"],
                  ["Landline",       f.landline ? `${f.landline}${f.landlineExtn ? " extn "+f.landlineExtn : ""}` : "—"],
                  ["City",           f.city || "—"],
                  ["Additional Contacts", extraContacts.length > 0 ? extraContacts.length+" added" : "None"],
                  ["Status",         f.status],
                ].map(([l,v]) => (
                  <div key={l} style={{ display:"flex", gap:10, fontSize:12, marginBottom:5, borderBottom:"1px solid #DCFCE7", paddingBottom:5 }}>
                    <span style={{ color:"#64748B", width:150, flexShrink:0 }}>{l}</span>
                    <span style={{ fontWeight:600, color:"#1E293B" }}>{v}</span>
                  </div>
                ))}
              </div>

              {!valid && (
                <div style={{ background:"#FEF2F2", border:"1px solid #FECACA", borderRadius:10, padding:"12px 16px", fontSize:12, color:"#991B1B" }}>
                  Please complete required fields before creating: <strong>Client Name</strong>, <strong>Primary Domain</strong>, <strong>Primary Contact Name</strong> and <strong>Email</strong> (in Company Info and Contacts tabs).
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding:"16px 28px", borderTop:"1px solid #F1F5F9", display:"flex", gap:10, alignItems:"center", background:"#FAFBFF", borderRadius:"0 0 18px 18px" }}>
          {tab > 0 && <button className="btn-secondary" style={{ fontSize:13 }} onClick={() => setTab(t => t-1)}>&#8592; Back</button>}
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", gap:5 }}>
              {TABS.map((_, i) => (
                <div key={i} style={{ height:4, flex:1, borderRadius:100, background: i<=tab ? TAB_COLORS[tab] : "#E2E8F0", transition:"background .3s" }} />
              ))}
            </div>
            <div style={{ fontSize:11, color:"#94A3B8", marginTop:4 }}>Step {tab+1} of {TABS.length} — {TABS[tab]}</div>
          </div>
          {tab < TABS.length-1
            ? <button className="btn-primary" style={{ fontSize:13 }} onClick={() => setTab(t => t+1)}>Next &#8594;</button>
            : <button className="btn-primary" style={{ fontSize:14, padding:"10px 24px" }} disabled={!valid} onClick={submit}>Create Client</button>
          }
        </div>
      </div>
    </div>
  );
};

const ClientConfig = ({ clients, setClients, employees, topBarProps }) => {
  const [selId, setSelId]             = useState("CL001");
  const [editMode, setEditMode]       = useState(false);
  const [toast, setToast]             = useState("");
  const [newDomain, setNewDomain]     = useState("");
  const [newDept, setNewDept]         = useState("");
  const [showAdd, setShowAdd]         = useState(false);
  const [confirmDel, setConfirmDel]   = useState(false);
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2400); };

  const client    = clients.find(c => c.id===selId) || clients[0];
  const clientSH  = client.stakeholders.filter(s => s.level==="client");
  const deptSH    = did => client.stakeholders.filter(s => s.level==="dept" && s.deptId===did);
  const empCount  = cid => employees.filter(e => e.allocations.some(a => a.clientId===cid)).length;
  const activeEmails = REVIEWS_DATA
    .filter(r => r.client.includes(client.name.split(" ")[0]) && ["Email Sent","In Progress","Submitted"].includes(r.status))
    .map(r => r.stakeholderEmail);

  const addSH      = (level, deptId=null) => setClients(cs => cs.map(c => c.id===selId ? { ...c, stakeholders:[...c.stakeholders, { id:"S"+uid(), name:"", email:"", designation:"", level, deptId, active:true }] } : c));
  const updateSH   = (sid, fld, v) => setClients(cs => cs.map(c => c.id===selId ? { ...c, stakeholders:c.stakeholders.map(s => s.id===sid ? { ...s, [fld]:v } : s) } : c));
  const deleteSH   = sid => setClients(cs => cs.map(c => c.id===selId ? { ...c, stakeholders:c.stakeholders.filter(s => s.id!==sid) } : c));
  const toggleSH   = sid => setClients(cs => cs.map(c => c.id===selId ? { ...c, stakeholders:c.stakeholders.map(s => s.id===sid ? { ...s, active:!s.active } : s) } : c));
  const updateStat = v  => setClients(cs => cs.map(c => c.id===selId ? { ...c, status:v } : c));
  const updatePC   = (fld, v) => setClients(cs => cs.map(c => c.id===selId ? { ...c, primaryContact:{ ...c.primaryContact, [fld]:v } } : c));
  const addDomain  = () => { if (!newDomain.trim()) return; setClients(cs => cs.map(c => c.id===selId ? { ...c, domains:[...c.domains, newDomain.trim()] } : c)); setNewDomain(""); showToast("Domain added"); };
  const remDomain  = d  => setClients(cs => cs.map(c => c.id===selId ? { ...c, domains:c.domains.filter(x => x!==d) } : c));
  const addDept    = () => { if (!newDept.trim()) return; setClients(cs => cs.map(c => c.id===selId ? { ...c, departments:[...c.departments, { id:"D"+uid(), name:newDept.trim() }] } : c)); setNewDept(""); showToast("Department added"); };
  const remDept    = did => setClients(cs => cs.map(c => c.id===selId ? { ...c, departments:c.departments.filter(d => d.id!==did) } : c));
  const deleteClient = () => { const rem = clients.filter(c => c.id!==selId); setClients(rem); setSelId(rem[0] ? rem[0].id : ""); setConfirmDel(false); showToast("Client deleted"); };
  const addClient  = nc => { setClients(p => [...p, nc]); setSelId(nc.id); setShowAdd(false); showToast("Client created"); };

  return (
    <div className="fade-in">
      <TopBar title="Client Configuration" subtitle="Manage clients, departments, authorised domains and stakeholder assignments" {...topBarProps} />
      <div style={{ display:"grid", gridTemplateColumns:"230px 1fr", gap:16, alignItems:"start" }}>

        <div className="card" style={{ padding:"6px 8px" }}>
          <div style={{ padding:"10px 10px 6px", fontSize:11, color:"#94A3B8", fontWeight:700, textTransform:"uppercase", letterSpacing:0.8 }}>Clients</div>
          {clients.map(c => (
            <div key={c.id} onClick={() => setSelId(c.id)}
              style={{ display:"flex", alignItems:"center", gap:8, padding:"9px 10px", borderRadius:9, cursor:"pointer", marginBottom:2,
                background: selId===c.id ? "#FFF5F0" : "transparent",
                borderLeft: selId===c.id ? "3px solid #E8520A" : "3px solid transparent", transition:"all .18s" }}>
              <Avatar name={c.name} size={30} />
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:700, color: selId===c.id ? "#E8520A" : "#1E293B", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{c.name.split(" ")[0]}</div>
                <div style={{ fontSize:10, color:"#94A3B8", marginTop:1, display:"flex", gap:6 }}>
                  <span>{c.stakeholders.filter(s => s.active).length} SH</span>
                  <span>·</span>
                  <span style={{ color: empCount(c.id)>0 ? "#10B981" : "#EF4444", fontWeight:600 }}>{empCount(c.id)} emp</span>
                </div>
              </div>
              <Badge status={c.status} />
            </div>
          ))}
          <button className="btn-primary" style={{ width:"100%", justifyContent:"center", marginTop:8, fontSize:12, padding:"8px 0" }} onClick={() => setShowAdd(true)}>+ Add Client</button>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div className="card" style={{ padding:"22px 26px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
              <Avatar name={client.name} size={48} />
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:18, color:"#0D1B2A", letterSpacing:-0.3 }}>{client.name}</div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:5 }}>
                  <select value={client.status} onChange={e => updateStat(e.target.value)}
                    style={{ width:"auto", padding:"3px 10px", fontSize:11, fontWeight:700, borderRadius:100, border:"1.5px solid #E2E8F0", background:"#F8FAFC", cursor:"pointer" }}>
                    <option value="active">active</option>
                    <option value="onboarding">onboarding</option>
                    <option value="inactive">inactive</option>
                  </select>
                  <span style={{ fontSize:11, color:"#94A3B8" }}>{client.code}</span>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#6366F1", background:"#EEF2FF", padding:"2px 8px", borderRadius:6 }}>@{client.domain}</span>
                  <span style={{ fontSize:11, color:"#10B981", background:"#F0FDF4", padding:"2px 8px", borderRadius:6, fontWeight:600 }}>{empCount(client.id)} employees</span>
                </div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button className="btn-secondary" onClick={() => setEditMode(!editMode)} style={{ fontSize:12 }}>{editMode ? "Cancel" : "Edit"}</button>
                {editMode && <button className="btn-primary" style={{ fontSize:12 }} onClick={() => { setEditMode(false); showToast("Client saved"); }}>Save</button>}
                <button className="btn-danger" onClick={() => setConfirmDel(true)} style={{ padding:"7px 12px" }}>Delete</button>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
              {[["Industry",client.industry],["Primary Domain",client.domain],["Employees",empCount(client.id)+" allocated"]].map(([l,v]) => (
                <div key={l}>
                  <label style={{ fontSize:11, color:"#94A3B8", fontWeight:600, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:0.6 }}>{l}</label>
                  {editMode && l!=="Employees" ? <input className="inp" defaultValue={v} /> : <div style={{ fontSize:13, fontWeight:600, color:"#1E293B" }}>{v}</div>}
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:14 }}>Primary Contact</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
              <FieldRow label="Full Name"><input className="inp" value={client.primaryContact && client.primaryContact.name ? client.primaryContact.name : ""} onChange={e => updatePC("name",e.target.value)} placeholder="Contact name" /></FieldRow>
              <FieldRow label="Email"><input className="inp" value={client.primaryContact && client.primaryContact.email ? client.primaryContact.email : ""} onChange={e => updatePC("email",e.target.value)} placeholder="contact@client.com" /></FieldRow>
              <FieldRow label="Phone"><input className="inp" value={client.primaryContact && client.primaryContact.phone ? client.primaryContact.phone : ""} onChange={e => updatePC("phone",e.target.value)} placeholder="+91 98xxx xxxxx" /></FieldRow>
            </div>
          </div>

          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:4 }}>Authorised Email Domains</div>
            <div style={{ fontSize:11, color:"#94A3B8", marginBottom:14 }}>Stakeholders must use these domains for OTP authentication</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:14 }}>
              {client.domains.map(d => (
                <div key={d} style={{ display:"flex", alignItems:"center", gap:6, background:"#EEF2FF", border:"1.5px solid #C7D2FE", borderRadius:8, padding:"6px 12px" }}>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#4338CA", fontWeight:600 }}>@{d}</span>
                  <button onClick={() => remDomain(d)} style={{ background:"none", border:"none", cursor:"pointer", color:"#A5B4FC", fontSize:16 }}>&#215;</button>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <input className="inp" placeholder="new-domain.com" value={newDomain} onChange={e => setNewDomain(e.target.value)} onKeyDown={e => e.key==="Enter" && addDomain()} style={{ maxWidth:240 }} />
              <button className="btn-secondary" onClick={addDomain} style={{ fontSize:12 }}>+ Add Domain</button>
            </div>
          </div>

          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:4 }}>Departments</div>
            <div style={{ fontSize:11, color:"#94A3B8", marginBottom:14 }}>Resources are allocated at department level</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:14 }}>
              {client.departments.map(d => (
                <div key={d.id} style={{ display:"flex", alignItems:"center", gap:7, background:"#F8FAFC", border:"1.5px solid #E2E8F0", borderRadius:8, padding:"7px 13px" }}>
                  <span style={{ fontSize:12, fontWeight:600, color:"#1E293B" }}>{d.name}</span>
                  <button onClick={() => remDept(d.id)} className="btn-ghost" style={{ padding:"0 0 0 4px", color:"#CBD5E1", fontSize:16 }}>&#215;</button>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <input className="inp" placeholder="New department name" value={newDept} onChange={e => setNewDept(e.target.value)} onKeyDown={e => e.key==="Enter" && addDept()} style={{ maxWidth:260 }} />
              <button className="btn-secondary" onClick={addDept} style={{ fontSize:12 }}>+ Add Dept</button>
            </div>
          </div>

          <div className="card" style={{ padding:"20px 24px" }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#0D1B2A", marginBottom:4 }}>Stakeholders</div>
            <div style={{ fontSize:12, color:"#64748B", marginBottom:16 }}>
              <span style={{ background:"#DBEAFE", color:"#1D4ED8", padding:"2px 8px", borderRadius:100, fontWeight:600, fontSize:11, marginRight:6 }}>Client-level</span>
              applies to all departments unless overridden by a
              <span style={{ background:"#EDE9FE", color:"#6D28D9", padding:"2px 8px", borderRadius:100, fontWeight:600, fontSize:11, margin:"0 6px" }}>Dept-level</span>
              assignment.
              <span style={{ background:"#D1FAE5", color:"#065F46", padding:"2px 6px", borderRadius:100, fontWeight:600, fontSize:10, marginLeft:8 }}>Active Review</span>
              = linked to an open review.
            </div>

            <div style={{ marginBottom:20 }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                <span style={{ background:"#DBEAFE", color:"#1D4ED8", padding:"3px 10px", borderRadius:100, fontWeight:700, fontSize:11 }}>Client-Level Default</span>
                <button className="btn-secondary" style={{ fontSize:11 }} onClick={() => addSH("client")}>+ Add</button>
              </div>
              <SHTable rows={clientSH} onUpdate={updateSH} onDelete={deleteSH} onToggle={toggleSH} activeEmails={activeEmails} />
            </div>

            {client.departments.map(dept => (
              <div key={dept.id} style={{ marginBottom:18 }}>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ background:"#EDE9FE", color:"#6D28D9", padding:"3px 10px", borderRadius:100, fontWeight:700, fontSize:11 }}>Dept Override</span>
                    <span style={{ fontSize:12, fontWeight:700, color:"#1E293B" }}>{dept.name}</span>
                    {deptSH(dept.id).length===0 && <span style={{ fontSize:11, color:"#94A3B8", fontStyle:"italic" }}>using client-level default</span>}
                  </div>
                  <button className="btn-secondary" style={{ fontSize:11 }} onClick={() => addSH("dept",dept.id)}>+ Override</button>
                </div>
                {deptSH(dept.id).length > 0 && <SHTable rows={deptSH(dept.id)} onUpdate={updateSH} onDelete={deleteSH} onToggle={toggleSH} activeEmails={activeEmails} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {confirmDel && (
        <div className="modal-overlay" onClick={() => setConfirmDel(false)}>
          <div className="modal" style={{ width:420 }} onClick={e => e.stopPropagation()}>
            <div style={{ padding:"28px", textAlign:"center" }}>
              <div style={{ fontSize:36, marginBottom:12 }}>&#128465;</div>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:17, color:"#0D1B2A", marginBottom:8 }}>Delete {client.name}?</div>
              <div style={{ fontSize:13, color:"#64748B", marginBottom:24 }}>This will remove the client and all its stakeholders. Employee allocations must be updated separately.</div>
              <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
                <button className="btn-primary" style={{ background:"#EF4444" }} onClick={deleteClient}>Yes, Delete</button>
                <button className="btn-secondary" onClick={() => setConfirmDel(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAdd && <AddClientModal onAdd={addClient} onClose={() => setShowAdd(false)} />}
      {toast && <Toast msg={toast} />}
    </div>
  );
};

// ─── Allocation & Billing Leakage ─────────────────────────────────────────────

const AllocationPage = ({ clients, employees, setEmployees, topBarProps }) => {
  const [filter, setFilter]   = useState("all");
  const [empSel, setEmpSel]   = useState(null);
  const [drafts, setDrafts]   = useState([]);
  const [toast, setToast]     = useState("");
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2400); };

  const counts = {
    all:         employees.length,
    leakage:     employees.filter(e => gapPct(e) > 0).length,
    unallocated: employees.filter(e => totalPct(e) === 0).length,
    under:       employees.filter(e => { const t=totalPct(e); return t>0 && t<100; }).length,
  };
  const filtered = employees.filter(e => {
    const t = totalPct(e);
    if (filter==="leakage")     return gapPct(e) > 0;
    if (filter==="unallocated") return t === 0;
    if (filter==="under")       return t > 0 && t < 100;
    return true;
  });

  const openEdit = emp => { setEmpSel(emp.id); setDrafts(emp.allocations.map(a => ({ ...a }))); };
  const closeEdit = () => { setEmpSel(null); setDrafts([]); };
  const draftTotal = drafts.reduce((s, a) => s + Number(a.pct), 0);
  const draftGap   = 100 - draftTotal;

  const addDraft = () => {
    const used  = drafts.map(a => a.clientId);
    const avail = clients.filter(c => !used.includes(c.id) && c.status==="active");
    if (!avail.length) return;
    const c = avail[0];
    setDrafts(p => [...p, { clientId:c.id, deptId:c.departments[0] ? c.departments[0].id : "", clientName:c.name, pct:Math.min(draftGap,100), color:CLIENT_COLORS[c.id]||"#64748B" }]);
  };
  const remDraft   = idx => setDrafts(p => p.filter((_, i) => i!==idx));
  const updPct     = (idx, v) => setDrafts(p => p.map((a,i) => i===idx ? { ...a, pct:Math.max(0,Math.min(100,Number(v))) } : a));
  const updClient  = (idx, cid) => { const c=clients.find(x=>x.id===cid); setDrafts(p => p.map((a,i) => i===idx ? { ...a, clientId:cid, clientName:c ? c.name : "", deptId:(c && c.departments[0]) ? c.departments[0].id : "", color:CLIENT_COLORS[cid]||"#64748B" } : a)); };
  const updDept    = (idx, did) => setDrafts(p => p.map((a,i) => i===idx ? { ...a, deptId:did } : a));
  const saveDrafts = eid => {
    if (draftTotal > 100) { showToast("Total exceeds 100% — please fix"); return; }
    setEmployees(p => p.map(e => e.id===eid ? { ...e, allocations:drafts } : e));
    showToast("Allocation saved"); closeEdit();
  };

  const leakEmps = employees.filter(e => gapPct(e) > 0);

  return (
    <div className="fade-in">
      <TopBar title="Allocation & Billing Leakage" subtitle="Filter, diagnose and fix employee allocation gaps inline" {...topBarProps} />

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:16 }}>
        {[
          { label:"Fully Allocated",    v:employees.filter(e=>totalPct(e)===100).length, sub:"100% deployed",  c:"#10B981", bg:"#F0FDF4" },
          { label:"Under-Allocated",    v:counts.under,       sub:"partial gap",   c:"#F59E0B", bg:"#FFFBEB" },
          { label:"Unallocated",        v:counts.unallocated, sub:"not deployed",  c:"#EF4444", bg:"#FEF2F2" },
          { label:"Multi-Client Split", v:employees.filter(e=>e.allocations.length>1).length, sub:"2+ clients", c:"#6366F1", bg:"#EEF2FF" },
        ].map(s => (
          <div key={s.label} className="card fade-up" style={{ padding:"16px 18px", borderTop:`3px solid ${s.c}`, background:s.bg }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:26, color:s.c, letterSpacing:-1 }}>{s.v}</div>
            <div style={{ fontSize:12, fontWeight:600, color:"#1E293B", marginTop:4 }}>{s.label}</div>
            <div style={{ fontSize:11, color:"#94A3B8", marginTop:2 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {leakEmps.length > 0 && (
        <div style={{ background:"#FEF2F2", border:"2px solid #FECACA", borderRadius:12, padding:"16px 20px", marginBottom:16, display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ width:44, height:44, borderRadius:12, background:"#FEE2E2", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>&#9888;</div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#991B1B" }}>Billing Leakage — {leakEmps.length} employee{leakEmps.length>1?"s":""} under-allocated</div>
            <div style={{ fontSize:12, color:"#B91C1C", marginTop:3 }}>{leakEmps.map(e => `${e.name.split(" ")[0]} (${gapPct(e)}% gap)`).join(" · ")}</div>
          </div>
          <button className="btn-primary" style={{ background:"#EF4444", fontSize:12, flexShrink:0 }} onClick={() => setFilter("leakage")}>View All</button>
        </div>
      )}

      <div className="card" style={{ padding:"14px 18px", marginBottom:14 }}>
        <div style={{ display:"flex", alignItems:"center", background:"#F8FAFC", borderRadius:10, padding:4, width:"fit-content", border:"1.5px solid #E2E8F0" }}>
          {[
            { k:"all",         label:"All Employees",      c:"#0D1B2A" },
            { k:"leakage",     label:"Billing Leakage",    c:"#EF4444" },
            { k:"unallocated", label:"Unallocated",        c:"#F59E0B" },
            { k:"under",       label:"Under-Allocated",    c:"#3B82F6" },
          ].map(f => (
            <button key={f.k} onClick={() => setFilter(f.k)} style={{
              padding:"8px 14px", borderRadius:8, border:"none", cursor:"pointer",
              background: filter===f.k ? "#fff" : "transparent",
              color: filter===f.k ? f.c : "#64748B",
              fontFamily:"'DM Sans',sans-serif", fontSize:12,
              fontWeight: filter===f.k ? 700 : 500,
              boxShadow: filter===f.k ? "0 1px 4px rgba(0,0,0,.1)" : "none",
              transition:"all .18s", display:"flex", alignItems:"center", gap:6
            }}>
              {f.label}
              <span style={{ background: filter===f.k ? f.c+"18" : "#E2E8F0", color: filter===f.k ? f.c : "#94A3B8", borderRadius:100, padding:"1px 7px", fontSize:10, fontWeight:800 }}>{counts[f.k]}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {filtered.length===0 && <div className="card" style={{ padding:"32px", textAlign:"center", color:"#94A3B8", fontSize:14 }}>All clear — no employees match this filter.</div>}
        {filtered.map(emp => {
          const tot = totalPct(emp);
          const gap = gapPct(emp);
          const isEd = empSel===emp.id;
          const isLeak = gap > 0;
          const borderColor = tot===0 ? "#FECACA" : tot<100 ? "#FDE68A" : "#E2E8F0";
          return (
            <div key={emp.id} className="card" style={{ border:`1.5px solid ${borderColor}`, overflow:"hidden" }}>
              <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:14 }}>
                <Avatar name={emp.name} size={38} />
                <div style={{ minWidth:0, width:170, flexShrink:0 }}>
                  <div style={{ fontWeight:700, fontSize:14, color:"#0D1B2A", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{emp.name}</div>
                  <div style={{ fontSize:11, color:"#94A3B8", marginTop:1 }}>{emp.code} · {emp.role}</div>
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", height:10, borderRadius:100, overflow:"hidden", background:"#F1F5F9", marginBottom:6 }}>
                    {emp.allocations.map((a, i) => <div key={i} title={`${a.clientName}: ${a.pct}%`} style={{ width:`${a.pct}%`, background:a.color }} />)}
                    {gap > 0 && <div style={{ width:`${gap}%`, background:"#FEE2E2" }} />}
                  </div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                    {emp.allocations.map((a,i) => (
                      <span key={i} style={{ fontSize:10, color:a.color, background:a.color+"18", padding:"2px 7px", borderRadius:100, fontWeight:700 }}>{a.clientName.split(" ")[0]} {a.pct}%</span>
                    ))}
                    {gap > 0 && <span style={{ fontSize:10, color:"#EF4444", background:"#FEE2E2", padding:"2px 7px", borderRadius:100, fontWeight:700 }}>Unallocated {gap}%</span>}
                  </div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0, width:72 }}>
                  <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:22, letterSpacing:-1, color: tot===100 ? "#10B981" : tot===0 ? "#EF4444" : "#F59E0B", lineHeight:1 }}>{tot}%</div>
                  <div style={{ fontSize:10, color:"#94A3B8", marginTop:2 }}>{tot===100 ? "Fully allocated" : tot===0 ? "Unallocated" : `${gap}% gap`}</div>
                </div>
                <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                  {!isEd && (
                    <button className={isLeak ? "btn-primary" : "btn-secondary"} style={{ fontSize:12, ...(isLeak ? { background:"#EF4444" } : {}) }} onClick={() => openEdit(emp)}>
                      {isLeak ? "Fix Allocation" : "Edit"}
                    </button>
                  )}
                  {isEd && <button className="btn-ghost" style={{ fontSize:12 }} onClick={closeEdit}>Cancel</button>}
                </div>
              </div>

              {isEd && (
                <div className="fade-in" style={{ borderTop:"2px dashed #E2E8F0", background:"#FAFBFF", padding:"18px 20px" }}>
                  <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:13, color:"#0D1B2A", marginBottom:12 }}>
                    Edit Allocation — {emp.name}
                    <span style={{ marginLeft:10, fontSize:11, fontWeight:400, color:"#64748B" }}>Total must equal 100%</span>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:12 }}>
                    {drafts.map((a, idx) => {
                      const co = clients.find(c => c.id===a.clientId);
                      return (
                        <div key={idx} style={{ display:"flex", alignItems:"center", gap:10, background:"#fff", borderLeft:`4px solid ${a.color}`, border:`1.5px solid ${a.color}33`, borderRadius:10, padding:"10px 14px" }}>
                          <div style={{ width:12, height:12, borderRadius:"50%", background:a.color, flexShrink:0 }} />
                          <select className="inp" value={a.clientId} onChange={e => updClient(idx,e.target.value)} style={{ width:160, fontSize:12, padding:"6px 9px" }}>
                            {clients.filter(c => c.status==="active").map(c => <option key={c.id} value={c.id} disabled={drafts.some((d,i)=>i!==idx&&d.clientId===c.id)}>{c.name.split(" ")[0]}</option>)}
                          </select>
                          <select className="inp" value={a.deptId} onChange={e => updDept(idx,e.target.value)} style={{ width:150, fontSize:12, padding:"6px 9px" }}>
                            {(co ? co.departments : []).map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                          </select>
                          <input className="inp" type="number" min={1} max={100} value={a.pct} onChange={e => updPct(idx,e.target.value)} style={{ width:68, fontSize:13, fontWeight:700, textAlign:"center", padding:"6px 9px", color:a.color, borderColor:a.color+"44" }} />
                          <span style={{ fontSize:13, color:"#64748B" }}>%</span>
                          {[25,50,75,100].map(v => (
                            <button key={v} onClick={() => updPct(idx,v)} style={{ background: a.pct===v ? a.color+"22" : "#F1F5F9", color: a.pct===v ? a.color : "#64748B", border:`1.5px solid ${a.pct===v ? a.color : "#E2E8F0"}`, borderRadius:6, padding:"4px 8px", fontSize:11, fontWeight:600, cursor:"pointer" }}>{v}%</button>
                          ))}
                          <button className="btn-danger" onClick={() => remDraft(idx)} style={{ marginLeft:"auto" }}>Remove</button>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                    <button className="btn-secondary" style={{ fontSize:12 }} onClick={addDraft} disabled={drafts.length >= clients.filter(c=>c.status==="active").length}>+ Add Client</button>
                    <div style={{ flex:1, height:8, borderRadius:100, background:"#F1F5F9", overflow:"hidden" }}>
                      {drafts.map((a,i) => <div key={i} style={{ width:`${a.pct}%`, height:"100%", background:a.color, display:"inline-block" }} />)}
                    </div>
                    <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:18, letterSpacing:-1, color: draftTotal===100 ? "#10B981" : draftTotal>100 ? "#EF4444" : "#F59E0B" }}>{draftTotal}%</div>
                    {draftGap > 0   && <span style={{ fontSize:12, color:"#EF4444", fontWeight:600 }}>{draftGap}% remaining</span>}
                    {draftTotal>100 && <span style={{ fontSize:12, color:"#EF4444", fontWeight:700 }}>Exceeds 100%</span>}
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <button className="btn-primary" disabled={draftTotal>100} onClick={() => saveDrafts(emp.id)} style={{ fontSize:13 }}>Save Allocation</button>
                    <button className="btn-ghost" onClick={closeEdit} style={{ fontSize:13 }}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {toast && <Toast msg={toast} />}
    </div>
  );
};

// ─── Review Management ────────────────────────────────────────────────────────

const Reviews = ({ topBarProps }) => {
  const allQuarters  = [...new Set(ALL_REVIEWS.map(r => r.quarter))];
  const years        = [...new Set(allQuarters.map(q => q.split(" ")[1]))].sort().reverse();
  const [selYear,    setSelYear]   = useState("2026");
  const [selQ,       setSelQ]      = useState("Q1 2026");
  const [statusFilt, setStatusFilt]= useState("All");
  const [search,     setSearch]    = useState("");
  const [localData,  setLocalData] = useState(ALL_REVIEWS);
  const [toast,      setToast]     = useState("");
  const [viewRec,    setViewRec]   = useState(null);
  const showToast = (msg, color) => { setToast({ msg, color:color||"#0D1B2A" }); setTimeout(() => setToast(""), 2800); };

  const yearQuarters = allQuarters.filter(q => q.endsWith(selYear)).sort((a,b) => {
    const ord = {"Q1":1,"Q2":2,"Q3":3,"Q4":4};
    return ord[a.split(" ")[0]] - ord[b.split(" ")[0]];
  });

  const handleYearChange = (y) => {
    setSelYear(y); setStatusFilt("All"); setSearch("");
    const qs = allQuarters.filter(q => q.endsWith(y)).sort((a,b) => {
      const ord = {"Q1":1,"Q2":2,"Q3":3,"Q4":4};
      return ord[b.split(" ")[0]] - ord[a.split(" ")[0]];
    });
    if (qs.length > 0) setSelQ(qs[0]);
  };
  const handleQChange = (q) => { setSelQ(q); setStatusFilt("All"); setSearch(""); };

  const isClosed     = selQ !== "Q1 2026";
  const isActiveCycle= selQ === "Q1 2026";

  const mutate = (id, patch) => setLocalData(p => p.map(r => r.id===id ? { ...r, ...patch } : r));

  const doApprove    = (r) => { mutate(r.id, { status:"Approved" }); showToast(r.employee + " review approved", "#10B981"); };
  const doReactivate = (r) => { mutate(r.id, { status:"Email Sent" }); showToast("Reactivated — email re-sent to " + r.stakeholder, "#E8520A"); };
  const doRemind     = (r) => { showToast("Reminder sent to " + r.stakeholder, "#6366F1"); };
  const doRemindAll  = () => {
    const pending = localData.filter(r => r.quarter===selQ && ["Pending","Email Sent"].includes(r.status));
    showToast("Bulk reminder sent to " + pending.length + " stakeholders", "#6366F1");
  };
  const doExport = (format, label) => { showToast(label + " export ready — " + format + " download would begin in production", "#475569"); };

  const qRecords = localData.filter(r => r.quarter === selQ);
  const statuses = ["All","Pending","Email Sent","In Progress","Submitted","Approved","Overdue"];
  const counts   = {};
  statuses.forEach(s => { counts[s] = s==="All" ? qRecords.length : qRecords.filter(r => r.status===s).length; });

  const filtered = qRecords
    .filter(r => statusFilt==="All" || r.status===statusFilt)
    .filter(r => !search || r.employee.toLowerCase().includes(search.toLowerCase()) ||
                 r.client.toLowerCase().includes(search.toLowerCase()) ||
                 r.stakeholder.toLowerCase().includes(search.toLowerCase()));

  const total     = qRecords.length;
  const submitted = qRecords.filter(r => ["Submitted","Approved"].includes(r.status)).length;
  const approved  = qRecords.filter(r => r.status==="Approved").length;
  const overdue   = qRecords.filter(r => r.status==="Overdue").length;
  const completion= total > 0 ? Math.round((submitted/total)*100) : 0;

  return (
    <div className="fade-in">
      <TopBar title="Review Management" subtitle="Track, trigger and manage EPR reviews across all quarters" {...topBarProps} />

      {/* ── Year + Quarter selectors ── */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16, flexWrap:"wrap" }}>
        <span style={{ fontSize:12, fontWeight:600, color:"#64748B", marginRight:4 }}>Year:</span>
        {years.map(y => (
          <button key={y} className={`tab${selYear===y?" active":""}`} onClick={() => handleYearChange(y)}>{y}</button>
        ))}
        <div style={{ width:1, height:20, background:"#E2E8F0", margin:"0 6px" }} />
        <span style={{ fontSize:12, fontWeight:600, color:"#64748B", marginRight:4 }}>Quarter:</span>
        {yearQuarters.map(q => (
          <button key={q} onClick={() => handleQChange(q)}
            style={{ padding:"6px 14px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer", border:"1.5px solid",
              borderColor: selQ===q ? "#E8520A" : "#E2E8F0",
              background:  selQ===q ? "#FFF5F0" : "#fff",
              color:       selQ===q ? "#E8520A" : "#475569" }}>
            {q.split(" ")[0]}
            {q === "Q1 2026" && <span style={{ marginLeft:5, fontSize:9, background:"#10B981", color:"#fff", padding:"1px 5px", borderRadius:100, fontWeight:700 }}>LIVE</span>}
          </button>
        ))}
        {isClosed && (
          <span style={{ marginLeft:8, fontSize:11, color:"#64748B", background:"#F1F5F9", border:"1px solid #E2E8F0", padding:"3px 10px", borderRadius:100 }}>
            📁 Closed · Read-only
          </span>
        )}
      </div>

      {/* ── Stats bar ── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10, marginBottom:18 }}>
        {[
          { label:"Total Reviews", value:total,           color:"#0D1B2A", bg:"#F8FAFC" },
          { label:"Submitted",     value:submitted,       color:"#3B82F6", bg:"#EFF6FF" },
          { label:"Approved",      value:approved,        color:"#10B981", bg:"#F0FDF4" },
          { label:"Overdue",       value:overdue,         color:"#EF4444", bg:"#FEF2F2" },
          { label:"Completion",    value:`${completion}%`,color:"#E8520A", bg:"#FFF5F0" },
        ].map(s => (
          <div key={s.label} style={{ background:s.bg, borderRadius:10, padding:"12px 16px", border:"1px solid #F1F5F9" }}>
            <div style={{ fontSize:11, color:"#94A3B8", fontWeight:600, textTransform:"uppercase", letterSpacing:0.5, marginBottom:4 }}>{s.label}</div>
            <div style={{ fontFamily:"'Sora',sans-serif", fontSize:22, fontWeight:800, color:s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* ── Status filter tabs ── */}
      <div style={{ display:"flex", gap:6, marginBottom:12, flexWrap:"wrap", alignItems:"center" }}>
        {statuses.map(s => (
          <button key={s} className={`tab${statusFilt===s?" active":""}`} onClick={() => setStatusFilt(s)}>
            {s}
            <span style={{ marginLeft:5, fontSize:10, fontWeight:700, background: statusFilt===s ? "rgba(255,255,255,.25)" : "#F1F5F9", color: statusFilt===s ? "#fff" : "#64748B", padding:"1px 6px", borderRadius:100 }}>{counts[s]}</span>
          </button>
        ))}
      </div>

      <div className="card">
        <div style={{ padding:"14px 20px", borderBottom:"1px solid #F1F5F9", display:"flex", gap:10, flexWrap:"wrap", alignItems:"center" }}>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search employee, client, stakeholder…" style={{ maxWidth:280, flex:1 }} />
          {isActiveCycle && (
            <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
              <button className="btn-secondary" style={{ fontSize:12 }} onClick={doRemindAll}>📧 Send All Reminders</button>
              <button className="btn-primary"   style={{ fontSize:12 }} onClick={() => topBarProps && topBarProps.onNewCycle && topBarProps.onNewCycle()}>+ New Cycle</button>
            </div>
          )}
          {isClosed && (
            <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
              <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => doExport("PDF", selQ)}>📥 Export PDF</button>
              <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => doExport("Excel", selQ)}>📊 Export Excel</button>
            </div>
          )}
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding:"48px 24px", textAlign:"center", color:"#94A3B8", fontSize:13 }}>
            No reviews match your filters for {selQ}.
          </div>
        ) : (
          <div style={{ overflowX:"auto" }}>
            <table style={{ minWidth: isClosed ? 860 : 800 }}>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Client</th>
                  <th>Stakeholder</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  {isClosed && <th>Hike Given</th>}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                        <Avatar name={r.employee} size={30} />
                        <div>
                          <div style={{ fontWeight:600, fontSize:13 }}>{r.employee}</div>
                          <div style={{ fontSize:11, color:"#94A3B8" }}>{r.empId}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize:13, color:"#475569", fontWeight:500 }}>{r.client.split(" ")[0]}</div>
                      <div style={{ fontSize:10, color:"#94A3B8" }}>{r.client}</div>
                    </td>
                    <td style={{ fontSize:12, color:"#64748B" }}>{r.stakeholder}</td>
                    <td><Badge status={r.status} /></td>
                    <td style={{ fontSize:12, color: r.submittedAt ? "#475569" : "#94A3B8", fontFamily:"'JetBrains Mono',monospace" }}>
                      {r.submittedAt || "—"}
                    </td>
                    {isClosed && (
                      <td>
                        {r.hikeGiven
                          ? <span style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, color:"#10B981", fontSize:13 }}>{r.hikeGiven}%</span>
                          : <span style={{ color:"#94A3B8", fontSize:12 }}>—</span>}
                      </td>
                    )}
                    <td>
                      <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
                        {!isClosed && r.status==="Overdue"    && <button className="btn-primary"   style={{ fontSize:11, padding:"5px 10px", background:"#EF4444" }} onClick={() => doReactivate(r)}>Reactivate</button>}
                        {!isClosed && r.status==="Submitted"  && <button className="btn-primary"   style={{ fontSize:11, padding:"5px 10px", background:"#10B981" }} onClick={() => doApprove(r)}>Approve</button>}
                        {!isClosed && ["Pending","Email Sent"].includes(r.status) && <button className="btn-ghost" style={{ fontSize:11, color:"#6366F1" }} onClick={() => doRemind(r)}>Remind</button>}
                        <button className="btn-ghost" style={{ fontSize:11 }} onClick={() => setViewRec(r)}>View</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── View Record Modal ── */}
      {viewRec && (
        <div className="modal-overlay" onClick={e => { if (e.target===e.currentTarget) setViewRec(null); }}>
          <div className="modal" style={{ maxWidth:460 }}>
            <div style={{ padding:"22px 26px", borderBottom:"1px solid #F1F5F9", display:"flex", justifyContent:"space-between", alignItems:"center",
              background:"linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius:"14px 14px 0 0" }}>
              <div>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:16, color:"#fff" }}>Review Record</div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,.6)", marginTop:2 }}>{viewRec.quarter} · {viewRec.client}</div>
              </div>
              <button onClick={() => setViewRec(null)} style={{ background:"rgba(255,255,255,.15)", border:"none", borderRadius:8, color:"#fff", padding:"5px 11px", fontSize:18, cursor:"pointer" }}>&#215;</button>
            </div>
            <div style={{ padding:"22px 26px", display:"flex", flexDirection:"column", gap:12 }}>
              {[
                ["Employee",    viewRec.employee + " (" + viewRec.empId + ")"],
                ["Client",      viewRec.client],
                ["Quarter",     viewRec.quarter],
                ["Stakeholder", viewRec.stakeholder],
                ["Email",       viewRec.stakeholderEmail],
                ["Status",      viewRec.status],
                ["Submitted",   viewRec.submittedAt || "—"],
                ["Hike Given",  viewRec.hikeGiven ? viewRec.hikeGiven + "%" : "—"],
              ].map(([l,v]) => (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", borderBottom:"1px solid #F8FAFC", paddingBottom:8 }}>
                  <span style={{ fontSize:12, color:"#94A3B8", fontWeight:600 }}>{l}</span>
                  <span style={{ fontSize:13, color:"#0D1B2A", fontWeight:500, textAlign:"right", maxWidth:"65%" }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ padding:"0 26px 22px", display:"flex", gap:8 }}>
              <button className="btn-ghost" style={{ flex:1, justifyContent:"center", fontSize:12 }} onClick={() => doExport("PDF", viewRec.employee)}>📄 Export PDF</button>
              <button className="btn-secondary" style={{ flex:1, justifyContent:"center", fontSize:12 }} onClick={() => setViewRec(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="pop" style={{ position:"fixed", bottom:24, right:24, background:toast.color,
          color:"#fff", padding:"12px 20px", borderRadius:10, fontSize:13, fontWeight:600,
          boxShadow:"0 8px 24px rgba(0,0,0,.25)", zIndex:999, display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ color:"#fff", opacity:.8 }}>&#10003;</span> {toast.msg}
        </div>
      )}
    </div>
  );
};

// ─── Scoring & Hikes ──────────────────────────────────────────────────────────

// closed:true  = historical read-only quarter; approvedHike = what was actually locked & paid
const QUARTER_SCORES = {
  "Q1 2026": [
    { code:"DZIND106", name:"Prasanth M",  ctc:1977, score:70.00, approvedHike:null },
    { code:"DZIND132", name:"Janani R",    ctc:880,  score:80.47, approvedHike:"19.31" },
    { code:"DZIND116", name:"Prashant G",  ctc:1812, score:88.75, approvedHike:"21.30" },
    { code:"DZIND119", name:"Ratna G",     ctc:1820, score:82.19, approvedHike:null  },
    { code:"DZIND136", name:"Rajasekar S", ctc:1172, score:80.63, approvedHike:null  },
    { code:"DZIND137", name:"Aniket T",    ctc:1172, score:80.31, approvedHike:null  },
    { code:"DZIND138", name:"Sameer K",    ctc:1172, score:92.50, approvedHike:null  },
    { code:"DZIND109", name:"Rajesh T",    ctc:1200, score:null,  approvedHike:null  },
  ],
  "Q4 2025": [
    { code:"DZIND106", name:"Prasanth M",  ctc:1877, score:68.50, approvedHike:"16.44" },
    { code:"DZIND132", name:"Janani R",    ctc:820,  score:77.25, approvedHike:"18.54" },
    { code:"DZIND116", name:"Prashant G",  ctc:1712, score:85.00, approvedHike:"20.40" },
    { code:"DZIND119", name:"Ratna G",     ctc:1720, score:79.38, approvedHike:"19.05" },
    { code:"DZIND136", name:"Rajasekar S", ctc:1112, score:76.88, approvedHike:"18.45" },
    { code:"DZIND137", name:"Aniket T",    ctc:1112, score:78.13, approvedHike:"18.75" },
    { code:"DZIND138", name:"Sameer K",    ctc:1112, score:90.00, approvedHike:"21.60" },
    { code:"DZIND109", name:"Rajesh T",    ctc:1140, score:72.50, approvedHike:"17.40" },
  ],
  "Q3 2025": [
    { code:"DZIND106", name:"Prasanth M",  ctc:1810, score:65.00, approvedHike:"15.60" },
    { code:"DZIND132", name:"Janani R",    ctc:790,  score:74.50, approvedHike:"17.88" },
    { code:"DZIND116", name:"Prashant G",  ctc:1650, score:83.75, approvedHike:"20.10" },
    { code:"DZIND119", name:"Ratna G",     ctc:1660, score:77.19, approvedHike:"18.53" },
    { code:"DZIND136", name:"Rajasekar S", ctc:1072, score:73.13, approvedHike:"17.55" },
    { code:"DZIND137", name:"Aniket T",    ctc:1072, score:75.63, approvedHike:"18.15" },
    { code:"DZIND138", name:"Sameer K",    ctc:1072, score:88.75, approvedHike:"21.30" },
    { code:"DZIND109", name:"Rajesh T",    ctc:1100, score:70.00, approvedHike:"16.80" },
  ],
  "Q2 2025": [
    { code:"DZIND106", name:"Prasanth M",  ctc:1760, score:62.25, approvedHike:"14.94" },
    { code:"DZIND132", name:"Janani R",    ctc:755,  score:71.50, approvedHike:"17.16" },
    { code:"DZIND116", name:"Prashant G",  ctc:1595, score:81.00, approvedHike:"19.44" },
    { code:"DZIND119", name:"Ratna G",     ctc:1605, score:75.00, approvedHike:"18.00" },
    { code:"DZIND136", name:"Rajasekar S", ctc:1038, score:70.00, approvedHike:"16.80" },
    { code:"DZIND137", name:"Aniket T",    ctc:1038, score:72.50, approvedHike:"17.40" },
    { code:"DZIND138", name:"Sameer K",    ctc:1038, score:86.25, approvedHike:"20.70" },
    { code:"DZIND109", name:"Rajesh T",    ctc:1065, score:68.00, approvedHike:"16.32" },
  ],
  "Q1 2025": [
    { code:"DZIND106", name:"Prasanth M",  ctc:1700, score:60.00, approvedHike:"14.40" },
    { code:"DZIND132", name:"Janani R",    ctc:720,  score:69.00, approvedHike:"16.56" },
    { code:"DZIND116", name:"Prashant G",  ctc:1540, score:78.50, approvedHike:"18.84" },
    { code:"DZIND119", name:"Ratna G",     ctc:1550, score:72.00, approvedHike:"17.28" },
    { code:"DZIND136", name:"Rajasekar S", ctc:1005, score:67.50, approvedHike:"16.20" },
    { code:"DZIND137", name:"Aniket T",    ctc:1005, score:70.00, approvedHike:"16.80" },
    { code:"DZIND138", name:"Sameer K",    ctc:1005, score:84.00, approvedHike:"20.16" },
    { code:"DZIND109", name:"Rajesh T",    ctc:1030, score:65.50, approvedHike:"15.72" },
  ],
};

// Which quarters are fully closed (historical, read-only)
const CLOSED_QUARTERS = ["Q1 2025","Q2 2025","Q3 2025","Q4 2025"];
const ACTIVE_QUARTER  = "Q1 2026";

const COMP_INIT = [
  { name:"Communication", weight:25 },
  { name:"Productivity",  weight:30 },
  { name:"Creativity",    weight:15 },
  { name:"Integrity",     weight:15 },
  { name:"Punctuality",   weight:5  },
  { name:"Attendance",    weight:10 },
];

const Scoring = ({ topBarProps }) => {
  const allQtrs     = Object.keys(QUARTER_SCORES); // Q1 2026, Q4 2025 … Q1 2025
  const years       = [...new Set(allQtrs.map(q => q.split(" ")[1]))].sort().reverse();
  const [selYear,   setSelYear]   = useState("2026");
  const [quarter,   setQuarter]   = useState(ACTIVE_QUARTER);
  const [comps,     setComps]     = useState(COMP_INIT.map(c => ({ ...c })));
  const [hikes,     setHikes]     = useState({});
  const [locked,    setLocked]    = useState({});
  const [dirty,     setDirty]     = useState(false);
  const [toast,     setToast]     = useState("");
  const [showTrend, setShowTrend] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [guideStep, setGuideStep] = useState(0);
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2400); };

  // ── Scoring Walkthrough Data ──────────────────────────────────────────────
  const GUIDE_STEPS = [
    {
      icon:"🎯",
      title:"What is Scoring & Hikes?",
      color:"#E8520A",
      body:"This module is the heart of the EPR (Employee Performance Review) process. It calculates each employee's hike percentage based on how stakeholders — your clients — rated their performance across defined competencies. The better the ratings, the higher the suggested hike.",
      tip:"Think of it as translating client satisfaction into fair, data-backed compensation decisions."
    },
    {
      icon:"⚖️",
      title:"Step 1 — Set Competency Weights",
      color:"#3B82F6",
      body:"Before scores are calculated, you define how much each competency matters. Six competencies are pre-loaded: Quality of Delivery, Communication, Timeliness, Technical Knowledge, Client Satisfaction, and Initiative. Their weights must add up to exactly 100%. You can adjust them each quarter — but closed quarters are locked.",
      tip:"Example: If 'Client Satisfaction' carries 30% weight, it influences the final score 3x more than a 10% competency."
    },
    {
      icon:"📊",
      title:"Step 2 — Understand the Score Column",
      color:"#8B5CF6",
      body:"Each employee's Score (0–100) is a weighted average of all 17 criteria rated by their stakeholder. Stakeholders rate each criterion from 1–5 stars. The system normalises these ratings against your competency weights to produce a single unified score. Higher scores mean better performance.",
      tip:"A score of 85+ is excellent. Below 60 warrants a conversation. The colour coding (green/amber/red) helps you spot issues instantly."
    },
    {
      icon:"💰",
      title:"Step 3 — How the Hike is Calculated",
      color:"#10B981",
      body:"The suggested hike formula is: (Score ÷ 100) × 4 × 6 = Hike %. For a score of 85, that's (85÷100)×4×6 = 20.4%. The multiplier of 6 represents the maximum hike band at Dolluz Corp. This keeps the process transparent, consistent, and defensible.",
      tip:"You can override the suggested hike for any employee by typing a custom value in the Hike % field. Use this sparingly and document the reason."
    },
    {
      icon:"🔒",
      title:"Step 4 — Approve, Override, Lock",
      color:"#F59E0B",
      body:"Each row has three actions: (1) Auto-fill the suggested hike from the formula. (2) Edit the hike manually if there's a business reason to override. (3) Lock the row once finalized — locked rows cannot be changed accidentally. Use Bulk Approve to approve all un-locked employees at once.",
      tip:"Best practice: Review each employee individually, adjust where needed, then lock. Use Bulk Approve only when you're confident across the board."
    },
    {
      icon:"📈",
      title:"Step 5 — Trend Analysis",
      color:"#0D1B2A",
      body:"Click 'Show Trends' to open a per-employee trend panel. You can see how each employee's score and hike have moved quarter-over-quarter. Upward trends signal growth; flat or declining trends are early signals to investigate workload, client feedback, or personal challenges.",
      tip:"Employees with consistent upward trends for 3+ quarters are your top performers and should be considered for promotions or stretch assignments."
    },
    {
      icon:"📅",
      title:"Historical vs Active Quarters",
      color:"#64748B",
      body:"Closed quarters (Q1–Q4 2025) are read-only. You can view scores and approved hikes but cannot change weights or override values. The active quarter (Q1 2026) is where scoring is live. Future quarters are not yet accessible — they unlock when their cycle is activated.",
      tip:"Use the Year filter at the top to switch between 2025 and 2026 data. Historical data is preserved permanently."
    },
    {
      icon:"✅",
      title:"Best Practices Summary",
      color:"#10B981",
      body:"1. Set weights before the quarter begins. 2. Wait until all reviews are submitted before scoring. 3. Review outliers (very high or very low scores) manually. 4. Lock rows once confirmed. 5. Export the final hike sheet to Excel before closing the quarter. 6. Brief your HR team on any manual overrides.",
      tip:"The export button is available on this page — use it to create a permanent record of approved hikes for payroll processing."
    },
  ];

  const isHistorical = CLOSED_QUARTERS.includes(quarter);
  const empScores    = QUARTER_SCORES[quarter] || [];
  const MULT         = 6;
  const totalW       = comps.reduce((s, c) => s + Number(c.weight), 0);
  const weightOk     = totalW === 100;

  const updW       = (i, v) => { if (isHistorical) return; setComps(p => p.map((c,j) => j===i ? { ...c, weight:Math.max(0,Math.min(100,Number(v)||0)) } : c)); setDirty(true); };
  const saveW      = () => { if (!weightOk) { showToast("Weights must total 100%"); return; } setDirty(false); showToast("Weights saved"); };
  const getHike    = code => hikes[quarter] ? hikes[quarter][code] : undefined;
  const setHike    = (code, v) => setHikes(p => ({ ...p, [quarter]:{ ...(p[quarter]||{}), [code]:v } }));
  const isLocked   = code => locked[quarter] ? locked[quarter][code] : false;
  const toggleLk   = code => setLocked(p => ({ ...p, [quarter]:{ ...(p[quarter]||{}), [code]:p[quarter] ? !p[quarter][code] : true } }));
  const bulkApprove = () => {
    const updates = {};
    empScores.forEach(e => { if (e.score!==null && !isLocked(e.code)) updates[e.code] = ((e.score/100)*4*MULT).toFixed(2); });
    setHikes(p => ({ ...p, [quarter]:{ ...(p[quarter]||{}), ...updates } }));
    showToast("All suggested hikes approved");
  };

  const handleYearChange = (y) => {
    setSelYear(y);
    const qs = allQtrs.filter(q => q.endsWith(y));
    if (qs.length > 0) setQuarter(y === "2026" ? ACTIVE_QUARTER : qs[0]);
  };

  // Build per-employee trend across all quarters (chronological)
  const chronoQtrs = [...allQtrs].reverse(); // Q1 2025 → Q1 2026
  const trendData = empScores.map(e => ({
    name: e.name,
    code: e.code,
    trend: chronoQtrs.map(q => {
      const entry = (QUARTER_SCORES[q] || []).find(x => x.code === e.code);
      return { q: q.split(" ")[0] + " '" + q.split(" ")[1].slice(2), score: entry ? entry.score : null, hike: entry ? entry.approvedHike : null };
    })
  }));

  // ── Scoring Guide Modal ─────────────────────────────────────────────────
  const ScoringGuide = () => {
    const step = GUIDE_STEPS[guideStep];
    return (
      <div className="modal-overlay" onClick={e => { if(e.target===e.currentTarget) setShowGuide(false); }}>
        <div className="modal" style={{ maxWidth:580 }}>
          {/* Header */}
          <div style={{ padding:"0", borderRadius:"14px 14px 0 0", overflow:"hidden" }}>
            <div style={{ background:`linear-gradient(135deg,${step.color}ee,${step.color}99)`, padding:"28px 28px 20px" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                <div style={{ display:"flex", gap:6 }}>
                  {GUIDE_STEPS.map((_,i) => (
                    <div key={i} onClick={() => setGuideStep(i)} style={{
                      width: i===guideStep ? 24 : 8, height:8, borderRadius:4,
                      background: i===guideStep ? "#fff" : "rgba(255,255,255,.4)",
                      cursor:"pointer", transition:"width 0.2s" }} />
                  ))}
                </div>
                <button onClick={() => setShowGuide(false)} style={{ background:"rgba(255,255,255,.2)", border:"none",
                  borderRadius:8, color:"#fff", padding:"4px 10px", fontSize:16, cursor:"pointer" }}>&#215;</button>
              </div>
              <div style={{ fontSize:40, marginBottom:10 }}>{step.icon}</div>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:20, color:"#fff", marginBottom:4, lineHeight:1.3 }}>{step.title}</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,.7)", fontWeight:600 }}>Step {guideStep+1} of {GUIDE_STEPS.length}</div>
            </div>
          </div>

          {/* Body */}
          <div style={{ padding:"24px 28px" }}>
            <p style={{ fontSize:14, color:"#334155", lineHeight:1.8, marginBottom:16 }}>{step.body}</p>
            <div style={{ background:"#FFFBEB", border:"1px solid #FDE68A", borderRadius:10, padding:"12px 16px",
              display:"flex", gap:10, alignItems:"flex-start" }}>
              <span style={{ fontSize:18, flexShrink:0 }}>💡</span>
              <p style={{ fontSize:13, color:"#78350F", margin:0, lineHeight:1.7 }}>{step.tip}</p>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ padding:"0 28px 24px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <button className="btn-secondary" style={{ fontSize:13 }}
              disabled={guideStep===0} onClick={() => setGuideStep(s => s-1)}
              style={{ opacity:guideStep===0?0.4:1, fontSize:13, padding:"8px 16px", background:"#F1F5F9", border:"1px solid #E2E8F0", borderRadius:8, cursor:guideStep===0?"default":"pointer", color:"#475569" }}>
              &#8592; Previous
            </button>
            <span style={{ fontSize:12, color:"#94A3B8" }}>Use the dots above to jump to any topic</span>
            {guideStep < GUIDE_STEPS.length-1 ? (
              <button className="btn-primary" style={{ fontSize:13 }} onClick={() => setGuideStep(s => s+1)}>
                Next &#8594;
              </button>
            ) : (
              <button className="btn-primary" style={{ fontSize:13, background:"#10B981" }} onClick={() => setShowGuide(false)}>
                Got it ✓
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fade-in">
      <TopBar title="Scoring & Hike Calculation" subtitle="Internal only — weighted competency scores and hike percentages" {...topBarProps} />

      {/* ── How-to Guide Banner ── */}
      <div style={{ background:"linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius:14, padding:"18px 24px", marginBottom:20,
        display:"flex", alignItems:"center", gap:16 }}>
        <div style={{ width:44, height:44, borderRadius:12, background:"rgba(232,82,10,.25)", flexShrink:0,
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🎓</div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#fff", marginBottom:3 }}>New to Scoring & Hikes?</div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,.55)" }}>
            7-step walkthrough: competency weights → score formula → hike calculation → approvals → trend analysis
          </div>
        </div>
        <button onClick={() => { setGuideStep(0); setShowGuide(true); }} style={{
          background:"#E8520A", border:"none", borderRadius:10, color:"#fff",
          padding:"10px 20px", fontSize:13, fontWeight:700, cursor:"pointer",
          display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
          ▶ Open Guide
        </button>
      </div>

      <div style={{ background:"#FFF5F0", border:"1.5px solid #FED7C3", borderRadius:12, padding:"12px 18px", marginBottom:20, display:"flex", alignItems:"center", gap:10 }}>
        <span style={{ fontSize:18 }}>&#128274;</span>
        <span style={{ fontSize:13, color:"#92400E", fontWeight:500 }}><strong>Internal Only:</strong> Scores and hike percentages are never visible to stakeholders or employees.</span>
      </div>

      {/* ── Year + Quarter filters ── */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        <span style={{ fontSize:12, fontWeight:600, color:"#64748B" }}>Year:</span>
        {years.map(y => (
          <button key={y} className={`tab${selYear===y?" active":""}`} onClick={() => handleYearChange(y)}>{y}</button>
        ))}
        <div style={{ width:1, height:20, background:"#E2E8F0", margin:"0 4px" }} />
        <span style={{ fontSize:12, fontWeight:600, color:"#64748B" }}>Quarter:</span>
        {allQtrs.filter(q => q.endsWith(selYear)).map(q => (
          <button key={q} onClick={() => setQuarter(q)}
            style={{ padding:"6px 14px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer", border:"1.5px solid",
              borderColor: quarter===q ? "#E8520A" : "#E2E8F0",
              background:  quarter===q ? "#FFF5F0" : "#fff",
              color:       quarter===q ? "#E8520A" : "#475569" }}>
            {q.split(" ")[0]}
            {q === ACTIVE_QUARTER && <span style={{ marginLeft:5, fontSize:9, background:"#10B981", color:"#fff", padding:"1px 5px", borderRadius:100, fontWeight:700 }}>LIVE</span>}
          </button>
        ))}
        {isHistorical && (
          <span style={{ marginLeft:6, fontSize:11, color:"#64748B", background:"#F1F5F9", border:"1px solid #E2E8F0", padding:"3px 10px", borderRadius:100 }}>
            📁 Closed · Read-only
          </span>
        )}
        <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
          <button onClick={() => { setGuideStep(0); setShowGuide(true); }}
            style={{ padding:"7px 14px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer",
              border:"1.5px solid #E2E8F0", background:"#fff", color:"#475569",
              display:"flex", alignItems:"center", gap:5 }}>
            🎓 How-to Guide
          </button>
          <button onClick={() => setShowTrend(t => !t)}
            style={{ padding:"7px 14px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer",
              border:"1.5px solid", borderColor: showTrend ? "#8B5CF6" : "#E2E8F0",
              background: showTrend ? "#F5F3FF" : "#fff", color: showTrend ? "#7C3AED" : "#475569" }}>
            📈 {showTrend ? "Hide" : "Show"} Trend Comparison
          </button>
        </div>
      </div>

      {/* ── Trend Comparison Panel ── */}
      {showTrend && (
        <div className="card" style={{ padding:"20px 24px", marginBottom:18, overflow:"hidden" }}>
          <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:4 }}>Employee Score Trend — All Quarters</div>
          <div style={{ fontSize:12, color:"#64748B", marginBottom:16 }}>Score /100 progression per employee across {chronoQtrs.length} quarters</div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ minWidth:700 }}>
              <thead>
                <tr>
                  <th style={{ textAlign:"left" }}>Employee</th>
                  {chronoQtrs.map(q => <th key={q} style={{ textAlign:"center", fontFamily:"'JetBrains Mono',monospace", fontSize:11 }}>{q.replace(" 20"," '")}</th>)}
                  <th style={{ textAlign:"center" }}>Trend</th>
                </tr>
              </thead>
              <tbody>
                {trendData.map(emp => {
                  const scores = emp.trend.map(t => t.score).filter(s => s !== null);
                  const delta  = scores.length >= 2 ? (scores[scores.length-1] - scores[0]).toFixed(1) : null;
                  return (
                    <tr key={emp.code}>
                      <td>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <Avatar name={emp.name} size={26} />
                          <div>
                            <div style={{ fontWeight:600, fontSize:12 }}>{emp.name}</div>
                            <div style={{ fontSize:10, color:"#94A3B8" }}>{emp.code}</div>
                          </div>
                        </div>
                      </td>
                      {emp.trend.map((t, ti) => (
                        <td key={ti} style={{ textAlign:"center" }}>
                          {t.score !== null
                            ? <div>
                                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12,
                                  color: t.score >= 85 ? "#10B981" : t.score >= 70 ? "#E8520A" : "#EF4444" }}>
                                  {t.score.toFixed(1)}
                                </div>
                                {t.hike && <div style={{ fontSize:9, color:"#10B981", fontWeight:600 }}>{t.hike}%</div>}
                              </div>
                            : <span style={{ color:"#CBD5E1", fontSize:12 }}>—</span>}
                        </td>
                      ))}
                      <td style={{ textAlign:"center" }}>
                        {delta !== null
                          ? <span style={{ fontWeight:700, fontSize:12, color: parseFloat(delta) >= 0 ? "#10B981" : "#EF4444" }}>
                              {parseFloat(delta) >= 0 ? "▲" : "▼"} {Math.abs(parseFloat(delta))}
                            </span>
                          : <span style={{ color:"#94A3B8" }}>—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"300px 1fr", gap:16 }}>
        {/* ── Competency weights ── */}
        <div className="card" style={{ padding:"20px 22px", alignSelf:"start" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A" }}>Competency Weights</div>
            <span style={{ fontSize:10, color: isHistorical ? "#94A3B8" : "#10B981", background: isHistorical ? "#F1F5F9" : "#F0FDF4", padding:"2px 8px", borderRadius:100 }}>
              {isHistorical ? "Locked" : "Editable"}
            </span>
          </div>
          <div style={{ fontSize:12, color:"#64748B", marginBottom:16 }}>{quarter} · {isHistorical ? "Applied weights" : "Adjust and save"}</div>
          {comps.map((c, i) => (
            <div key={i} style={{ marginBottom:14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:5 }}>
                <span style={{ fontSize:12, color:"#475569", fontWeight:600 }}>{c.name}</span>
                <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <input type="number" min={0} max={100} value={c.weight} onChange={e => updW(i,e.target.value)} disabled={isHistorical}
                    style={{ width:56, padding:"3px 8px", fontSize:12, fontWeight:700, textAlign:"center",
                      color: isHistorical ? "#94A3B8" : "#E8520A",
                      border:`1.5px solid ${isHistorical ? "#E2E8F0" : "#FED7C3"}`,
                      borderRadius:7, background: isHistorical ? "#F8FAFC" : "#fff" }} />
                  <span style={{ fontSize:11, color:"#94A3B8" }}>%</span>
                </div>
              </div>
              <input type="range" min={0} max={50} value={c.weight} onChange={e => updW(i,e.target.value)}
                disabled={isHistorical} style={{ width:"100%", accentColor: isHistorical ? "#CBD5E1" : "#E8520A", cursor: isHistorical ? "default" : "pointer" }} />
            </div>
          ))}
          <div style={{ borderTop:"1px solid #F1F5F9", paddingTop:12, display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
            <span style={{ fontSize:12, fontWeight:600, color:"#475569" }}>Total</span>
            <span style={{ fontSize:15, fontWeight:800, color:"#10B981" }}>{totalW}%</span>
          </div>
          {!isHistorical && (
            <>
              {!weightOk && <div style={{ fontSize:11, color:"#EF4444", background:"#FEF2F2", padding:"8px 12px", borderRadius:8, marginBottom:10 }}>Weights must sum to exactly 100%.</div>}
              <button className="btn-primary" style={{ width:"100%", justifyContent:"center", fontSize:13, ...(!weightOk ? { background:"#E2E8F0", color:"#94A3B8", cursor:"not-allowed", boxShadow:"none", transform:"none" } : {}) }} onClick={saveW}>
                {dirty ? "Save Weights" : "Weights Saved"}
              </button>
            </>
          )}
          <div style={{ marginTop:10, fontSize:11, color:"#94A3B8", textAlign:"center" }}>
            Multiplier: <strong style={{ color:"#E8520A" }}>{MULT}x</strong> · Max hike: <strong style={{ color:"#E8520A" }}>{4*MULT}%</strong>
          </div>
        </div>

        {/* ── Results table ── */}
        <div className="card" style={{ overflow:"hidden" }}>
          <div style={{ padding:"16px 20px", borderBottom:"1px solid #F1F5F9", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
            <div>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A" }}>
                {isHistorical ? "Closed Appraisal Record" : "Appraisal Results"} — {quarter}
              </div>
              {isHistorical && <div style={{ fontSize:11, color:"#94A3B8", marginTop:2 }}>Approved hikes are final and cannot be edited</div>}
            </div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {!isHistorical && <button className="btn-success" style={{ fontSize:12 }} onClick={bulkApprove}>Bulk Approve All</button>}
              <button className="btn-secondary" style={{ fontSize:12 }} onClick={() => showToast("Excel export ready — download would begin in production")}>📊 Export Excel</button>
              <button className="btn-secondary" style={{ fontSize:12 }} onClick={() => showToast("PDF export ready — download would begin in production")}>📄 Export PDF</button>
            </div>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ minWidth: isHistorical ? 760 : 860 }}>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>CTC ($/mo)</th>
                  <th>Score /100</th>
                  <th>Rating /4</th>
                  <th>Suggested %</th>
                  {isHistorical
                    ? <th>Approved Hike %</th>
                    : <><th>Approved %</th><th>New CTC</th><th>Status</th><th>Action</th></>
                  }
                </tr>
              </thead>
              <tbody>
                {empScores.map(e => {
                  const sug     = e.score !== null ? ((e.score/100)*4*MULT).toFixed(2) : null;
                  const fin     = isHistorical ? e.approvedHike : getHike(e.code);
                  const finNum  = parseFloat(fin) || 0;
                  const hikeAmt = fin ? (e.ctc*(finNum/100)).toFixed(0) : null;
                  const newCtc  = fin ? (e.ctc + parseFloat(hikeAmt)).toFixed(0) : null;
                  const lk      = !isHistorical && isLocked(e.code);
                  const rowStat = e.score===null ? "Pending" : lk ? "Locked" : (!fin||fin==="") ? "In Progress" : "Approved";
                  return (
                    <tr key={e.code} style={{ background: lk ? "#FAFBFF" : "#fff" }}>
                      <td>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <Avatar name={e.name} size={28} />
                          <div>
                            <div style={{ fontWeight:600, fontSize:13 }}>{e.name}</div>
                            <div style={{ fontSize:10, color:"#94A3B8" }}>{e.code}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, fontWeight:600, color:"#475569" }}>${e.ctc.toLocaleString()}</td>
                      <td style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, color: e.score ? "#0D1B2A" : "#94A3B8" }}>
                        {e.score !== null ? e.score.toFixed(2) : "—"}
                      </td>
                      <td style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, color: e.score ? "#0D1B2A" : "#94A3B8" }}>
                        {e.score !== null ? ((e.score/100)*4).toFixed(3) : "—"}
                      </td>
                      <td>{sug ? <span style={{ fontWeight:700, color:"#E8520A", fontSize:13 }}>{sug}%</span> : <span style={{ color:"#94A3B8", fontSize:12 }}>Awaiting</span>}</td>

                      {isHistorical ? (
                        <td>
                          {e.approvedHike
                            ? <span style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:800, fontSize:14, color:"#10B981" }}>{e.approvedHike}%</span>
                            : <span style={{ color:"#94A3B8" }}>—</span>}
                        </td>
                      ) : (
                        <>
                          <td>
                            {e.score !== null
                              ? <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                                  <input style={{ width:68, padding:"5px 8px", fontSize:13, fontWeight:700, textAlign:"center", borderRadius:8,
                                    color: lk ? "#8B5CF6" : "#10B981", background: lk ? "#F5F3FF" : "#fff", borderColor: lk ? "#DDD6FE" : "#E2E8F0" }}
                                    value={fin||""} onChange={ev => !lk && setHike(e.code,ev.target.value)} disabled={lk} placeholder="—" />
                                  <span style={{ fontSize:12, color:"#64748B" }}>%</span>
                                </div>
                              : <span style={{ color:"#94A3B8", fontSize:12 }}>—</span>}
                          </td>
                          <td style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12 }}>
                            {newCtc
                              ? <div>
                                  <div style={{ fontWeight:700, color:"#10B981" }}>${parseFloat(newCtc).toLocaleString()}</div>
                                  <div style={{ fontSize:10, color:"#94A3B8" }}>+${parseFloat(hikeAmt).toLocaleString()}/mo</div>
                                </div>
                              : <span style={{ color:"#94A3B8" }}>—</span>}
                          </td>
                          <td><Badge status={rowStat} /></td>
                          <td>
                            {e.score !== null && (
                              <button onClick={() => toggleLk(e.code)} style={{ background: lk ? "#EDE9FE" : "#F1F5F9", color: lk ? "#6D28D9" : "#64748B", border:`1.5px solid ${lk?"#DDD6FE":"#E2E8F0"}`, borderRadius:7, padding:"5px 10px", fontSize:11, fontWeight:700, cursor:"pointer" }}>
                                {lk ? "Locked" : "Lock"}
                              </button>
                            )}
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {toast && <Toast msg={toast} />}
      {showGuide && <ScoringGuide />}
    </div>
  );
};

// ─── Cycle Scheduler ──────────────────────────────────────────────────────────

const CYCLES_INIT = [
  // ── 2025 History — Closed ─────────────────────────────────────────────────
  { id:"CY2501", q:"Q1 2025", year:2025, quarter:1, start:"2025-01-10", deadline:"2025-03-31", r1:"2025-03-10", r2:"2025-03-22", status:"Closed", sent:8, submitted:8, closed:true,
    emailHistory:[
      { at:"Jan 10, 2025 09:00", type:"Review Request",    recipients:8, notes:"Initial Q1 2025 trigger — 8 stakeholders" },
      { at:"Mar 10, 2025 09:00", type:"Reminder 1",        recipients:3, notes:"3 stakeholders yet to open form" },
      { at:"Mar 22, 2025 09:00", type:"Reminder 2",        recipients:1, notes:"Final nudge — 1 outstanding" },
      { at:"Mar 28, 2025 16:00", type:"Cycle Closed",      recipients:8, notes:"Q1 2025 closed — all 8 submitted & approved" },
    ]
  },
  { id:"CY2502", q:"Q2 2025", year:2025, quarter:2, start:"2025-04-01", deadline:"2025-06-30", r1:"2025-06-10", r2:"2025-06-22", status:"Closed", sent:8, submitted:8, closed:true,
    emailHistory:[
      { at:"Apr 01, 2025 09:00", type:"Review Request",    recipients:8, notes:"Q2 2025 cycle initiated" },
      { at:"Jun 10, 2025 09:00", type:"Reminder 1",        recipients:2, notes:"2 stakeholders pending" },
      { at:"Jun 25, 2025 11:30", type:"Cycle Closed",      recipients:8, notes:"Q2 2025 closed — all 8 approved" },
    ]
  },
  { id:"CY2503", q:"Q3 2025", year:2025, quarter:3, start:"2025-07-01", deadline:"2025-09-30", r1:"2025-09-10", r2:"2025-09-22", status:"Closed", sent:10, submitted:10, closed:true,
    emailHistory:[
      { at:"Jul 01, 2025 09:00", type:"Review Request",    recipients:10, notes:"Q3 2025 — Aniket T now scoped across 2 clients" },
      { at:"Sep 10, 2025 09:00", type:"Reminder 1",        recipients:4,  notes:"4 stakeholders yet to submit" },
      { at:"Sep 22, 2025 09:00", type:"Reminder 2",        recipients:1,  notes:"1 stakeholder outstanding — Mark Stevens" },
      { at:"Sep 29, 2025 14:00", type:"Cycle Closed",      recipients:10, notes:"Q3 2025 closed — all 10 approved" },
    ]
  },
  { id:"CY2504", q:"Q4 2025", year:2025, quarter:4, start:"2025-10-01", deadline:"2025-12-31", r1:"2025-12-10", r2:"2025-12-22", status:"Closed", sent:10, submitted:10, closed:true,
    emailHistory:[
      { at:"Oct 01, 2025 09:00", type:"Review Request",    recipients:10, notes:"Q4 2025 cycle triggered" },
      { at:"Dec 10, 2025 09:00", type:"Reminder 1",        recipients:3,  notes:"3 stakeholders pending at R1" },
      { at:"Dec 22, 2025 09:00", type:"Reminder 2",        recipients:1,  notes:"Kavya Krishnan — final reminder" },
      { at:"Dec 30, 2025 17:00", type:"Cycle Closed",      recipients:10, notes:"Q4 2025 closed — all 10 submitted & approved" },
    ]
  },
  // ── 2026 Current / Upcoming ───────────────────────────────────────────────
  { id:"CY001",  q:"Q1 2026", year:2026, quarter:1, start:"2026-01-15", deadline:"2026-03-31", r1:"2026-03-15", r2:"2026-03-25", status:"Active", sent:10, submitted:3, closed:false,
    emailHistory:[
      { at:"Jan 15, 2026 09:00", type:"Review Request",    recipients:10, notes:"Initial Q1 2026 trigger" },
      { at:"Mar 15, 2026 09:00", type:"Reminder 1",        recipients:7,  notes:"Sent to 7 pending stakeholders" },
      { at:"Mar 06, 2026 14:22", type:"Submission Confirm",recipients:1,  notes:"Prashant G review confirmed" },
    ]
  },
  { id:"CY002",  q:"Q2 2026", year:2026, quarter:2, start:"2026-04-01", deadline:"2026-06-30", r1:"2026-06-15", r2:"2026-06-25", status:"Scheduled", sent:0, submitted:0, closed:false, emailHistory:[] },
  { id:"CY003",  q:"Q3 2026", year:2026, quarter:3, start:"2026-07-01", deadline:"2026-09-30", r1:"2026-09-15", r2:"2026-09-25", status:"Scheduled", sent:0, submitted:0, closed:false, emailHistory:[] },
  { id:"CY004",  q:"Q4 2026", year:2026, quarter:4, start:"2026-10-01", deadline:"2026-12-31", r1:"2026-12-15", r2:"2026-12-25", status:"Scheduled", sent:0, submitted:0, closed:false, emailHistory:[] },
];

// ── Quarter master definition — single source of truth ────────────────────────
const QUARTER_DEF = {
  1: { label:"Q1 (Jan–Mar)", start:"01-01", end:"03-31", months:"Jan–Mar" },
  2: { label:"Q2 (Apr–Jun)", start:"04-01", end:"06-30", months:"Apr–Jun" },
  3: { label:"Q3 (Jul–Sep)", start:"07-01", end:"09-30", months:"Jul–Sep" },
  4: { label:"Q4 (Oct–Dec)", start:"10-01", end:"12-31", months:"Oct–Dec" },
};

const NewCycleModal = ({ onAdd, onClose, existing }) => {
  const [f,        setF]        = useState({ year:2027, quarter:"", start:"", deadline:"", reminders:["",""] });
  const [touched,  setTouched]  = useState(false);
  const upd = (k, v) => setF(p => ({ ...p, [k]:v }));

  const yr    = parseInt(f.year);
  const usedQ = existing.filter(c => c.year === yr).map(c => c.quarter);

  // When year changes — reset everything
  const handleYearChange = (v) => setF({ year:v, quarter:"", start:"", deadline:"", reminders:["",""] });

  // When quarter is selected — AUTO-POPULATE start and deadline
  const handleQuarterChange = (v) => {
    if (!v) { upd("quarter", ""); return; }
    const q   = parseInt(v);
    const def = QUARTER_DEF[q];
    setF(p => ({ ...p, quarter:v, start:`${yr}-${def.start}`, deadline:`${yr}-${def.end}`, reminders:["",""] }));
  };

  // ── Dynamic reminder handlers ────────────────────────────────────────────
  const addReminder    = () => setF(p => ({ ...p, reminders:[...p.reminders, ""] }));
  const removeReminder = (i) => setF(p => ({ ...p, reminders:p.reminders.filter((_,j) => j!==i) }));
  const updReminder    = (i, v) => setF(p => ({ ...p, reminders:p.reminders.map((r,j) => j===i ? v : r) }));

  // ── Validation ───────────────────────────────────────────────────────────
  const getErrors = () => {
    const errs = [];
    if (!f.quarter) { errs.push("Please select a quarter."); return errs; }
    if (!f.start)   { errs.push("Start Date is required."); return errs; }
    if (!f.deadline){ errs.push("Deadline is required."); return errs; }

    const startD    = new Date(f.start);
    const deadlineD = new Date(f.deadline);
    const q         = parseInt(f.quarter);
    const def       = QUARTER_DEF[q];

    if (startD.getFullYear() !== yr)    errs.push(`Start Date must be in ${yr} — found ${startD.getFullYear()}.`);
    if (deadlineD.getFullYear() !== yr) errs.push(`Deadline must be in ${yr} — found ${deadlineD.getFullYear()}.`);
    if (deadlineD <= startD)            errs.push("Deadline must be after Start Date.");

    const qStartBound = new Date(`${yr}-${def.start}`);
    const qEndBound   = new Date(`${yr}-${def.end}`);
    if (startD    < qStartBound || startD    > qEndBound) errs.push(`Start Date must fall within ${def.months} ${yr}.`);
    if (deadlineD < qStartBound || deadlineD > qEndBound) errs.push(`Deadline must fall within ${def.months} ${yr}.`);

    // Validate each filled reminder — each must be > start, < deadline, and > previous filled reminder
    let lastFilledD = startD;
    let lastFilledIdx = -1;
    f.reminders.forEach((r, i) => {
      if (!r) return;
      const rD = new Date(r);
      if (rD <= startD)    errs.push(`Reminder ${i+1} must be after Start Date.`);
      if (rD >= deadlineD) errs.push(`Reminder ${i+1} must be before Deadline.`);
      if (lastFilledIdx >= 0 && rD <= lastFilledD) errs.push(`Reminder ${i+1} must be after Reminder ${lastFilledIdx+1}.`);
      lastFilledD   = rD;
      lastFilledIdx = i;
    });

    return errs;
  };

  const errors  = getErrors();
  const isValid = errors.length === 0;

  const submit = () => {
    setTouched(true);
    if (!isValid) return;
    const q   = parseInt(f.quarter);
    const filled = f.reminders.filter(r => !!r);
    onAdd({
      id: "CY"+uid(),
      q: `Q${q} ${yr}`,
      year: yr, quarter: q,
      start: f.start, deadline: f.deadline,
      r1: filled[0]||"", r2: filled[1]||"",
      reminders: filled,
      status: "Draft", sent: 0, submitted: 0, closed: false, emailHistory: []
    });
  };

  const selDef = f.quarter ? QUARTER_DEF[parseInt(f.quarter)] : null;

  return (
    <div className="modal-overlay" onClick={e => { if (e.target===e.currentTarget) onClose(); }}>
      <div className="modal">
        {/* Header */}
        <div style={{ padding:"22px 28px", borderBottom:"1px solid #F1F5F9", display:"flex", justifyContent:"space-between", alignItems:"center",
          background:"linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius:"14px 14px 0 0" }}>
          <div>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:17, color:"#fff" }}>Create New Cycle</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,.55)", marginTop:2 }}>Select year & quarter — dates auto-fill instantly</div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.15)", border:"none", borderRadius:8, color:"#fff", padding:"5px 11px", fontSize:18, cursor:"pointer" }}>&#215;</button>
        </div>

        <div style={{ padding:"22px 28px", display:"flex", flexDirection:"column", gap:14 }}>

          {/* Year + Quarter */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <FieldRow label="Year">
              <input className="inp" type="number" value={f.year}
                onChange={e => handleYearChange(e.target.value)} min={2025} max={2035} />
            </FieldRow>
            <FieldRow label="Quarter *">
              <select className="inp" value={f.quarter} onChange={e => handleQuarterChange(e.target.value)}>
                <option value="">— Select quarter —</option>
                {[1,2,3,4].map(q => {
                  const taken = usedQ.includes(q);
                  return (
                    <option key={q} value={q} disabled={taken}>
                      {QUARTER_DEF[q].label}{taken ? " · exists" : ""}
                    </option>
                  );
                })}
              </select>
            </FieldRow>
          </div>

          {/* Auto-fill confirmation pill */}
          {selDef && f.start && (
            <div style={{ background:"#EFF6FF", border:"1px solid #BFDBFE", borderRadius:8,
              padding:"10px 14px", fontSize:12, color:"#1E40AF", display:"flex", alignItems:"center", gap:8 }}>
              <span>📅</span>
              <span>Auto-set: <strong>{f.start}</strong> to <strong>{f.deadline}</strong>
                <span style={{ marginLeft:8, opacity:.65 }}>({selDef.months} {yr})</span>
              </span>
              <span style={{ marginLeft:"auto", fontSize:11, color:"#60A5FA" }}>Adjustable below</span>
            </div>
          )}

          {/* Start + Deadline */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <FieldRow label="Start Date *">
              <input className="inp" type="date" value={f.start} onChange={e => upd("start",e.target.value)} />
            </FieldRow>
            <FieldRow label="Deadline *">
              <input className="inp" type="date" value={f.deadline} onChange={e => upd("deadline",e.target.value)} />
            </FieldRow>
          </div>

          {/* Dynamic Reminders */}
          <div>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
              <label style={{ fontSize:12, fontWeight:600, color:"#475569", textTransform:"uppercase", letterSpacing:0.4 }}>
                Reminders
                <span style={{ marginLeft:6, fontSize:11, color:"#94A3B8", fontWeight:400, textTransform:"none" }}>
                  ({f.reminders.filter(r=>r).length} set · optional)
                </span>
              </label>
              <button onClick={addReminder} style={{
                background:"#FFF5F0", border:"1.5px solid #FED7AA", borderRadius:8,
                color:"#E8520A", fontSize:11, fontWeight:700, padding:"4px 10px", cursor:"pointer",
                display:"flex", alignItems:"center", gap:4 }}>
                &#43; Add Reminder
              </button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {f.reminders.map((r, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ width:22, height:22, borderRadius:"50%", background: r ? "#E8520A" : "#F1F5F9",
                    color: r ? "#fff" : "#94A3B8", display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:10, fontWeight:700, flexShrink:0 }}>R{i+1}</span>
                  <input className="inp" type="date" value={r} onChange={e => updReminder(i, e.target.value)}
                    style={{ flex:1, borderColor: r ? "#FED7AA" : "" }} />
                  {f.reminders.length > 1 && (
                    <button onClick={() => removeReminder(i)} style={{
                      background:"none", border:"1.5px solid #FCA5A5", borderRadius:6,
                      color:"#EF4444", width:26, height:26, cursor:"pointer", fontSize:14, fontWeight:700,
                      display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>&#215;</button>
                  )}
                </div>
              ))}
            </div>
            {f.reminders.length === 0 && (
              <div style={{ fontSize:12, color:"#94A3B8", textAlign:"center", padding:"8px 0" }}>
                No reminders added. Click "+ Add Reminder" to schedule automated nudges.
              </div>
            )}
          </div>

          {/* Info banner */}
          <div style={{ background:"#F0FDF4", border:"1px solid #BBF7D0", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#166534" }}>
            Cycle saves as <strong>Draft</strong>. Activate only after the quarter start date — early activation is blocked.
          </div>

          {/* Validation errors */}
          {touched && errors.length > 0 && (
            <div style={{ background:"#FEF2F2", border:"1px solid #FECACA", borderRadius:8, padding:"10px 14px" }}>
              {errors.map((e,i) => (
                <div key={i} style={{ fontSize:12, color:"#EF4444", display:"flex", alignItems:"flex-start", gap:6,
                  marginBottom: i < errors.length-1 ? 4 : 0 }}>
                  <span style={{ flexShrink:0, marginTop:1 }}>&#9679;</span> {e}
                </div>
              ))}
            </div>
          )}
          {touched && isValid && (
            <div style={{ background:"#F0FDF4", border:"1px solid #BBF7D0", borderRadius:8, padding:"8px 14px", fontSize:12, color:"#166534" }}>
              ✓ All fields valid — ready to create.
            </div>
          )}
        </div>

        <div style={{ padding:"0 28px 24px", display:"flex", gap:10 }}>
          <button className="btn-primary" style={{ flex:1, justifyContent:"center", fontSize:14 }} onClick={submit}>
            Create Cycle
          </button>
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

const Scheduler = ({ employees, cycles, setCycles, topBarProps }) => {
  const allYears    = [...new Set(cycles.map(c => c.year))].sort().reverse();
  const [selYear,   setSelYear]   = useState(2026);
  const [showNew,   setShowNew]   = useState(false);
  const [editId,    setEditId]    = useState(null);
  const [expanded,  setExpanded]  = useState({});
  const [histOpen,  setHistOpen]  = useState({});
  const [toast,     setToast]     = useState("");
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2400); };

  const togExp  = id => setExpanded(p => ({ ...p, [id]:!p[id] }));
  const togHist = id => setHistOpen(p => ({ ...p, [id]:!p[id] }));
  const updCyc    = (id, fld, v) => setCycles(p => p.map(c => c.id===id ? { ...c, [fld]:v } : c));
  const closeCyc  = id => { setCycles(p => p.map(c => c.id===id ? { ...c, status:"Closed", closed:true } : c)); showToast("Cycle closed"); };

  const activateCyc = id => {
    const today = new Date(); today.setHours(0,0,0,0);

    // Guard 1: only one Active cycle allowed across all years at any time
    const alreadyActive = cycles.find(c => c.status === "Active");
    if (alreadyActive && alreadyActive.id !== id) {
      showToast("Close " + alreadyActive.q + " first — only one Active cycle is allowed at a time");
      return;
    }
    // Guard 2: cannot activate before the cycle's start date
    const cyc = cycles.find(c => c.id === id);
    if (cyc && cyc.start) {
      const startD = new Date(cyc.start); startD.setHours(0,0,0,0);
      if (today < startD) {
        const diff = Math.ceil((startD - today) / (1000*60*60*24));
        showToast("Cannot activate " + cyc.q + " yet — starts in " + diff + " day" + (diff===1?"":"s") + " (" + cyc.start + ")");
        return;
      }
    }
    setCycles(p => p.map(c => c.id===id ? { ...c, status:"Active" } : c));
    showToast("Cycle activated — " + (cyc ? cyc.q : ""));
  };

  // Returns null if cycle can be activated, or a short reason string if blocked
  const getActivateBlock = (c) => {
    const today = new Date(); today.setHours(0,0,0,0);
    const alreadyActive = cycles.find(x => x.status === "Active");
    if (alreadyActive && alreadyActive.id !== c.id)
      return "Close " + alreadyActive.q + " first";
    if (c.start) {
      const startD = new Date(c.start); startD.setHours(0,0,0,0);
      if (today < startD) {
        const diff = Math.ceil((startD - today) / (1000*60*60*24));
        return "Starts in " + diff + " day" + (diff===1?"":"s");
      }
    }
    return null; // no block
  };

  const addCycle = nc => {
    setCycles(p => [...p, nc]);
    setSelYear(nc.year);
    setShowNew(false);
    showToast("Cycle created — now viewing " + nc.year);
  };

  const scopeEmps   = employees.filter(e => e.allocations.length > 0);
  const yearCycles  = cycles.filter(c => c.year === selYear).sort((a,b) => a.quarter - b.quarter);

  // ── Derive year label from actual cycle data — no hardcoded years ──────────
  // "CURRENT" = the year that contains at least one Active cycle
  // "CLOSED"  = every cycle in that year is Closed
  // "UPCOMING"= year has cycles but none Active and none Closed yet
  // (no label) = newly created year with only Draft cycles
  const getYearLabel = (y) => {
    const yCycles = cycles.filter(c => c.year === y);
    if (yCycles.length === 0) return null;
    const hasActive = yCycles.some(c => c.status === "Active");
    const allClosed = yCycles.every(c => c.closed);
    if (hasActive)  return { text:"CURRENT",  bg:"#10B981" };
    if (allClosed)  return { text:"CLOSED",   bg:"#94A3B8" };
    const hasAnyScheduled = yCycles.some(c => c.status === "Scheduled");
    if (hasAnyScheduled) return { text:"UPCOMING", bg:"#6366F1" };
    return null; // Draft-only years get no badge
  };

  // Summary stats for selected year (for closed years)
  const closedYear  = yearCycles.every(c => c.closed);
  const yearStats   = {
    totalSent:      yearCycles.reduce((s,c) => s + c.sent, 0),
    totalSubmitted: yearCycles.reduce((s,c) => s + c.submitted, 0),
    totalEmails:    yearCycles.reduce((s,c) => s + c.emailHistory.length, 0),
  };

  return (
    <div className="fade-in">
      <TopBar title="Cycle Scheduler" subtitle="Configure and manage quarterly review cycles with auto-trigger" {...topBarProps} />

      {/* ── Year selector + action ── */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        <span style={{ fontSize:12, fontWeight:600, color:"#64748B" }}>Year:</span>
        {allYears.map(y => {
          const lbl = getYearLabel(y);
          return (
            <button key={y} className={`tab${selYear===y?" active":""}`} onClick={() => { setSelYear(y); setEditId(null); }}>
              {y}
              {lbl && (
                <span style={{ marginLeft:5, fontSize:9, background: selYear===y ? "rgba(255,255,255,.3)" : lbl.bg,
                  color:"#fff", padding:"1px 6px", borderRadius:100, fontWeight:700 }}>
                  {lbl.text}
                </span>
              )}
            </button>
          );
        })}
        <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
          {!closedYear && <button className="btn-primary" onClick={() => setShowNew(true)}>+ Create New Cycle</button>}
          {closedYear && (
            <div style={{ display:"flex", gap:8 }}>
              <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Year PDF export for " + selYear + " — download would begin in production")}>📥 Export Year PDF</button>
              <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Year Excel export for " + selYear + " — download would begin in production")}>📊 Export Year Excel</button>
            </div>
          )}
        </div>
      </div>

      {/* ── Closed year summary bar ── */}
      {closedYear && (
        <div style={{ background:"#F8FAFC", border:"1.5px solid #E2E8F0", borderRadius:12, padding:"14px 20px", marginBottom:18,
          display:"flex", gap:24, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#64748B" }}>📁 {selYear} — Full Year Summary</div>
          <div style={{ display:"flex", gap:20 }}>
            {[
              { l:"Cycles Run",  v:yearCycles.length,       c:"#0D1B2A" },
              { l:"Total Sent",  v:yearStats.totalSent,     c:"#3B82F6" },
              { l:"Submitted",   v:yearStats.totalSubmitted,c:"#10B981" },
              { l:"Emails Sent", v:yearStats.totalEmails,   c:"#8B5CF6" },
            ].map(s => (
              <div key={s.l} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:20, color:s.c }}>{s.v}</div>
                <div style={{ fontSize:10, color:"#94A3B8", fontWeight:600, textTransform:"uppercase", letterSpacing:0.5 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Cycle cards ── */}
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {yearCycles.map(c => {
          const isEd   = editId === c.id && !c.closed;
          const isExp  = expanded[c.id];
          const isHist = histOpen[c.id];
          const headerBg = c.status==="Active" ? "#E8520A" : c.closed ? "#64748B" : "#F1F5F9";
          const headerFg = (c.status==="Active" || c.closed) ? "#fff" : "#94A3B8";
          const completionPct = c.sent > 0 ? Math.round((c.submitted/c.sent)*100) : 0;

          return (
            <div key={c.id} className="card" style={{
              border: c.status==="Active" ? "2px solid rgba(232,82,10,.22)" : c.closed ? "1.5px solid #E2E8F0" : "1.5px solid #E2E8F0",
              overflow:"hidden", opacity: c.closed ? 0.92 : 1 }}>

              <div style={{ padding:"20px 24px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:16 }}>
                  {/* Quarter badge */}
                  <div style={{ width:56, height:56, borderRadius:12, flexShrink:0, background:headerBg, color:headerFg,
                    display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
                    fontFamily:"'Sora',sans-serif", fontWeight:800 }}>
                    <div style={{ fontSize:13 }}>{c.q.split(" ")[0]}</div>
                    <div style={{ fontSize:10, opacity:0.75 }}>{c.year}</div>
                  </div>

                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:6 }}>
                      <span style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#0D1B2A" }}>{c.q}</span>
                      <Badge status={c.status} />
                      {c.status==="Active" && <span style={{ fontSize:11, color:"#E8520A", background:"#FFF5F0", padding:"2px 8px", borderRadius:100, fontWeight:600 }}>{c.sent - c.submitted} pending · {c.submitted} submitted</span>}
                      {c.closed && c.sent > 0 && (
                        <span style={{ fontSize:11, color:"#10B981", background:"#F0FDF4", padding:"2px 8px", borderRadius:100, fontWeight:600 }}>
                          {completionPct}% completion · {c.submitted}/{c.sent} submitted
                        </span>
                      )}
                    </div>

                    {/* Dates row */}
                    {isEd ? (
                      <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                        {[["start","Start"],["deadline","Deadline"],["r1","Reminder 1"],["r2","Reminder 2"]].map(([fld,lbl]) => (
                          <div key={fld}>
                            <label style={{ fontSize:10, color:"#94A3B8", fontWeight:600, display:"block", marginBottom:3, textTransform:"uppercase" }}>{lbl}</label>
                            <input type="date" value={c[fld]} onChange={e => updCyc(c.id,fld,e.target.value)} style={{ fontSize:12, padding:"5px 9px", width:"auto" }} />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ display:"flex", gap:20, fontSize:12, color:"#64748B", flexWrap:"wrap" }}>
                        <span>Start: <strong style={{ color:"#0D1B2A" }}>{c.start}</strong></span>
                        <span>Deadline: <strong style={{ color:"#0D1B2A" }}>{c.deadline}</strong></span>
                        {c.r1 && <span>R1: <strong style={{ color:"#0D1B2A" }}>{c.r1}</strong></span>}
                        {c.r2 && <span>R2: <strong style={{ color:"#0D1B2A" }}>{c.r2}</strong></span>}
                      </div>
                    )}
                  </div>

                  {/* Progress counter for active/closed */}
                  {(c.status==="Active" || (c.closed && c.sent > 0)) && (
                    <div style={{ textAlign:"right", flexShrink:0, marginRight:8 }}>
                      <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:22, color:"#0D1B2A" }}>{c.submitted}/{c.sent}</div>
                      <div style={{ fontSize:11, color:"#64748B" }}>submitted</div>
                      <div className="progress-bar" style={{ marginTop:6, width:100 }}>
                        <div className="progress-fill" style={{ width:`${completionPct}%`, background: c.closed ? "#10B981" : "#E8520A" }} />
                      </div>
                    </div>
                  )}

                  {/* Action buttons — suppressed for closed cycles */}
                  {!c.closed && (
                    <div style={{ display:"flex", gap:6, flexShrink:0, flexWrap:"wrap" }}>
                      {isEd ? (
                        <>
                          <button className="btn-primary" style={{ fontSize:12 }} onClick={() => { setEditId(null); showToast("Cycle saved"); }}>Save</button>
                          <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => setEditId(null)}>Cancel</button>
                        </>
                      ) : (
                        <button className="btn-secondary" style={{ fontSize:12 }} onClick={() => setEditId(c.id)}>Edit Dates</button>
                      )}
                      {c.status==="Active"    && !isEd && <button className="btn-primary"  style={{ fontSize:12 }} onClick={() => showToast("Reminders sent to " + (c.sent - c.submitted) + " pending stakeholders for " + c.q)}>Send Reminders</button>}
                      {(c.status==="Scheduled" || c.status==="Draft") && !isEd && (() => {
                        const block = getActivateBlock(c);
                        return block ? (
                          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                            <button className="btn-ghost" style={{ fontSize:12, opacity:0.45, cursor:"not-allowed", border:"1.5px dashed #CBD5E1", color:"#94A3B8" }} disabled>Activate</button>
                            <span style={{ fontSize:9, color:"#EF4444", fontWeight:600, textAlign:"center", maxWidth:90, lineHeight:1.3 }}>{block}</span>
                          </div>
                        ) : (
                          <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => activateCyc(c.id)}>Activate</button>
                        );
                      })()}
                      {c.status==="Active"    && !isEd && <button className="btn-danger"   style={{ fontSize:12 }} onClick={() => closeCyc(c.id)}>Close Cycle</button>}
                    </div>
                  )}

                  {c.closed && (
                    <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                      <button className="btn-ghost" style={{ fontSize:11 }} onClick={() => showToast(c.q + " report — PDF download would begin in production")}>📄 View Report</button>
                    </div>
                  )}
                </div>
              </div>

              {/* Expand tabs */}
              <div style={{ borderTop:"1px solid #F1F5F9", display:"flex" }}>
                <button onClick={() => togExp(c.id)} style={{ flex:1, padding:"10px 20px", background:"#FAFBFF", border:"none", cursor:"pointer",
                  fontSize:12, fontWeight:600, color:"#475569", display:"flex", alignItems:"center", gap:6, borderRight:"1px solid #F1F5F9" }}>
                  Employees in Scope ({scopeEmps.length}) {isExp ? "▲" : "▼"}
                </button>
                <button onClick={() => togHist(c.id)} style={{ flex:1, padding:"10px 20px", background:"#FAFBFF", border:"none", cursor:"pointer",
                  fontSize:12, fontWeight:600, color:"#475569", display:"flex", alignItems:"center", gap:6 }}>
                  Email Trigger History ({c.emailHistory.length}) {isHist ? "▲" : "▼"}
                </button>
              </div>

              {isExp && (
                <div className="slide-down" style={{ borderTop:"1px solid #F1F5F9", padding:"16px 20px", background:"#FAFBFF" }}>
                  <div style={{ fontSize:12, color:"#64748B", marginBottom:12, fontWeight:600 }}>Employees included in {c.q}</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                    {scopeEmps.map((e, i) => (
                      <div key={i} style={{ display:"flex", alignItems:"center", gap:7, background:"#fff", border:"1.5px solid #E2E8F0", borderRadius:9, padding:"7px 12px" }}>
                        <Avatar name={e.name} size={24} />
                        <div>
                          <div style={{ fontSize:12, fontWeight:600, color:"#1E293B" }}>{e.name}</div>
                          <div style={{ fontSize:10, color:"#94A3B8" }}>{e.allocations.map(a => a.clientName.split(" ")[0]).join(", ")}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {isHist && (
                <div className="slide-down" style={{ borderTop:"1px solid #F1F5F9", padding:"16px 20px", background:"#FAFBFF" }}>
                  <div style={{ fontSize:12, color:"#64748B", marginBottom:12, fontWeight:600 }}>Email log for {c.q}</div>
                  {c.emailHistory.length === 0 ? (
                    <div style={{ fontSize:13, color:"#94A3B8", fontStyle:"italic" }}>No emails triggered yet.</div>
                  ) : (
                    <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                      {c.emailHistory.map((h, i) => (
                        <div key={i} style={{ display:"flex", alignItems:"center", gap:14, background:"#fff", border:"1px solid #E2E8F0", borderRadius:9, padding:"10px 14px" }}>
                          <div style={{ width:8, height:8, borderRadius:"50%", background: h.type==="Cycle Closed" ? "#64748B" : "#10B981", flexShrink:0 }} />
                          <div style={{ flex:1 }}>
                            <div style={{ fontSize:13, fontWeight:600, color:"#1E293B" }}>{h.type}</div>
                            <div style={{ fontSize:11, color:"#94A3B8", marginTop:1 }}>{h.notes}</div>
                          </div>
                          <div style={{ textAlign:"right", flexShrink:0 }}>
                            <div style={{ fontSize:12, fontWeight:600, color:"#475569" }}>{h.recipients} recipients</div>
                            <div style={{ fontSize:11, color:"#94A3B8" }}>{h.at}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showNew && <NewCycleModal onAdd={addCycle} onClose={() => setShowNew(false)} existing={cycles} />}
      {toast && <Toast msg={toast} />}
    </div>
  );
};

// ─── Employee Database ────────────────────────────────────────────────────────

const EMP_DB_INIT = [
  { id:"E1", code:"DZIND106", name:"Prasanth M", dob:"1990-04-12", gender:"Male", bloodGroup:"B+", nationality:"Indian",
    aadhaar:"2345 6789 0123", pan:"ABCPM1234D", passport:{ no:"P1234567", expiry:"2030-04-11", country:"India" },
    primaryPhone:"9876543210", secondaryPhone:"", officialEmail:"prasanth.m@dolluz.com", personalEmail:"prasanth90@gmail.com",
    currentAddr:{ line1:"14, Anna Nagar West", line2:"", city:"Chennai", state:"Tamil Nadu", pin:"600040" },
    permanentAddr:{ line1:"14, Anna Nagar West", line2:"", city:"Chennai", state:"Tamil Nadu", pin:"600040" },
    emergency:{ name:"Meena M", relation:"Spouse", phone:"9876500001", email:"meena.m@gmail.com" },
    designation:"Medical Coder", department:"Healthcare", joinDate:"2021-06-01", status:"Active", reportingManager:"Arjun K",
    education:[{ degree:"B.Sc Biochemistry", institution:"Madras University", year:"2011", grade:"72%", specialization:"Biochemistry" }],
    workHistory:[{ company:"Apollo Hospitals", role:"Coder Trainee", from:"2011-07", to:"2021-05", reason:"Better opportunity", ctc:"480" }],
    skills:["ICD-10","CPT","Medical Billing","MS Excel"], resumeFile:"Prasanth_CV.pdf", notes:"Top performer Q3/Q4 2025", ctc:1977 },

  { id:"E2", code:"DZIND132", name:"Janani R", dob:"1994-08-22", gender:"Female", bloodGroup:"O+", nationality:"Indian",
    aadhaar:"3456 7890 1234", pan:"BCPJR5678E", passport:{ no:"", expiry:"", country:"" },
    primaryPhone:"9865432109", secondaryPhone:"044-24512345", officialEmail:"janani.r@dolluz.com", personalEmail:"janani94@yahoo.com",
    currentAddr:{ line1:"22, T. Nagar", line2:"Pondy Bazaar", city:"Chennai", state:"Tamil Nadu", pin:"600017" },
    permanentAddr:{ line1:"5, Main Street", line2:"", city:"Trichy", state:"Tamil Nadu", pin:"620001" },
    emergency:{ name:"Rajan R", relation:"Father", phone:"9845001122", email:"" },
    designation:"Medical Biller", department:"Healthcare", joinDate:"2022-03-15", status:"Active", reportingManager:"Arjun K",
    education:[{ degree:"B.Com", institution:"Stella Maris College", year:"2015", grade:"78%", specialization:"Commerce" }],
    workHistory:[{ company:"Fortis Billing Hub", role:"Billing Executive", from:"2015-06", to:"2022-02", reason:"Growth", ctc:"320" }],
    skills:["Medical Billing","AR Management","Insurance Claims","Tally"], resumeFile:"Janani_CV.pdf", notes:"", ctc:880 },

  { id:"E3", code:"DZIND116", name:"Prashant G", dob:"1992-11-05", gender:"Male", bloodGroup:"A+", nationality:"Indian",
    aadhaar:"4567 8901 2345", pan:"CDGPG2345F", passport:{ no:"P7654321", expiry:"2028-11-04", country:"India" },
    primaryPhone:"9754321098", secondaryPhone:"", officialEmail:"prashant.g@dolluz.com", personalEmail:"prashant.g92@gmail.com",
    currentAddr:{ line1:"Block B-4, Hiranandani", line2:"Powai", city:"Mumbai", state:"Maharashtra", pin:"400076" },
    permanentAddr:{ line1:"Plot 7, Sector 12", line2:"", city:"Navi Mumbai", state:"Maharashtra", pin:"400614" },
    emergency:{ name:"Geeta G", relation:"Mother", phone:"9876500022", email:"" },
    designation:"Full Stack Developer", department:"Engineering", joinDate:"2020-09-01", status:"Active", reportingManager:"Vijay S",
    education:[
      { degree:"B.E Computer Science", institution:"VJTI Mumbai", year:"2014", grade:"8.2 CGPA", specialization:"CS" },
      { degree:"M.Tech Software Engineering", institution:"IIT Bombay", year:"2016", grade:"8.7 CGPA", specialization:"Software Engg" }
    ],
    workHistory:[
      { company:"Infosys Ltd", role:"Systems Engineer", from:"2016-08", to:"2019-10", reason:"Startup opportunity", ctc:"850" },
      { company:"FinTech Startup", role:"Senior Dev", from:"2019-11", to:"2020-08", reason:"Client project move", ctc:"1400" }
    ],
    skills:["React","Node.js","PostgreSQL","AWS","Docker"], resumeFile:"Prashant_CV.pdf", notes:"Verizon lead dev", ctc:1812 },

  { id:"E4", code:"DZIND119", name:"Ratna G", dob:"1993-03-17", gender:"Female", bloodGroup:"B-", nationality:"Indian",
    aadhaar:"5678 9012 3456", pan:"EFGRG3456G", passport:{ no:"", expiry:"", country:"" },
    primaryPhone:"9643210987", secondaryPhone:"", officialEmail:"ratna.g@dolluz.com", personalEmail:"ratna.g93@gmail.com",
    currentAddr:{ line1:"Apt 301, Prestige Ferns", line2:"", city:"Bengaluru", state:"Karnataka", pin:"560068" },
    permanentAddr:{ line1:"12, MG Road", line2:"", city:"Mysuru", state:"Karnataka", pin:"570001" },
    emergency:{ name:"Gopal R", relation:"Husband", phone:"9743200001", email:"gopal.r@gmail.com" },
    designation:"QA Engineer", department:"Engineering", joinDate:"2021-01-10", status:"Active", reportingManager:"Vijay S",
    education:[{ degree:"B.E Electronics", institution:"BMS College Bengaluru", year:"2015", grade:"71%", specialization:"ECE" }],
    workHistory:[{ company:"Wipro Technologies", role:"QA Analyst", from:"2015-07", to:"2020-12", reason:"Better role", ctc:"750" }],
    skills:["Selenium","JIRA","Postman","Manual Testing","SQL"], resumeFile:"Ratna_CV.pdf", notes:"", ctc:1820 },

  { id:"E5", code:"DZIND136", name:"Rajasekar S", dob:"1996-07-08", gender:"Male", bloodGroup:"O-", nationality:"Indian",
    aadhaar:"6789 0123 4567", pan:"FGHRS4567H", passport:{ no:"", expiry:"", country:"" },
    primaryPhone:"9532109876", secondaryPhone:"", officialEmail:"rajasekar.s@dolluz.com", personalEmail:"raja.s96@gmail.com",
    currentAddr:{ line1:"18, Velachery Main Road", line2:"", city:"Chennai", state:"Tamil Nadu", pin:"600042" },
    permanentAddr:{ line1:"18, Velachery Main Road", line2:"", city:"Chennai", state:"Tamil Nadu", pin:"600042" },
    emergency:{ name:"Saroja S", relation:"Mother", phone:"9865400001", email:"" },
    designation:"Backend Developer", department:"Engineering", joinDate:"2022-07-04", status:"Active", reportingManager:"Vijay S",
    education:[{ degree:"B.Tech IT", institution:"SRM University", year:"2018", grade:"8.0 CGPA", specialization:"IT" }],
    workHistory:[{ company:"TCS", role:"Associate", from:"2018-08", to:"2022-06", reason:"Growth & salary", ctc:"450" }],
    skills:["Java","Spring Boot","MySQL","REST APIs","Git"], resumeFile:"Rajasekar_CV.pdf", notes:"", ctc:1172 },

  { id:"E6", code:"DZIND137", name:"Aniket T", dob:"1995-12-01", gender:"Male", bloodGroup:"AB+", nationality:"Indian",
    aadhaar:"7890 1234 5678", pan:"GHIAT5678I", passport:{ no:"P2345678", expiry:"2029-12-01", country:"India" },
    primaryPhone:"9421098765", secondaryPhone:"", officialEmail:"aniket.t@dolluz.com", personalEmail:"aniket.t95@gmail.com",
    currentAddr:{ line1:"Flat 12B, Raheja Towers", line2:"Bandra West", city:"Mumbai", state:"Maharashtra", pin:"400050" },
    permanentAddr:{ line1:"4, Shivaji Nagar", line2:"", city:"Pune", state:"Maharashtra", pin:"411005" },
    emergency:{ name:"Tara T", relation:"Sister", phone:"9823400001", email:"tara.t@gmail.com" },
    designation:"Frontend Developer", department:"Engineering", joinDate:"2023-02-20", status:"Active", reportingManager:"Vijay S",
    education:[{ degree:"B.E Computer Science", institution:"Pune University", year:"2017", grade:"7.8 CGPA", specialization:"CS" }],
    workHistory:[{ company:"Accenture", role:"Associate Frontend Dev", from:"2017-10", to:"2023-01", reason:"Better project", ctc:"750" }],
    skills:["React","TypeScript","CSS3","Figma","Vue.js"], resumeFile:"Aniket_CV.pdf", notes:"Multi-client allocation", ctc:1172 },

  { id:"E7", code:"DZIND138", name:"Sameer K", dob:"1991-05-28", gender:"Male", bloodGroup:"A-", nationality:"Indian",
    aadhaar:"8901 2345 6789", pan:"HIJSK6789J", passport:{ no:"P3456789", expiry:"2031-05-27", country:"India" },
    primaryPhone:"9310987654", secondaryPhone:"9310987655", officialEmail:"sameer.k@dolluz.com", personalEmail:"sameer.k91@gmail.com",
    currentAddr:{ line1:"C-203, DLF Phase 4", line2:"", city:"Gurugram", state:"Haryana", pin:"122009" },
    permanentAddr:{ line1:"15, Rajouri Garden", line2:"", city:"New Delhi", state:"Delhi", pin:"110027" },
    emergency:{ name:"Kamala K", relation:"Spouse", phone:"9310000011", email:"kamala.k@gmail.com" },
    designation:"Data Analyst", department:"Analytics", joinDate:"2020-11-01", status:"Active", reportingManager:"Vijay S",
    education:[
      { degree:"B.Sc Statistics", institution:"Delhi University", year:"2013", grade:"74%", specialization:"Statistics" },
      { degree:"MBA Analytics", institution:"IIMB", year:"2015", grade:"3.8/4", specialization:"Business Analytics" }
    ],
    workHistory:[{ company:"Cognizant", role:"Business Analyst", from:"2015-07", to:"2020-10", reason:"Domain switch", ctc:"900" }],
    skills:["Python","Tableau","Power BI","SQL","R","Excel"], resumeFile:"Sameer_CV.pdf", notes:"Highest hike recipient", ctc:1172 },

  { id:"E8", code:"DZIND109", name:"Rajesh T", dob:"1989-09-15", gender:"Male", bloodGroup:"B+", nationality:"Indian",
    aadhaar:"9012 3456 7890", pan:"IJKRT7890K", passport:{ no:"", expiry:"", country:"" },
    primaryPhone:"9209876543", secondaryPhone:"044-28001234", officialEmail:"rajesh.t@dolluz.com", personalEmail:"rajesh.t89@gmail.com",
    currentAddr:{ line1:"Plot 22, Adyar", line2:"", city:"Chennai", state:"Tamil Nadu", pin:"600020" },
    permanentAddr:{ line1:"Plot 22, Adyar", line2:"", city:"Chennai", state:"Tamil Nadu", pin:"600020" },
    emergency:{ name:"Tulsi T", relation:"Spouse", phone:"9200000022", email:"" },
    designation:"Reimbursement Coordinator", department:"Healthcare", joinDate:"2019-04-01", status:"Active", reportingManager:"Arjun K",
    education:[{ degree:"B.Pharm", institution:"JSS College of Pharmacy", year:"2011", grade:"68%", specialization:"Pharmacy" }],
    workHistory:[{ company:"Max Healthcare", role:"Claims Officer", from:"2011-08", to:"2019-03", reason:"Salary growth", ctc:"680" }],
    skills:["Claims Processing","ICD Coding","EOB Analysis","MS Word"], resumeFile:"Rajesh_CV.pdf", notes:"Senior member", ctc:1200 },

  { id:"E9", code:"DZIND141", name:"Divya N", dob:"1997-02-14", gender:"Female", bloodGroup:"O+", nationality:"Indian",
    aadhaar:"0123 4567 8901", pan:"JKLND8901L", passport:{ no:"", expiry:"", country:"" },
    primaryPhone:"9198765432", secondaryPhone:"", officialEmail:"divya.n@dolluz.com", personalEmail:"divya.n97@gmail.com",
    currentAddr:{ line1:"77, Kodambakkam High Rd", line2:"", city:"Chennai", state:"Tamil Nadu", pin:"600024" },
    permanentAddr:{ line1:"77, Kodambakkam High Rd", line2:"", city:"Chennai", state:"Tamil Nadu", pin:"600024" },
    emergency:{ name:"Nair R", relation:"Father", phone:"9190000033", email:"" },
    designation:"Medical Coder", department:"Healthcare", joinDate:"2023-06-01", status:"Active", reportingManager:"Arjun K",
    education:[{ degree:"B.Sc Nursing", institution:"Madras Medical College", year:"2019", grade:"80%", specialization:"Nursing" }],
    workHistory:[],
    skills:["ICD-10","Medical Terminology","EHR Systems"], resumeFile:"Divya_CV.pdf", notes:"Recent addition — 60% allocation", ctc:950 },

  { id:"E10", code:"DZIND142", name:"Karan M", dob:"1998-06-30", gender:"Male", bloodGroup:"A+", nationality:"Indian",
    aadhaar:"1234 5678 9012", pan:"KLMKM9012M", passport:{ no:"", expiry:"", country:"" },
    primaryPhone:"9087654321", secondaryPhone:"", officialEmail:"karan.m@dolluz.com", personalEmail:"karan.m98@gmail.com",
    currentAddr:{ line1:"Hostel Block C, Powai", line2:"IIT Campus", city:"Mumbai", state:"Maharashtra", pin:"400076" },
    permanentAddr:{ line1:"8, Civil Lines", line2:"", city:"Jaipur", state:"Rajasthan", pin:"302006" },
    emergency:{ name:"Meera M", relation:"Mother", phone:"9080000044", email:"meera.m@gmail.com" },
    designation:"Backend Developer", department:"Engineering", joinDate:"2024-01-15", status:"Active", reportingManager:"Vijay S",
    education:[{ degree:"B.Tech CSE", institution:"IIT Bombay", year:"2020", grade:"8.9 CGPA", specialization:"CS" }],
    workHistory:[{ company:"Zepto", role:"Backend Intern", from:"2020-06", to:"2023-12", reason:"Full-time role", ctc:"650" }],
    skills:["Go","Kubernetes","Redis","PostgreSQL","gRPC"], resumeFile:"Karan_CV.pdf", notes:"Unallocated — needs client assignment", ctc:1100 },

  { id:"E11", code:"DZIND143", name:"Sneha P", dob:"1996-10-25", gender:"Female", bloodGroup:"AB-", nationality:"Indian",
    aadhaar:"2345 6789 0124", pan:"LMNSP0123N", passport:{ no:"P4567890", expiry:"2032-10-24", country:"India" },
    primaryPhone:"8976543210", secondaryPhone:"", officialEmail:"sneha.p@dolluz.com", personalEmail:"sneha.p96@gmail.com",
    currentAddr:{ line1:"22A, Indiranagar 100ft Road", line2:"", city:"Bengaluru", state:"Karnataka", pin:"560038" },
    permanentAddr:{ line1:"3, Gandhi Nagar", line2:"", city:"Hubli", state:"Karnataka", pin:"580020" },
    emergency:{ name:"Pradeep P", relation:"Brother", phone:"8970000055", email:"pradeep.p@gmail.com" },
    designation:"QA Engineer", department:"Engineering", joinDate:"2023-09-01", status:"Active", reportingManager:"Vijay S",
    education:[{ degree:"B.E ISE", institution:"PESIT Bengaluru", year:"2018", grade:"7.5 CGPA", specialization:"ISE" }],
    workHistory:[{ company:"Mindtree", role:"QA Engineer", from:"2018-09", to:"2023-08", reason:"Better opportunity", ctc:"650" }],
    skills:["Selenium","Appium","Cypress","API Testing","Jenkins"], resumeFile:"Sneha_CV.pdf", notes:"40% allocation — scope to expand", ctc:1050 },
];

// ─── Add Employee Modal ───────────────────────────────────────────────────────

const AddEmployeeModal = ({ onSave, onClose, existing }) => {
  const isEdit = !!existing;
  const blank  = {
    code:"", name:"", dob:"", gender:"", bloodGroup:"", nationality:"Indian",
    aadhaar:"", pan:"", passport:{ no:"", expiry:"", country:"" },
    primaryPhone:"", secondaryPhone:"", officialEmail:"", personalEmail:"",
    currentAddr:{ line1:"", line2:"", city:"", state:"", pin:"" },
    permanentAddr:{ line1:"", line2:"", city:"", state:"", pin:"" },
    emergency:{ name:"", relation:"", phone:"", email:"" },
    designation:"", department:"", joinDate:"", status:"Active", reportingManager:"",
    education:[{ degree:"", institution:"", year:"", grade:"", specialization:"" }],
    workHistory:[],
    skills:[], skillInput:"",
    resumeFile:"", notes:"", ctc:""
  };
  const [tab,     setTab]     = useState(0);
  const [f,       setF]       = useState(isEdit ? { ...existing, skillInput:"" } : blank);
  const [touched, setTouched] = useState(false);
  const [sameAddr, setSameAddr] = useState(false);
  const upd = (k, v) => setF(p => ({ ...p, [k]:v }));
  const updNested = (obj, key, v) => setF(p => ({ ...p, [obj]:{ ...p[obj], [key]:v } }));

  const TABS = ["Personal & ID", "Contact & Address", "Professional", "Education & History", "Notes & Resume"];
  const BLOOD_GROUPS = ["A+","A-","B+","B-","O+","O-","AB+","AB-"];
  const DEPARTMENTS = ["Healthcare","Engineering","Analytics","Finance","HR","Operations"];
  const STATUSES = ["Active","On Leave","Probation","Notice Period","Inactive"];

  // Education handlers
  const addEdu  = () => setF(p => ({ ...p, education:[...p.education, { degree:"", institution:"", year:"", grade:"", specialization:"" }] }));
  const updEdu  = (i,k,v) => setF(p => ({ ...p, education:p.education.map((e,j) => j===i ? { ...e, [k]:v } : e) }));
  const delEdu  = i => setF(p => ({ ...p, education:p.education.filter((_,j) => j!==i) }));

  // Work history handlers
  const addWork = () => setF(p => ({ ...p, workHistory:[...p.workHistory, { company:"", role:"", from:"", to:"", reason:"", ctc:"" }] }));
  const updWork = (i,k,v) => setF(p => ({ ...p, workHistory:p.workHistory.map((w,j) => j===i ? { ...w, [k]:v } : w) }));
  const delWork = i => setF(p => ({ ...p, workHistory:p.workHistory.filter((_,j) => j!==i) }));

  // Skills
  const addSkill = () => { const s = f.skillInput.trim(); if (!s || f.skills.includes(s)) return; setF(p => ({ ...p, skills:[...p.skills, s], skillInput:"" })); };
  const delSkill = s => setF(p => ({ ...p, skills:p.skills.filter(x => x!==s) }));

  // Copy current to permanent
  const syncAddr = (v) => { setSameAddr(v); if (v) setF(p => ({ ...p, permanentAddr:{ ...p.currentAddr } })); };

  const required = f.name && f.code && f.primaryPhone && f.officialEmail && f.designation && f.joinDate;

  const submit = () => {
    setTouched(true);
    if (!required) { setTab(tab > 1 ? 0 : tab); return; }
    const emp = { ...f, id: isEdit ? f.id : "E"+uid(), skillInput:undefined };
    delete emp.skillInput;
    onSave(emp);
  };

  const inp  = (v, onChange, ph, type="text", req=false) => (
    <input className="inp" type={type} value={v} onChange={e => onChange(e.target.value)}
      placeholder={ph} style={{ borderColor: touched && req && !v ? "#EF4444" : "" }} />
  );
  const lbl  = (text, req) => (
    <label style={{ fontSize:11, color:"#64748B", fontWeight:600, display:"block", marginBottom:4, textTransform:"uppercase", letterSpacing:0.3 }}>
      {text}{req && <span style={{ color:"#EF4444", marginLeft:2 }}>*</span>}
    </label>
  );
  const frow = (label, children, req) => (
    <div style={{ marginBottom:14 }}>{lbl(label, req)}{children}</div>
  );
  const G2   = ({ children }) => <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>{children}</div>;
  const G3   = ({ children }) => <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>{children}</div>;

  const tabContent = [
    // Tab 0 — Personal & ID
    <div key={0}>
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Personal Information</div>
      <G2>
        {frow("Full Name", inp(f.name, v => upd("name",v), "Firstname Lastname", "text", true), true)}
        {frow("Employee Code", inp(f.code, v => upd("code",v), "DZIND###", "text", true), true)}
      </G2>
      <G3>
        {frow("Date of Birth", inp(f.dob, v => upd("dob",v), "", "date"))}
        {frow("Gender", <select className="inp" value={f.gender} onChange={e => upd("gender",e.target.value)}>
          <option value="">Select</option>
          {["Male","Female","Non-binary","Prefer not to say"].map(g => <option key={g}>{g}</option>)}
        </select>)}
        {frow("Blood Group", <select className="inp" value={f.bloodGroup} onChange={e => upd("bloodGroup",e.target.value)}>
          <option value="">Select</option>
          {BLOOD_GROUPS.map(b => <option key={b}>{b}</option>)}
        </select>)}
      </G3>
      {frow("Nationality", inp(f.nationality, v => upd("nationality",v), "Indian"))}
      <div style={{ borderTop:"1px solid #F1F5F9", margin:"16px 0" }} />
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Identity Documents</div>
      <G2>
        {frow("Aadhaar Number", inp(f.aadhaar, v => upd("aadhaar",v), "XXXX XXXX XXXX"))}
        {frow("PAN Number", inp(f.pan, v => upd("pan",v), "ABCDE1234F"))}
      </G2>
      <G3>
        {frow("Passport No.", inp(f.passport.no, v => updNested("passport","no",v), "P#######"))}
        {frow("Passport Expiry", inp(f.passport.expiry, v => updNested("passport","expiry",v), "", "date"))}
        {frow("Issuing Country", inp(f.passport.country, v => updNested("passport","country",v), "India"))}
      </G3>
    </div>,

    // Tab 1 — Contact & Address
    <div key={1}>
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Contact Details</div>
      <G2>
        {frow("Primary Phone", inp(f.primaryPhone, v => upd("primaryPhone",v), "10-digit mobile", "tel", true), true)}
        {frow("Secondary Phone", inp(f.secondaryPhone, v => upd("secondaryPhone",v), "Alternate / landline"))}
      </G2>
      <G2>
        {frow("Official Email", inp(f.officialEmail, v => upd("officialEmail",v), "name@dolluz.com", "email", true), true)}
        {frow("Personal Email", inp(f.personalEmail, v => upd("personalEmail",v), "name@gmail.com", "email"))}
      </G2>
      <div style={{ borderTop:"1px solid #F1F5F9", margin:"16px 0" }} />
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Current Address</div>
      {frow("Street / Flat", inp(f.currentAddr.line1, v => updNested("currentAddr","line1",v), "House/Flat, Street"))}
      {frow("Landmark / Area", inp(f.currentAddr.line2, v => updNested("currentAddr","line2",v), "Area, Landmark (optional)"))}
      <G3>
        {frow("City", inp(f.currentAddr.city, v => updNested("currentAddr","city",v), "City"))}
        {frow("State", inp(f.currentAddr.state, v => updNested("currentAddr","state",v), "State"))}
        {frow("PIN Code", inp(f.currentAddr.pin, v => updNested("currentAddr","pin",v), "6-digit PIN"))}
      </G3>
      <div style={{ display:"flex", alignItems:"center", gap:8, margin:"10px 0 14px" }}>
        <input type="checkbox" id="sameAddr" checked={sameAddr} onChange={e => syncAddr(e.target.checked)} style={{ width:16, height:16 }} />
        <label htmlFor="sameAddr" style={{ fontSize:12, color:"#475569", cursor:"pointer" }}>Permanent address is same as current address</label>
      </div>
      {!sameAddr && <>
        <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Permanent Address</div>
        {frow("Street / Flat", inp(f.permanentAddr.line1, v => updNested("permanentAddr","line1",v), "House/Flat, Street"))}
        {frow("Landmark / Area", inp(f.permanentAddr.line2, v => updNested("permanentAddr","line2",v), "Area, Landmark (optional)"))}
        <G3>
          {frow("City", inp(f.permanentAddr.city, v => updNested("permanentAddr","city",v), "City"))}
          {frow("State", inp(f.permanentAddr.state, v => updNested("permanentAddr","state",v), "State"))}
          {frow("PIN Code", inp(f.permanentAddr.pin, v => updNested("permanentAddr","pin",v), "6-digit PIN"))}
        </G3>
      </>}
      <div style={{ borderTop:"1px solid #F1F5F9", margin:"16px 0" }} />
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Emergency Contact</div>
      <G2>
        {frow("Contact Name", inp(f.emergency.name, v => updNested("emergency","name",v), "Full name"))}
        {frow("Relationship", inp(f.emergency.relation, v => updNested("emergency","relation",v), "Spouse, Parent, Sibling…"))}
      </G2>
      <G2>
        {frow("Phone Number", inp(f.emergency.phone, v => updNested("emergency","phone",v), "Mobile number"))}
        {frow("Email (optional)", inp(f.emergency.email, v => updNested("emergency","email",v), "email@example.com", "email"))}
      </G2>
    </div>,

    // Tab 2 — Professional
    <div key={2}>
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Employment Details</div>
      <G2>
        {frow("Designation", inp(f.designation, v => upd("designation",v), "Job title", "text", true), true)}
        {frow("Department", <select className="inp" value={f.department} onChange={e => upd("department",e.target.value)}>
          <option value="">Select department</option>
          {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
        </select>)}
      </G2>
      <G3>
        {frow("Date of Joining", inp(f.joinDate, v => upd("joinDate",v), "", "date", true), true)}
        {frow("Employment Status", <select className="inp" value={f.status} onChange={e => upd("status",e.target.value)}>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>)}
        {frow("CTC (USD/month)", inp(String(f.ctc), v => upd("ctc",v), "0.00", "number"))}
      </G3>
      {frow("Reporting Manager", inp(f.reportingManager, v => upd("reportingManager",v), "Manager name"))}
      <div style={{ borderTop:"1px solid #F1F5F9", margin:"16px 0" }} />
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Skills</div>
      <div style={{ display:"flex", gap:8, marginBottom:10 }}>
        <input className="inp" value={f.skillInput} onChange={e => upd("skillInput",e.target.value)}
          placeholder="Type a skill and press Add" onKeyDown={e => { if (e.key==="Enter") { e.preventDefault(); addSkill(); } }}
          style={{ flex:1 }} />
        <button className="btn-secondary" style={{ fontSize:12, whiteSpace:"nowrap" }} onClick={addSkill}>+ Add Skill</button>
      </div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
        {f.skills.map(s => (
          <span key={s} style={{ background:"#EFF6FF", border:"1px solid #BFDBFE", borderRadius:20, padding:"3px 10px", fontSize:12, color:"#1E40AF",
            display:"flex", alignItems:"center", gap:5 }}>
            {s}
            <span style={{ cursor:"pointer", color:"#6B7280", fontWeight:700 }} onClick={() => delSkill(s)}>&#215;</span>
          </span>
        ))}
      </div>
    </div>,

    // Tab 3 — Education & Work History
    <div key={3}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
        <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", textTransform:"uppercase", letterSpacing:0.5 }}>Educational Background</div>
        <button className="btn-secondary" style={{ fontSize:11 }} onClick={addEdu}>+ Add Qualification</button>
      </div>
      {f.education.map((edu, i) => (
        <div key={i} style={{ background:"#F8FAFC", borderRadius:10, padding:"14px 16px", marginBottom:12, border:"1px solid #F1F5F9", position:"relative" }}>
          <button onClick={() => delEdu(i)} style={{ position:"absolute", top:10, right:10, background:"none", border:"none",
            cursor:"pointer", color:"#EF4444", fontSize:14, fontWeight:700 }}>&#215;</button>
          <G2>
            {frow("Degree / Certificate", inp(edu.degree, v => updEdu(i,"degree",v), "B.Tech, MBA, etc."))}
            {frow("Institution / University", inp(edu.institution, v => updEdu(i,"institution",v), "College or university name"))}
          </G2>
          <G3>
            {frow("Year of Passing", inp(edu.year, v => updEdu(i,"year",v), "YYYY"))}
            {frow("Grade / %", inp(edu.grade, v => updEdu(i,"grade",v), "e.g. 78% or 8.5 CGPA"))}
            {frow("Specialization", inp(edu.specialization, v => updEdu(i,"specialization",v), "Subject / stream"))}
          </G3>
        </div>
      ))}
      <div style={{ borderTop:"1px solid #F1F5F9", margin:"16px 0" }} />
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
        <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", textTransform:"uppercase", letterSpacing:0.5 }}>Work History</div>
        <button className="btn-secondary" style={{ fontSize:11 }} onClick={addWork}>+ Add Employer</button>
      </div>
      {f.workHistory.length === 0 && (
        <div style={{ textAlign:"center", color:"#94A3B8", fontSize:12, padding:"16px 0" }}>No previous work history added. Click "+ Add Employer" to add.</div>
      )}
      {f.workHistory.map((w, i) => (
        <div key={i} style={{ background:"#F8FAFC", borderRadius:10, padding:"14px 16px", marginBottom:12, border:"1px solid #F1F5F9", position:"relative" }}>
          <button onClick={() => delWork(i)} style={{ position:"absolute", top:10, right:10, background:"none", border:"none",
            cursor:"pointer", color:"#EF4444", fontSize:14, fontWeight:700 }}>&#215;</button>
          <G2>
            {frow("Company", inp(w.company, v => updWork(i,"company",v), "Employer name"))}
            {frow("Role / Designation", inp(w.role, v => updWork(i,"role",v), "Job title"))}
          </G2>
          <G3>
            {frow("From (YYYY-MM)", inp(w.from, v => updWork(i,"from",v), "2018-06"))}
            {frow("To (YYYY-MM)", inp(w.to, v => updWork(i,"to",v), "2023-01 or Present"))}
            {frow("Last CTC (USD)", inp(w.ctc, v => updWork(i,"ctc",v), "0"))}
          </G3>
          {frow("Reason for Leaving", inp(w.reason, v => updWork(i,"reason",v), "Career growth, relocation, etc."))}
        </div>
      ))}
    </div>,

    // Tab 4 — Notes & Resume
    <div key={4}>
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Resume</div>
      <div style={{ border:"2px dashed #E2E8F0", borderRadius:12, padding:"24px", textAlign:"center", background:"#F8FAFC", marginBottom:20 }}>
        <div style={{ fontSize:28, marginBottom:8 }}>📄</div>
        {f.resumeFile ? (
          <div>
            <div style={{ fontSize:13, fontWeight:600, color:"#0D1B2A", marginBottom:6 }}>{f.resumeFile}</div>
            <div style={{ display:"flex", gap:8, justifyContent:"center" }}>
              <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => upd("resumeFile","")}>Remove</button>
              <button className="btn-secondary" style={{ fontSize:12 }}>Replace File</button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize:13, color:"#64748B", marginBottom:10 }}>Drag and drop resume file, or click to browse</div>
            <div style={{ fontSize:11, color:"#94A3B8", marginBottom:12 }}>PDF, DOC, DOCX — max 5MB</div>
            <button className="btn-secondary" style={{ fontSize:12 }} onClick={() => upd("resumeFile","Resume_Upload_Simulated.pdf")}>Browse File</button>
          </div>
        )}
      </div>
      <div style={{ fontSize:12, fontWeight:700, color:"#E8520A", marginBottom:14, textTransform:"uppercase", letterSpacing:0.5 }}>Internal Notes</div>
      <textarea className="inp" rows={5} value={f.notes} onChange={e => upd("notes",e.target.value)}
        placeholder="Internal notes about this employee — performance observations, special arrangements, etc."
        style={{ resize:"vertical", fontFamily:"'DM Sans',sans-serif", lineHeight:1.6 }} />
      <div style={{ marginTop:16, background:"#FFF5F0", border:"1px solid #FED7AA", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#92400E" }}>
        Notes are internal only and not visible to the employee or stakeholders.
      </div>
    </div>
  ];

  return (
    <div className="modal-overlay" onClick={e => { if(e.target===e.currentTarget) onClose(); }}>
      <div className="modal" style={{ maxWidth:700, width:"96vw" }}>
        {/* Header */}
        <div style={{ padding:"22px 28px", borderBottom:"1px solid #F1F5F9", display:"flex", justifyContent:"space-between", alignItems:"center",
          background:"linear-gradient(135deg,#0D1B2A 0%,#1E3A5F 100%)", borderRadius:"14px 14px 0 0" }}>
          <div>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:17, color:"#fff" }}>
              {isEdit ? "Edit Employee" : "Add New Employee"}
            </div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,.55)", marginTop:2 }}>
              {isEdit ? f.name + " · " + f.code : "Complete all mandatory fields marked with *"}
            </div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.15)", border:"none", borderRadius:8, color:"#fff",
            padding:"6px 12px", fontSize:18, cursor:"pointer" }}>&#215;</button>
        </div>

        {/* Progress tabs */}
        <div style={{ display:"flex", borderBottom:"1px solid #F1F5F9", overflowX:"auto" }}>
          {TABS.map((t,i) => (
            <button key={i} onClick={() => setTab(i)} style={{
              flex:1, minWidth:120, padding:"12px 10px", border:"none", cursor:"pointer",
              fontSize:11, fontWeight: tab===i ? 700 : 500,
              background: tab===i ? "#FFF5F0" : "#fff",
              color: tab===i ? "#E8520A" : "#64748B",
              borderBottom: tab===i ? "2.5px solid #E8520A" : "2.5px solid transparent",
              whiteSpace:"nowrap" }}>
              {i+1}. {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ padding:"22px 28px", maxHeight:"58vh", overflowY:"auto" }}>
          {tabContent[tab]}
        </div>

        {/* Footer */}
        <div style={{ padding:"14px 28px 20px", borderTop:"1px solid #F1F5F9", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex", gap:8 }}>
            {tab > 0 && <button className="btn-secondary" style={{ fontSize:12 }} onClick={() => setTab(t => t-1)}>&#8592; Previous</button>}
            {tab < TABS.length-1 && <button className="btn-secondary" style={{ fontSize:12 }} onClick={() => setTab(t => t+1)}>Next &#8594;</button>}
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            {touched && !required && (
              <span style={{ fontSize:11, color:"#EF4444" }}>Name, Code, Phone, Email, Designation, Joining Date are required.</span>
            )}
            <button className="btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn-primary" onClick={submit}>{isEdit ? "Save Changes" : "Create Employee"}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Employee Database Component ──────────────────────────────────────────────

const EmployeeDatabase = ({ topBarProps }) => {
  const [empList,    setEmpList]    = useState(EMP_DB_INIT);
  const [search,     setSearch]     = useState("");
  const [statusFilt, setStatusFilt] = useState("All");
  const [deptFilt,   setDeptFilt]   = useState("All");
  const [showAdd,    setShowAdd]    = useState(false);
  const [editEmp,    setEditEmp]    = useState(null);
  const [viewEmp,    setViewEmp]    = useState(null);
  const [viewTab,    setViewTab]    = useState(0);
  const [confirmDel, setConfirmDel] = useState(null);
  const [toast,      setToast]      = useState("");
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2800); };

  const depts = ["All", ...new Set(EMP_DB_INIT.map(e => e.department))];
  const statuses = ["All","Active","On Leave","Probation","Notice Period","Inactive"];

  const filtered = empList
    .filter(e => statusFilt === "All" || e.status === statusFilt)
    .filter(e => deptFilt   === "All" || e.department === deptFilt)
    .filter(e => !search || e.name.toLowerCase().includes(search.toLowerCase()) ||
                 e.code.toLowerCase().includes(search.toLowerCase()) ||
                 e.designation.toLowerCase().includes(search.toLowerCase()) ||
                 e.officialEmail.toLowerCase().includes(search.toLowerCase()));

  const saveEmp = emp => {
    if (empList.find(e => e.id === emp.id)) {
      setEmpList(p => p.map(e => e.id===emp.id ? emp : e));
      showToast(emp.name + " updated successfully");
    } else {
      setEmpList(p => [...p, emp]);
      showToast(emp.name + " added to Employee Database");
    }
    setShowAdd(false); setEditEmp(null);
  };
  const deleteEmp = id => {
    const e = empList.find(x => x.id===id);
    setEmpList(p => p.filter(x => x.id!==id));
    setConfirmDel(null);
    setViewEmp(null);
    showToast((e ? e.name : "Employee") + " removed from database");
  };

  const statColor = s => ({ Active:"#10B981", "On Leave":"#F59E0B", Probation:"#3B82F6", "Notice Period":"#EF4444", Inactive:"#94A3B8" }[s] || "#94A3B8");
  const statBg    = s => ({ Active:"#F0FDF4", "On Leave":"#FFFBEB", Probation:"#EFF6FF", "Notice Period":"#FEF2F2", Inactive:"#F8FAFC" }[s] || "#F8FAFC");

  const VIEW_TABS = ["Overview", "Contact & Address", "Professional", "Education & History", "Documents"];

  // Template download simulation
  const downloadTemplate = () => showToast("Employee Import Template.xlsx — download would begin in production (headers: Code, Name, DOB, Gender, Blood Group, Phone, Email, Designation, Department, Join Date)");

  const bloodStats = () => {
    const bg = {};
    empList.forEach(e => { if (e.bloodGroup) bg[e.bloodGroup] = (bg[e.bloodGroup]||0)+1; });
    return bg;
  };

  return (
    <div className="fade-in">
      <TopBar title="Employee Database" subtitle="Full HR records — add, edit, export and manage all employees" {...topBarProps} />

      {/* ── Stats bar ── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10, marginBottom:18 }}>
        {[
          { label:"Total Employees", value:empList.length,                                          color:"#0D1B2A", bg:"#F8FAFC" },
          { label:"Active",          value:empList.filter(e=>e.status==="Active").length,           color:"#10B981", bg:"#F0FDF4" },
          { label:"Departments",     value:new Set(empList.map(e=>e.department)).size,              color:"#3B82F6", bg:"#EFF6FF" },
          { label:"With Resume",     value:empList.filter(e=>e.resumeFile).length,                 color:"#8B5CF6", bg:"#F5F3FF" },
          { label:"Unallocated",     value:empList.filter(e=>!e.allocations||e.allocations.length===0).length, color:"#EF4444", bg:"#FEF2F2" },
        ].map(s => (
          <div key={s.label} style={{ background:s.bg, borderRadius:10, padding:"12px 16px", border:"1px solid #F1F5F9" }}>
            <div style={{ fontSize:11, color:"#94A3B8", fontWeight:600, textTransform:"uppercase", letterSpacing:0.4, marginBottom:3 }}>{s.label}</div>
            <div style={{ fontFamily:"'Sora',sans-serif", fontSize:22, fontWeight:800, color:s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* ── Toolbar ── */}
      <div className="card" style={{ padding:"14px 20px", marginBottom:14, display:"flex", gap:10, flexWrap:"wrap", alignItems:"center" }}>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search name, code, email, designation..." style={{ maxWidth:280, flex:1 }} />
        <select className="inp" value={deptFilt} onChange={e => setDeptFilt(e.target.value)} style={{ maxWidth:160 }}>
          {depts.map(d => <option key={d}>{d}</option>)}
        </select>
        <select className="inp" value={statusFilt} onChange={e => setStatusFilt(e.target.value)} style={{ maxWidth:140 }}>
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <div style={{ marginLeft:"auto", display:"flex", gap:8, flexWrap:"wrap" }}>
          <button className="btn-ghost" style={{ fontSize:12 }} onClick={downloadTemplate} title="Download import template">📋 Template</button>
          <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Excel import — upload .xlsx file in production")} title="Bulk import from Excel">📤 Import XLS</button>
          <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Exporting " + filtered.length + " employees to Excel...")} >📊 Export XLS</button>
          <button className="btn-ghost" style={{ fontSize:12, color:"#EF4444" }} onClick={() => showToast("Exporting " + filtered.length + " employees to PDF...")}>📄 Export PDF</button>
          <button className="btn-primary" style={{ fontSize:12 }} onClick={() => setShowAdd(true)}>+ Add Employee</button>
        </div>
      </div>

      {/* ── Blood Group Mini Chart ── */}
      <div style={{ display:"flex", gap:8, marginBottom:14, flexWrap:"wrap" }}>
        {Object.entries(bloodStats()).map(([bg, cnt]) => (
          <div key={bg} style={{ background:"#fff", border:"1px solid #E2E8F0", borderRadius:8, padding:"6px 12px",
            display:"flex", alignItems:"center", gap:6, fontSize:12 }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background:"#EF4444", flexShrink:0 }} />
            <strong>{bg}</strong> <span style={{ color:"#94A3B8" }}>({cnt})</span>
          </div>
        ))}
        <div style={{ marginLeft:"auto", fontSize:11, color:"#94A3B8", alignSelf:"center" }}>
          Blood group distribution · {empList.length} employees
        </div>
      </div>

      {/* ── Employee Table ── */}
      <div className="card">
        <div style={{ overflowX:"auto" }}>
          <table style={{ minWidth:900 }}>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Code</th>
                <th>Designation</th>
                <th>Department</th>
                <th>Contact</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id} style={{ cursor:"pointer" }} onClick={() => { setViewEmp(e); setViewTab(0); }}>
                  <td>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <Avatar name={e.name} size={34} />
                      <div>
                        <div style={{ fontWeight:600, fontSize:13 }}>{e.name}</div>
                        <div style={{ fontSize:11, color:"#94A3B8" }}>{e.bloodGroup && <span style={{ color:"#EF4444", fontWeight:600 }}>{e.bloodGroup} · </span>}{e.gender}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#475569" }}>{e.code}</td>
                  <td style={{ fontSize:12, color:"#475569" }}>{e.designation}</td>
                  <td><span style={{ background:"#F1F5F9", borderRadius:6, padding:"2px 8px", fontSize:11, color:"#475569", fontWeight:500 }}>{e.department}</span></td>
                  <td>
                    <div style={{ fontSize:12, color:"#475569" }}>{e.primaryPhone}</div>
                    <div style={{ fontSize:11, color:"#94A3B8" }}>{e.officialEmail}</div>
                  </td>
                  <td style={{ fontSize:12, color:"#475569", fontFamily:"'JetBrains Mono',monospace" }}>{e.joinDate}</td>
                  <td>
                    <span style={{ background:statBg(e.status), color:statColor(e.status), borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600 }}>
                      {e.status}
                    </span>
                  </td>
                  <td onClick={ev => ev.stopPropagation()}>
                    <div style={{ display:"flex", gap:4 }}>
                      <button className="btn-ghost" style={{ fontSize:11 }} onClick={() => { setEditEmp(e); }}>Edit</button>
                      <button className="btn-ghost" style={{ fontSize:11, color:"#EF4444" }} onClick={() => setConfirmDel(e.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign:"center", padding:"48px 24px", color:"#94A3B8", fontSize:13 }}>
              No employees match your filters.
            </div>
          )}
        </div>
      </div>

      {/* ── View Employee Profile Modal ── */}
      {viewEmp && (
        <div className="modal-overlay" onClick={e => { if(e.target===e.currentTarget) setViewEmp(null); }}>
          <div className="modal" style={{ maxWidth:680, width:"96vw" }}>
            {/* Header */}
            <div style={{ padding:"22px 28px", background:"linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius:"14px 14px 0 0",
              display:"flex", alignItems:"center", gap:16 }}>
              <Avatar name={viewEmp.name} size={52} />
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:18, color:"#fff" }}>{viewEmp.name}</div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,.6)", marginTop:2 }}>{viewEmp.designation} · {viewEmp.department}</div>
                <div style={{ display:"flex", gap:8, marginTop:8 }}>
                  <span style={{ background:"rgba(255,255,255,.15)", color:"#fff", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:600 }}>{viewEmp.code}</span>
                  <span style={{ background: statBg(viewEmp.status), color:statColor(viewEmp.status), borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:600 }}>{viewEmp.status}</span>
                  {viewEmp.bloodGroup && <span style={{ background:"rgba(239,68,68,.2)", color:"#FCA5A5", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700 }}>{viewEmp.bloodGroup}</span>}
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                <button className="btn-secondary" style={{ fontSize:11 }} onClick={() => { setViewEmp(null); setEditEmp(viewEmp); }}>Edit Profile</button>
                <button onClick={() => setViewEmp(null)} style={{ background:"rgba(255,255,255,.15)", border:"none", borderRadius:8,
                  color:"#fff", padding:"6px 14px", fontSize:12, cursor:"pointer" }}>Close</button>
              </div>
            </div>
            {/* Tabs */}
            <div style={{ display:"flex", borderBottom:"1px solid #F1F5F9", overflowX:"auto" }}>
              {VIEW_TABS.map((t,i) => (
                <button key={i} onClick={() => setViewTab(i)} style={{ flex:1, minWidth:110, padding:"11px 8px", border:"none",
                  cursor:"pointer", fontSize:11, fontWeight: viewTab===i ? 700 : 500,
                  background: viewTab===i ? "#FFF5F0" : "#fff", color: viewTab===i ? "#E8520A" : "#64748B",
                  borderBottom: viewTab===i ? "2.5px solid #E8520A" : "2.5px solid transparent", whiteSpace:"nowrap" }}>{t}</button>
              ))}
            </div>
            <div style={{ padding:"20px 28px", maxHeight:"55vh", overflowY:"auto" }}>
              {viewTab===0 && (
                <div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                    {[
                      ["Date of Birth",     viewEmp.dob || "—"],
                      ["Gender",            viewEmp.gender || "—"],
                      ["Nationality",       viewEmp.nationality || "—"],
                      ["Aadhaar",           viewEmp.aadhaar || "—"],
                      ["PAN",               viewEmp.pan || "—"],
                      ["Passport No.",      viewEmp.passport.no || "—"],
                      ["Passport Expiry",   viewEmp.passport.expiry || "—"],
                      ["Joined",            viewEmp.joinDate || "—"],
                      ["Reporting Manager", viewEmp.reportingManager || "—"],
                      ["CTC",               viewEmp.ctc ? "$" + viewEmp.ctc + "/mo" : "—"],
                    ].map(([l,v]) => (
                      <div key={l} style={{ background:"#F8FAFC", borderRadius:8, padding:"10px 14px" }}>
                        <div style={{ fontSize:10, color:"#94A3B8", fontWeight:600, textTransform:"uppercase", letterSpacing:0.4, marginBottom:3 }}>{l}</div>
                        <div style={{ fontSize:13, fontWeight:500, color:"#0D1B2A" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {viewEmp.skills.length > 0 && (
                    <div style={{ marginTop:14 }}>
                      <div style={{ fontSize:11, color:"#64748B", fontWeight:600, marginBottom:8 }}>SKILLS</div>
                      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                        {viewEmp.skills.map(s => <span key={s} style={{ background:"#EFF6FF", border:"1px solid #BFDBFE", borderRadius:20, padding:"3px 10px", fontSize:12, color:"#1E40AF" }}>{s}</span>)}
                      </div>
                    </div>
                  )}
                </div>
              )}
              {viewTab===1 && (
                <div>
                  {[
                    ["Primary Phone", viewEmp.primaryPhone],
                    ["Secondary Phone", viewEmp.secondaryPhone || "—"],
                    ["Official Email", viewEmp.officialEmail],
                    ["Personal Email", viewEmp.personalEmail || "—"],
                    ["Emergency Contact", viewEmp.emergency.name + " (" + viewEmp.emergency.relation + ") · " + viewEmp.emergency.phone],
                  ].map(([l,v]) => (
                    <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid #F8FAFC" }}>
                      <span style={{ fontSize:12, color:"#94A3B8", fontWeight:600 }}>{l}</span>
                      <span style={{ fontSize:13, color:"#0D1B2A", fontWeight:500 }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ marginTop:16 }}>
                    <div style={{ fontSize:12, fontWeight:700, color:"#475569", marginBottom:8 }}>Current Address</div>
                    <div style={{ fontSize:13, color:"#0D1B2A", lineHeight:1.8 }}>
                      {[viewEmp.currentAddr.line1, viewEmp.currentAddr.line2, viewEmp.currentAddr.city, viewEmp.currentAddr.state, viewEmp.currentAddr.pin].filter(Boolean).join(", ")}
                    </div>
                  </div>
                </div>
              )}
              {viewTab===2 && (
                <div>
                  {[
                    ["Designation",  viewEmp.designation],
                    ["Department",   viewEmp.department],
                    ["Date of Joining", viewEmp.joinDate],
                    ["Status",       viewEmp.status],
                    ["CTC",          viewEmp.ctc ? "$" + viewEmp.ctc + "/month" : "—"],
                    ["Reporting Manager", viewEmp.reportingManager || "—"],
                  ].map(([l,v]) => (
                    <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid #F8FAFC" }}>
                      <span style={{ fontSize:12, color:"#94A3B8", fontWeight:600 }}>{l}</span>
                      <span style={{ fontSize:13, color:"#0D1B2A", fontWeight:500 }}>{v}</span>
                    </div>
                  ))}
                  {viewEmp.notes && (
                    <div style={{ marginTop:16, background:"#FFFBEB", border:"1px solid #FDE68A", borderRadius:8, padding:"12px 14px" }}>
                      <div style={{ fontSize:11, color:"#92400E", fontWeight:700, marginBottom:4 }}>INTERNAL NOTES</div>
                      <div style={{ fontSize:13, color:"#78350F" }}>{viewEmp.notes}</div>
                    </div>
                  )}
                </div>
              )}
              {viewTab===3 && (
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"#475569", marginBottom:10 }}>Education</div>
                  {viewEmp.education.map((ed, i) => (
                    <div key={i} style={{ background:"#F8FAFC", borderRadius:8, padding:"12px 14px", marginBottom:8 }}>
                      <div style={{ fontWeight:600, fontSize:13, color:"#0D1B2A" }}>{ed.degree} — {ed.institution}</div>
                      <div style={{ fontSize:12, color:"#64748B", marginTop:3 }}>{ed.specialization} · {ed.year} · {ed.grade}</div>
                    </div>
                  ))}
                  <div style={{ fontSize:12, fontWeight:700, color:"#475569", marginBottom:10, marginTop:16 }}>Work History</div>
                  {viewEmp.workHistory.length === 0 && <div style={{ fontSize:12, color:"#94A3B8" }}>No previous employment on record.</div>}
                  {viewEmp.workHistory.map((w, i) => (
                    <div key={i} style={{ background:"#F8FAFC", borderRadius:8, padding:"12px 14px", marginBottom:8 }}>
                      <div style={{ fontWeight:600, fontSize:13, color:"#0D1B2A" }}>{w.company} — {w.role}</div>
                      <div style={{ fontSize:12, color:"#64748B", marginTop:3 }}>{w.from} to {w.to} · CTC: ${w.ctc}</div>
                      {w.reason && <div style={{ fontSize:11, color:"#94A3B8", marginTop:2 }}>Reason: {w.reason}</div>}
                    </div>
                  ))}
                </div>
              )}
              {viewTab===4 && (
                <div>
                  <div style={{ background:"#F8FAFC", borderRadius:12, padding:"20px", textAlign:"center", marginBottom:16 }}>
                    <div style={{ fontSize:32, marginBottom:8 }}>📄</div>
                    <div style={{ fontSize:13, fontWeight:600, color:"#0D1B2A", marginBottom:4 }}>{viewEmp.resumeFile || "No resume uploaded"}</div>
                    {viewEmp.resumeFile && (
                      <button className="btn-secondary" style={{ fontSize:12, marginTop:8 }} onClick={() => showToast("Resume download would begin in production")}>
                        Download Resume
                      </button>
                    )}
                  </div>
                  <div style={{ display:"flex", gap:8, justifyContent:"center" }}>
                    <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Exporting " + viewEmp.name + "'s profile to PDF...")}>📄 Export Profile PDF</button>
                    <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Exporting " + viewEmp.name + "'s data to Excel...")}>📊 Export to Excel</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Delete confirm ── */}
      {confirmDel && (
        <div className="modal-overlay" onClick={e => { if(e.target===e.currentTarget) setConfirmDel(null); }}>
          <div className="modal" style={{ maxWidth:400 }}>
            <div style={{ padding:"28px" }}>
              <div style={{ fontSize:28, textAlign:"center", marginBottom:12 }}>⚠️</div>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:16, color:"#0D1B2A", textAlign:"center", marginBottom:8 }}>
                Delete Employee?
              </div>
              <div style={{ fontSize:13, color:"#64748B", textAlign:"center", marginBottom:24 }}>
                This will permanently remove <strong>{empList.find(e=>e.id===confirmDel).name}</strong> and all associated records. This cannot be undone.
              </div>
              <div style={{ display:"flex", gap:10 }}>
                <button className="btn-secondary" style={{ flex:1, justifyContent:"center" }} onClick={() => setConfirmDel(null)}>Cancel</button>
                <button className="btn-primary" style={{ flex:1, justifyContent:"center", background:"#EF4444" }} onClick={() => deleteEmp(confirmDel)}>Yes, Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {(showAdd || editEmp) && (
        <AddEmployeeModal
          onSave={saveEmp}
          onClose={() => { setShowAdd(false); setEditEmp(null); }}
          existing={editEmp || null}
        />
      )}
      {toast && <Toast msg={toast} />}
    </div>
  );
};

// ─── Reports ──────────────────────────────────────────────────────────────────

const Reports = ({ topBarProps, employees }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [toast, setToast] = useState("");
  const [empFilter, setEmpFilter] = useState("All");
  const [clientFilter, setClientFilter] = useState("All");
  const [cmpQ1, setCmpQ1] = useState("Q1 2025");
  const [cmpQ2, setCmpQ2] = useState("Q1 2026");
  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 2800); };

  const REPORT_TABS = ["Quarter Overview", "Employee Drill-down", "Client Performance", "Quarter Comparison", "Submission History"];

  const qData = [
    { q:"Q1 2025", sent:8,  submitted:6, approved:6, avgHike:17.2, completion:75 },
    { q:"Q2 2025", sent:9,  submitted:7, approved:7, avgHike:18.5, completion:78 },
    { q:"Q3 2025", sent:10, submitted:8, approved:8, avgHike:19.1, completion:80 },
    { q:"Q4 2025", sent:10, submitted:9, approved:9, avgHike:19.8, completion:90 },
    { q:"Q1 2026", sent:10, submitted:3, approved:2, avgHike:19.5, completion:30 },
  ];
  const allQuarters = qData.map(q => q.q);

  // Employee drill-down data (hike per quarter per employee)
  const empHikeData = [
    { name:"Prasanth M",  code:"DZIND106", Q1_2025:14.40, Q2_2025:14.94, Q3_2025:15.60, Q4_2025:16.44, Q1_2026:null },
    { name:"Janani R",    code:"DZIND132", Q1_2025:16.56, Q2_2025:17.16, Q3_2025:17.88, Q4_2025:18.54, Q1_2026:19.31 },
    { name:"Prashant G",  code:"DZIND116", Q1_2025:18.84, Q2_2025:19.44, Q3_2025:20.10, Q4_2025:20.40, Q1_2026:21.30 },
    { name:"Ratna G",     code:"DZIND119", Q1_2025:17.28, Q2_2025:18.00, Q3_2025:18.53, Q4_2025:19.05, Q1_2026:null },
    { name:"Rajasekar S", code:"DZIND136", Q1_2025:16.20, Q2_2025:16.80, Q3_2025:17.55, Q4_2025:18.45, Q1_2026:null },
    { name:"Aniket T",    code:"DZIND137", Q1_2025:16.80, Q2_2025:17.40, Q3_2025:18.15, Q4_2025:18.75, Q1_2026:null },
    { name:"Sameer K",    code:"DZIND138", Q1_2025:20.16, Q2_2025:20.70, Q3_2025:21.30, Q4_2025:21.60, Q1_2026:null },
    { name:"Rajesh T",    code:"DZIND109", Q1_2025:15.72, Q2_2025:16.32, Q3_2025:16.80, Q4_2025:17.40, Q1_2026:null },
  ];

  // Client submission data
  const clientData = [
    { client:"HCL Healthcare",         Q1_2025:3, Q2_2025:3, Q3_2025:4, Q4_2025:4, Q1_2026:2, totalEmps:4 },
    { client:"Verizon Consumer Group",  Q1_2025:2, Q2_2025:2, Q3_2025:3, Q4_2025:3, Q1_2026:1, totalEmps:3 },
    { client:"City Union Bank",         Q1_2025:2, Q2_2025:2, Q3_2025:2, Q4_2025:2, Q1_2026:0, totalEmps:2 },
    { client:"Tata Motors",             Q1_2025:0, Q2_2025:0, Q3_2025:0, Q4_2025:0, Q1_2026:0, totalEmps:0 },
  ];

  const allNames   = ["All", ...empHikeData.map(e => e.name)];
  const allClients = ["All", ...clientData.map(c => c.client)];

  // Quarter comparison helper
  const getQData = (qLabel) => qData.find(q => q.q === qLabel) || {};
  const cmpQKey  = (q) => q.replace(" ","_").replace(" ","_");

  const Tab = ({ i, label }) => (
    <button onClick={() => setActiveTab(i)} style={{
      padding:"10px 16px", border:"none", cursor:"pointer", fontSize:12, fontWeight: activeTab===i ? 700 : 500,
      background: activeTab===i ? "#FFF5F0" : "#fff", color: activeTab===i ? "#E8520A" : "#475569",
      borderBottom: activeTab===i ? "2.5px solid #E8520A" : "2.5px solid transparent", whiteSpace:"nowrap" }}>
      {label}
    </button>
  );

  return (
    <div className="fade-in">
      <TopBar title="Reports & Analytics" subtitle="Multi-dimensional EPR performance insights and exports" {...topBarProps} />

      {/* ── Summary KPIs ── */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {[
          { l:"Total Reviews (All Time)", v:ALL_REVIEWS.length,                                   c:"#0D1B2A", bg:"#F8FAFC" },
          { l:"Approved Reviews",         v:ALL_REVIEWS.filter(r=>r.status==="Approved").length,  c:"#10B981", bg:"#F0FDF4" },
          { l:"Highest Avg Hike",         v:"21.6%",                                              c:"#E8520A", bg:"#FFF5F0" },
          { l:"Active Quarter",           v:"Q1 2026 · 30%",                                     c:"#3B82F6", bg:"#EFF6FF" },
        ].map(s => (
          <div key={s.l} style={{ background:s.bg, borderRadius:10, padding:"14px 18px", border:"1px solid #F1F5F9" }}>
            <div style={{ fontSize:11, color:"#94A3B8", fontWeight:600, textTransform:"uppercase", letterSpacing:0.4, marginBottom:4 }}>{s.l}</div>
            <div style={{ fontFamily:"'Sora',sans-serif", fontSize:20, fontWeight:800, color:s.c }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* ── Tabs ── */}
      <div className="card" style={{ marginBottom:0 }}>
        <div style={{ display:"flex", borderBottom:"1px solid #F1F5F9", overflowX:"auto" }}>
          {REPORT_TABS.map((t,i) => <Tab key={i} i={i} label={t} />)}
        </div>

        {/* ── Tab 0: Quarter Overview ── */}
        {activeTab === 0 && (
          <div style={{ padding:"20px 24px" }}>
            <div style={{ display:"flex", justifyContent:"flex-end", gap:8, marginBottom:16 }}>
              <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Full overview exported to PDF")}>📄 Export PDF</button>
              <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Full overview exported to Excel")}>📊 Export Excel</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:12, marginBottom:24 }}>
              {qData.map((q, i) => (
                <div key={i} style={{ background:"#F8FAFC", borderRadius:10, padding:"16px",
                  border: i===4 ? "2px solid rgba(232,82,10,.3)" : "1px solid #F1F5F9" }}>
                  <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:13, color: i===4?"#E8520A":"#64748B", marginBottom:10 }}>{q.q}</div>
                  {[["Sent",q.sent,"#475569"],["Submitted",q.submitted,"#3B82F6"],["Approved",q.approved,"#10B981"],["Avg Hike",q.avgHike+"%","#E8520A"]].map(([l,v,c]) => (
                    <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:5 }}>
                      <span style={{ color:"#94A3B8" }}>{l}</span><span style={{ fontWeight:700, color:c }}>{v}</span>
                    </div>
                  ))}
                  <div className="progress-bar" style={{ marginTop:6 }}><div className="progress-fill" style={{ width:q.completion+"%", background:i===4?"#E8520A":"#10B981" }} /></div>
                  <div style={{ fontSize:10, color:"#94A3B8", textAlign:"right", marginTop:3 }}>{q.completion}% complete</div>
                  <div style={{ display:"flex", gap:6, marginTop:10 }}>
                    <button className="btn-ghost" style={{ fontSize:10, flex:1, justifyContent:"center", color:"#EF4444", padding:"4px 0" }} onClick={() => showToast(q.q + " PDF download")}>PDF</button>
                    <button className="btn-ghost" style={{ fontSize:10, flex:1, justifyContent:"center", color:"#10B981", padding:"4px 0" }} onClick={() => showToast(q.q + " Excel download")}>XLS</button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:16 }}>Hike % Trend — All Quarters</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={qData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="q" tick={{ fontSize:11, fill:"#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize:11, fill:"#94A3B8" }} axisLine={false} tickLine={false} domain={[14,24]} />
                <Tooltip contentStyle={{ background:"#0D1B2A", border:"none", borderRadius:8, color:"#fff", fontSize:12 }} />
                <Line type="monotone" dataKey="avgHike" name="Avg Hike %" stroke="#E8520A" strokeWidth={3} dot={{ fill:"#E8520A", r:5, strokeWidth:0 }} activeDot={{ r:7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* ── Tab 1: Employee Drill-down ── */}
        {activeTab === 1 && (
          <div style={{ padding:"20px 24px" }}>
            <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:18, flexWrap:"wrap" }}>
              <select className="inp" value={empFilter} onChange={e => setEmpFilter(e.target.value)} style={{ maxWidth:220 }}>
                {allNames.map(n => <option key={n}>{n}</option>)}
              </select>
              <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
                <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Employee report exported to PDF")}>📄 PDF</button>
                <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Employee report exported to Excel")}>📊 Excel</button>
              </div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ minWidth:750 }}>
                <thead>
                  <tr>
                    <th>Employee</th>
                    {allQuarters.map(q => <th key={q} style={{ textAlign:"center", fontFamily:"'JetBrains Mono',monospace", fontSize:11 }}>{q}</th>)}
                    <th style={{ textAlign:"center" }}>Avg Hike</th>
                    <th style={{ textAlign:"center" }}>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {empHikeData.filter(e => empFilter==="All" || e.name===empFilter).map(e => {
                    const vals = [e.Q1_2025, e.Q2_2025, e.Q3_2025, e.Q4_2025, e.Q1_2026].filter(v => v !== null);
                    const avg  = vals.length ? (vals.reduce((a,b) => a+b, 0)/vals.length).toFixed(1) : "—";
                    const delta= vals.length >= 2 ? (vals[vals.length-1] - vals[0]).toFixed(1) : null;
                    return (
                      <tr key={e.code}>
                        <td>
                          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                            <Avatar name={e.name} size={28} />
                            <div>
                              <div style={{ fontWeight:600, fontSize:12 }}>{e.name}</div>
                              <div style={{ fontSize:10, color:"#94A3B8" }}>{e.code}</div>
                            </div>
                          </div>
                        </td>
                        {[e.Q1_2025, e.Q2_2025, e.Q3_2025, e.Q4_2025, e.Q1_2026].map((v,i) => (
                          <td key={i} style={{ textAlign:"center" }}>
                            {v !== null
                              ? <span style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12,
                                  color: v >= 20 ? "#10B981" : v >= 17 ? "#E8520A" : "#475569" }}>{v}%</span>
                              : <span style={{ color:"#CBD5E1", fontSize:11 }}>—</span>}
                          </td>
                        ))}
                        <td style={{ textAlign:"center", fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12, color:"#3B82F6" }}>{avg}{avg !== "—" ? "%" : ""}</td>
                        <td style={{ textAlign:"center" }}>
                          {delta !== null
                            ? <span style={{ fontWeight:700, fontSize:12, color: parseFloat(delta)>=0 ? "#10B981" : "#EF4444" }}>
                                {parseFloat(delta)>=0?"▲":"▼"} {Math.abs(parseFloat(delta))}
                              </span>
                            : <span style={{ color:"#94A3B8" }}>—</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Tab 2: Client Performance ── */}
        {activeTab === 2 && (
          <div style={{ padding:"20px 24px" }}>
            <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:18, flexWrap:"wrap" }}>
              <select className="inp" value={clientFilter} onChange={e => setClientFilter(e.target.value)} style={{ maxWidth:260 }}>
                {allClients.map(c => <option key={c}>{c}</option>)}
              </select>
              <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
                <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Client report exported to PDF")}>📄 PDF</button>
                <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Client report exported to Excel")}>📊 Excel</button>
              </div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ minWidth:700 }}>
                <thead>
                  <tr>
                    <th>Client</th>
                    {allQuarters.map(q => <th key={q} style={{ textAlign:"center", fontSize:11, fontFamily:"'JetBrains Mono',monospace" }}>{q}</th>)}
                    <th style={{ textAlign:"center" }}>Emps</th>
                  </tr>
                </thead>
                <tbody>
                  {clientData.filter(c => clientFilter==="All" || c.client===clientFilter).map((c,i) => (
                    <tr key={i}>
                      <td style={{ fontWeight:600, fontSize:13 }}>{c.client}</td>
                      {[c.Q1_2025, c.Q2_2025, c.Q3_2025, c.Q4_2025, c.Q1_2026].map((v,j) => (
                        <td key={j} style={{ textAlign:"center" }}>
                          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12,
                            color: v >= 4 ? "#10B981" : v >= 2 ? "#E8520A" : v===0 ? "#CBD5E1" : "#475569" }}>{v}</span>
                        </td>
                      ))}
                      <td style={{ textAlign:"center", fontWeight:700, color:"#3B82F6" }}>{c.totalEmps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop:20 }}>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:16 }}>Submissions by Quarter — Client View</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={allQuarters.map(q => {
                  const key = q.replace(" ","_");
                  const obj = { q };
                  clientData.forEach(c => { obj[c.client.split(" ")[0]] = c[key.replace("-","_").replace(" ","_")]; });
                  return obj;
                })}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="q" tick={{ fontSize:10, fill:"#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize:10, fill:"#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background:"#0D1B2A", border:"none", borderRadius:8, color:"#fff", fontSize:11 }} />
                  {["HCL","Verizon","City","Tata"].map((c,i) => (
                    <Bar key={c} dataKey={c} stackId="a" fill={["#E8520A","#3B82F6","#10B981","#8B5CF6"][i]} radius={i===3?[5,5,0,0]:[0,0,0,0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── Tab 3: Quarter Comparison ── */}
        {activeTab === 3 && (
          <div style={{ padding:"20px 24px" }}>
            <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:20, flexWrap:"wrap" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:12, color:"#64748B", fontWeight:600 }}>Compare:</span>
                <select className="inp" value={cmpQ1} onChange={e => setCmpQ1(e.target.value)} style={{ maxWidth:140 }}>
                  {allQuarters.map(q => <option key={q}>{q}</option>)}
                </select>
                <span style={{ fontSize:14, fontWeight:700, color:"#94A3B8" }}>vs</span>
                <select className="inp" value={cmpQ2} onChange={e => setCmpQ2(e.target.value)} style={{ maxWidth:140 }}>
                  {allQuarters.map(q => <option key={q}>{q}</option>)}
                </select>
              </div>
              <button className="btn-ghost" style={{ fontSize:12, marginLeft:"auto" }} onClick={() => showToast("Comparison exported to PDF")}>📄 Export</button>
            </div>
            {(() => {
              const d1 = getQData(cmpQ1);
              const d2 = getQData(cmpQ2);
              const metrics = [
                { l:"Reviews Sent",     v1:d1.sent,       v2:d2.sent },
                { l:"Submitted",        v1:d1.submitted,  v2:d2.submitted },
                { l:"Approved",         v1:d1.approved,   v2:d2.approved },
                { l:"Avg Hike %",       v1:d1.avgHike,    v2:d2.avgHike },
                { l:"Completion %",     v1:d1.completion, v2:d2.completion },
              ];
              return (
                <div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:20 }}>
                    {[{q:cmpQ1,d:d1,color:"#E8520A"},{q:cmpQ2,d:d2,color:"#3B82F6"}].map(({q,d,color}) => (
                      <div key={q} style={{ background:"#F8FAFC", borderRadius:12, padding:"18px", border:`2px solid ${color}22` }}>
                        <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:16, color, marginBottom:12 }}>{q}</div>
                        {[["Sent",d.sent],["Submitted",d.submitted],["Approved",d.approved],["Avg Hike",d.avgHike+"%"],["Completion",d.completion+"%"]].map(([l,v]) => (
                          <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}>
                            <span style={{ color:"#64748B" }}>{l}</span>
                            <span style={{ fontWeight:700, color:"#0D1B2A" }}>{v}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th style={{ textAlign:"center", color:"#E8520A" }}>{cmpQ1}</th>
                        <th style={{ textAlign:"center", color:"#3B82F6" }}>{cmpQ2}</th>
                        <th style={{ textAlign:"center" }}>Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      {metrics.map(m => {
                        const diff = m.v2 - m.v1;
                        return (
                          <tr key={m.l}>
                            <td style={{ fontWeight:500, fontSize:13 }}>{m.l}</td>
                            <td style={{ textAlign:"center", fontFamily:"'JetBrains Mono',monospace", fontWeight:700 }}>{m.v1}</td>
                            <td style={{ textAlign:"center", fontFamily:"'JetBrains Mono',monospace", fontWeight:700 }}>{m.v2}</td>
                            <td style={{ textAlign:"center" }}>
                              <span style={{ fontWeight:700, fontSize:12, color: diff>0?"#10B981":diff<0?"#EF4444":"#94A3B8" }}>
                                {diff>0?"▲":diff<0?"▼":"="} {Math.abs(diff)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            })()}
          </div>
        )}

        {/* ── Tab 4: Submission History ── */}
        {activeTab === 4 && (
          <div style={{ padding:"20px 24px" }}>
            <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:18, flexWrap:"wrap" }}>
              <span style={{ fontSize:12, color:"#64748B", fontWeight:600 }}>All {ALL_REVIEWS.length} review records across {allQuarters.length} quarters</span>
              <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
                <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Full submission history exported to PDF")}>📄 PDF</button>
                <button className="btn-ghost" style={{ fontSize:12 }} onClick={() => showToast("Full submission history exported to Excel")}>📊 Excel</button>
              </div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ minWidth:860 }}>
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Client</th>
                    <th>Quarter</th>
                    <th>Stakeholder</th>
                    <th>Status</th>
                    <th>Submitted</th>
                    <th>Hike Given</th>
                  </tr>
                </thead>
                <tbody>
                  {ALL_REVIEWS.slice().reverse().map(r => (
                    <tr key={r.id}>
                      <td>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <Avatar name={r.employee} size={26} />
                          <div>
                            <div style={{ fontWeight:600, fontSize:12 }}>{r.employee}</div>
                            <div style={{ fontSize:10, color:"#94A3B8" }}>{r.empId}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize:12, color:"#475569" }}>{r.client.split(" ")[0]}</td>
                      <td style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#475569" }}>{r.quarter}</td>
                      <td style={{ fontSize:12, color:"#64748B" }}>{r.stakeholder}</td>
                      <td><Badge status={r.status} /></td>
                      <td style={{ fontSize:12, color:"#475569", fontFamily:"'JetBrains Mono',monospace" }}>{r.submittedAt || "—"}</td>
                      <td style={{ fontFamily:"'JetBrains Mono',monospace", fontWeight:700, fontSize:12, color: r.hikeGiven ? "#10B981" : "#CBD5E1" }}>
                        {r.hikeGiven ? r.hikeGiven+"%" : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {toast && <Toast msg={toast} />}
    </div>
  );
};

// ─── Settings ─────────────────────────────────────────────────────────────────

const Settings = ({ topBarProps }) => {
  const [activeTab, setActiveTab]   = useState(0);
  const [toast,     setToast]       = useState("");
  const showToast = (msg, c) => { setToast({ msg, color:c||"#0D1B2A" }); setTimeout(() => setToast(""), 2800); };

  // ── User management state ──
  const [users, setUsers] = useState([
    { id:"U1", name:"Super Admin",   email:"admin@dolluz.com",    role:"Super Admin", status:"Active",   lastLogin:"Mar 07, 2026 09:12", avatar:"S" },
    { id:"U2", name:"Arjun K",       email:"arjun.k@dolluz.com",  role:"Admin",       status:"Active",   lastLogin:"Mar 07, 2026 08:55", avatar:"A" },
    { id:"U3", name:"Vijay S",       email:"vijay.s@dolluz.com",  role:"Sub-Admin",   status:"Active",   lastLogin:"Mar 06, 2026 17:30", avatar:"V" },
    { id:"U4", name:"Priya HR",      email:"priya.hr@dolluz.com", role:"HR Viewer",   status:"Active",   lastLogin:"Mar 05, 2026 11:00", avatar:"P" },
    { id:"U5", name:"Ravi Ops",      email:"ravi.ops@dolluz.com", role:"Viewer",      status:"Inactive", lastLogin:"Feb 20, 2026 09:00", avatar:"R" },
  ]);
  const [showAddUser, setShowAddUser] = useState(false);
  const [editUser,    setEditUser]    = useState(null);
  const [newUser,     setNewUser]     = useState({ name:"", email:"", role:"Viewer", status:"Active" });
  const ROLES = ["Super Admin","Admin","Sub-Admin","HR Viewer","Viewer"];
  const roleColor = r => ({ "Super Admin":"#E8520A","Admin":"#3B82F6","Sub-Admin":"#8B5CF6","HR Viewer":"#10B981","Viewer":"#94A3B8" }[r]||"#94A3B8");
  const roleBg    = r => ({ "Super Admin":"#FFF5F0","Admin":"#EFF6FF","Sub-Admin":"#F5F3FF","HR Viewer":"#F0FDF4","Viewer":"#F8FAFC" }[r]||"#F8FAFC");

  const saveUser = () => {
    if (!newUser.name || !newUser.email) { showToast("Name and email are required","#EF4444"); return; }
    if (editUser) {
      setUsers(p => p.map(u => u.id===editUser ? { ...u, ...newUser } : u));
      showToast(newUser.name + " updated");
    } else {
      setUsers(p => [...p, { ...newUser, id:"U"+uid(), lastLogin:"Never", avatar:newUser.name[0].toUpperCase() }]);
      showToast(newUser.name + " added — welcome email sent","#10B981");
    }
    setShowAddUser(false); setEditUser(null); setNewUser({ name:"", email:"", role:"Viewer", status:"Active" });
  };
  const toggleUserStatus = id => setUsers(p => p.map(u => u.id===id ? { ...u, status:u.status==="Active"?"Inactive":"Active" } : u));
  const resetPassword    = u => showToast("Password reset email sent to " + u.email,"#3B82F6");
  const deleteUser       = id => { setUsers(p => p.filter(u => u.id!==id)); showToast("User removed"); };

  // ── Announcements state ──
  const [announcements, setAnnouncements] = useState([
    { id:"AN1", title:"Q1 2026 EPR Cycle is now Active", body:"Review cycle has started. Please check your assigned employees and ensure stakeholders are notified.", author:"Super Admin", date:"Jan 15, 2026", priority:"High", read:3 },
    { id:"AN2", title:"New Scoring Weights Effective Q1 2026", body:"Competency weights have been updated. Quality of Delivery now carries 30% weight. Please review the Scoring module for details.", author:"Arjun K", date:"Jan 10, 2026", priority:"Medium", read:5 },
    { id:"AN3", title:"System Maintenance — Mar 10, 2026", body:"Portal will be unavailable from 2:00 AM to 4:00 AM IST for scheduled maintenance.", author:"Super Admin", date:"Mar 05, 2026", priority:"Low", read:4 },
  ]);
  const [newAnn, setNewAnn] = useState({ title:"", body:"", priority:"Medium" });
  const postAnnouncement = () => {
    if (!newAnn.title || !newAnn.body) { showToast("Title and message are required","#EF4444"); return; }
    setAnnouncements(p => [{ id:"AN"+uid(), ...newAnn, author:"Super Admin", date:"Mar 07, 2026", read:0 }, ...p]);
    setNewAnn({ title:"", body:"", priority:"Medium" });
    showToast("Announcement posted to all sub-users","#10B981");
  };
  const prioColor = p => ({ High:"#EF4444", Medium:"#F59E0B", Low:"#10B981" }[p]||"#94A3B8");
  const prioBg    = p => ({ High:"#FEF2F2", Medium:"#FFFBEB", Low:"#F0FDF4" }[p]||"#F8FAFC");

  // ── Security state ──
  const [sec, setSec] = useState({ sessionTimeout:"30", maxLoginAttempts:"5", lockoutDuration:"15", enforce2FA:false, passwordMinLen:"8", requireSpecialChar:true, requireUppercase:true, requireNumber:true, logoutOnClose:false });
  const updSec = (k,v) => setSec(p => ({ ...p, [k]:v }));

  // ── Profile state ──
  const [profile, setProfile] = useState({ name:"Super Admin", email:"admin@dolluz.com", phone:"9876543210", designation:"CEO", company:"Dolluz Corp", timezone:"IST (UTC+5:30)" });
  const [pwForm, setPwForm] = useState({ current:"", newpw:"", confirm:"" });

  const Tab = ({ i, label, icon }) => (
    <button onClick={() => setActiveTab(i)} style={{
      padding:"12px 18px", border:"none", cursor:"pointer", fontSize:12, fontWeight: activeTab===i ? 700 : 500,
      background: activeTab===i ? "#FFF5F0" : "#fff", color: activeTab===i ? "#E8520A" : "#475569",
      borderBottom: activeTab===i ? "2.5px solid #E8520A" : "2.5px solid transparent",
      display:"flex", alignItems:"center", gap:6, whiteSpace:"nowrap" }}>
      <span dangerouslySetInnerHTML={{ __html:icon }} /> {label}
    </button>
  );

  return (
    <div className="fade-in">
      <TopBar title="System Settings" subtitle="Admin panel — users, security, announcements, system config" {...topBarProps} />

      <div className="card" style={{ marginBottom:0, overflow:"hidden" }}>
        <div style={{ display:"flex", borderBottom:"1px solid #F1F5F9", overflowX:"auto" }}>
          <Tab i={0} label="User Management"   icon="&#128101;" />
          <Tab i={1} label="Security & Access"  icon="&#128274;" />
          <Tab i={2} label="Announcements"      icon="&#128226;" />
          <Tab i={3} label="My Profile"         icon="&#128100;" />
          <Tab i={4} label="System Config"      icon="&#9881;" />
        </div>

        {/* ── Tab 0: User Management ── */}
        {activeTab === 0 && (
          <div style={{ padding:"24px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <div>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#0D1B2A" }}>Portal Users</div>
                <div style={{ fontSize:12, color:"#64748B", marginTop:2 }}>Manage who can log in, their roles and permissions</div>
              </div>
              <button className="btn-primary" style={{ fontSize:12 }} onClick={() => { setEditUser(null); setNewUser({ name:"", email:"", role:"Viewer", status:"Active" }); setShowAddUser(true); }}>+ Add User</button>
            </div>

            {/* Role permission matrix */}
            <div style={{ background:"#F8FAFC", borderRadius:10, padding:"14px 18px", marginBottom:18, border:"1px solid #F1F5F9" }}>
              <div style={{ fontSize:12, fontWeight:700, color:"#475569", marginBottom:10 }}>Role Permission Matrix</div>
              <div style={{ overflowX:"auto" }}>
                <table style={{ minWidth:600, fontSize:11 }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign:"left", width:140 }}>Module</th>
                      {ROLES.map(r => <th key={r} style={{ textAlign:"center", color:roleColor(r) }}>{r}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Employee Database",  true, true, false, true, false],
                      ["Client Config",      true, true, true,  false, false],
                      ["Review Management",  true, true, true,  true,  true],
                      ["Scoring & Hikes",    true, true, false, false, false],
                      ["Cycle Scheduler",    true, true, true,  false, false],
                      ["Reports",            true, true, true,  true,  true],
                      ["Settings",           true, false, false, false, false],
                    ].map(([mod, ...perms]) => (
                      <tr key={mod}>
                        <td style={{ fontSize:12, fontWeight:500 }}>{mod}</td>
                        {perms.map((p,i) => (
                          <td key={i} style={{ textAlign:"center" }}>
                            {p ? <span style={{ color:"#10B981", fontWeight:700 }}>✓</span> : <span style={{ color:"#E2E8F0" }}>✗</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* User list */}
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Last Login</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,#E8520A,#FF8C5A)",
                          display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color:"#fff", flexShrink:0 }}>
                          {u.avatar}
                        </div>
                        <div>
                          <div style={{ fontWeight:600, fontSize:13 }}>{u.name}</div>
                          <div style={{ fontSize:11, color:"#94A3B8" }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{ background:roleBg(u.role), color:roleColor(u.role), borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600 }}>{u.role}</span>
                    </td>
                    <td>
                      <span style={{ background:u.status==="Active"?"#F0FDF4":"#F8FAFC", color:u.status==="Active"?"#10B981":"#94A3B8",
                        borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600 }}>{u.status}</span>
                    </td>
                    <td style={{ fontSize:12, color:"#475569" }}>{u.lastLogin}</td>
                    <td>
                      <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
                        <button className="btn-ghost" style={{ fontSize:11 }} onClick={() => { setEditUser(u.id); setNewUser({ name:u.name, email:u.email, role:u.role, status:u.status }); setShowAddUser(true); }}>Edit</button>
                        <button className="btn-ghost" style={{ fontSize:11 }} onClick={() => resetPassword(u)}>Reset Pwd</button>
                        <button className="btn-ghost" style={{ fontSize:11, color:u.status==="Active"?"#F59E0B":"#10B981" }} onClick={() => toggleUserStatus(u.id)}>
                          {u.status==="Active" ? "Deactivate" : "Activate"}
                        </button>
                        {u.role !== "Super Admin" && (
                          <button className="btn-ghost" style={{ fontSize:11, color:"#EF4444" }} onClick={() => deleteUser(u.id)}>Remove</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Add/Edit User Modal */}
            {showAddUser && (
              <div className="modal-overlay" onClick={e => { if(e.target===e.currentTarget) setShowAddUser(false); }}>
                <div className="modal" style={{ maxWidth:440 }}>
                  <div style={{ padding:"22px 26px", borderBottom:"1px solid #F1F5F9", display:"flex", justifyContent:"space-between" }}>
                    <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:16, color:"#0D1B2A" }}>
                      {editUser ? "Edit User" : "Add Portal User"}
                    </div>
                    <button onClick={() => setShowAddUser(false)} style={{ background:"none", border:"none", fontSize:20, cursor:"pointer", color:"#94A3B8" }}>&#215;</button>
                  </div>
                  <div style={{ padding:"22px 26px", display:"flex", flexDirection:"column", gap:14 }}>
                    {[["Full Name","name","text"],["Email Address","email","email"]].map(([l,k,t]) => (
                      <div key={k}>
                        <label style={{ fontSize:12, color:"#64748B", fontWeight:600, display:"block", marginBottom:5 }}>{l} *</label>
                        <input className="inp" type={t} value={newUser[k]} onChange={e => setNewUser(p => ({ ...p, [k]:e.target.value }))} placeholder={l} />
                      </div>
                    ))}
                    <div>
                      <label style={{ fontSize:12, color:"#64748B", fontWeight:600, display:"block", marginBottom:5 }}>Role *</label>
                      <select className="inp" value={newUser.role} onChange={e => setNewUser(p => ({ ...p, role:e.target.value }))}>
                        {ROLES.filter(r => r !== "Super Admin").map(r => <option key={r}>{r}</option>)}
                      </select>
                    </div>
                    <div style={{ background:"#F0FDF4", border:"1px solid #BBF7D0", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#166534" }}>
                      {editUser ? "Changes take effect immediately." : "A welcome email with login credentials will be sent automatically."}
                    </div>
                  </div>
                  <div style={{ padding:"0 26px 22px", display:"flex", gap:8 }}>
                    <button className="btn-primary" style={{ flex:1, justifyContent:"center" }} onClick={saveUser}>{editUser ? "Save Changes" : "Add User"}</button>
                    <button className="btn-secondary" onClick={() => setShowAddUser(false)}>Cancel</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Tab 1: Security & Access ── */}
        {activeTab === 1 && (
          <div style={{ padding:"24px" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
              {/* Password Policy */}
              <div>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:16 }}>Password Policy</div>
                {[
                  ["Minimum Length",     "passwordMinLen", "number"],
                  ["Max Login Attempts", "maxLoginAttempts","number"],
                  ["Lockout Duration (min)","lockoutDuration","number"],
                ].map(([l,k,t]) => (
                  <div key={k} style={{ marginBottom:14 }}>
                    <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>{l}</label>
                    <input className="inp" type={t} value={sec[k]} onChange={e => updSec(k,e.target.value)} style={{ maxWidth:120 }} />
                  </div>
                ))}
                {[
                  ["Require Special Character", "requireSpecialChar"],
                  ["Require Uppercase Letter",  "requireUppercase"],
                  ["Require Numeric Digit",     "requireNumber"],
                ].map(([l,k]) => (
                  <div key={k} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                    <input type="checkbox" checked={sec[k]} onChange={e => updSec(k,e.target.checked)} style={{ width:16, height:16 }} />
                    <label style={{ fontSize:13, color:"#475569", cursor:"pointer" }}>{l}</label>
                  </div>
                ))}
              </div>

              {/* Session & 2FA */}
              <div>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:16 }}>Session & Authentication</div>
                <div style={{ marginBottom:14 }}>
                  <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>Session Timeout (minutes)</label>
                  <input className="inp" type="number" value={sec.sessionTimeout} onChange={e => updSec("sessionTimeout",e.target.value)} style={{ maxWidth:120 }} />
                </div>
                {[
                  ["Enforce Two-Factor Auth (2FA)",  "enforce2FA"],
                  ["Auto-logout on browser close",    "logoutOnClose"],
                ].map(([l,k]) => (
                  <div key={k} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                    <input type="checkbox" checked={sec[k]} onChange={e => updSec(k,e.target.checked)} style={{ width:16, height:16 }} />
                    <label style={{ fontSize:13, color:"#475569", cursor:"pointer" }}>{l}</label>
                  </div>
                ))}
                <div style={{ marginTop:20, background:"#FEF2F2", border:"1px solid #FECACA", borderRadius:8, padding:"12px 14px" }}>
                  <div style={{ fontSize:12, fontWeight:700, color:"#991B1B", marginBottom:6 }}>Admin Login Security</div>
                  <div style={{ fontSize:12, color:"#7F1D1D" }}>Admin sessions require re-authentication after {sec.sessionTimeout} minutes of inactivity. Failed attempts beyond {sec.maxLoginAttempts} will lock the account for {sec.lockoutDuration} minutes.</div>
                </div>
                <div style={{ marginTop:16, background:"#F0FDF4", border:"1px solid #BBF7D0", borderRadius:8, padding:"12px 14px" }}>
                  <div style={{ fontSize:12, fontWeight:700, color:"#166534", marginBottom:6 }}>Audit Log</div>
                  {[
                    "Mar 07, 2026 09:12 — Super Admin logged in",
                    "Mar 07, 2026 08:55 — Arjun K logged in",
                    "Mar 06, 2026 17:30 — Vijay S updated employee record",
                    "Mar 06, 2026 16:00 — Super Admin added new user Priya HR",
                  ].map((l,i) => <div key={i} style={{ fontSize:11, color:"#166534", marginBottom:3 }}>{l}</div>)}
                </div>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, marginTop:16 }}>
              <button className="btn-primary" style={{ fontSize:12 }} onClick={() => showToast("Security settings saved","#10B981")}>Save Security Settings</button>
              <button className="btn-danger" style={{ fontSize:12 }} onClick={() => showToast("All active sessions terminated","#EF4444")}>Force Logout All Users</button>
            </div>
          </div>
        )}

        {/* ── Tab 2: Announcements ── */}
        {activeTab === 2 && (
          <div style={{ padding:"24px" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:20 }}>
              {/* Compose */}
              <div>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:16 }}>New Announcement</div>
                <div style={{ marginBottom:12 }}>
                  <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>Title *</label>
                  <input className="inp" value={newAnn.title} onChange={e => setNewAnn(p => ({ ...p, title:e.target.value }))} placeholder="Announcement title" />
                </div>
                <div style={{ marginBottom:12 }}>
                  <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>Priority</label>
                  <select className="inp" value={newAnn.priority} onChange={e => setNewAnn(p => ({ ...p, priority:e.target.value }))}>
                    {["High","Medium","Low"].map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom:16 }}>
                  <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>Message *</label>
                  <textarea className="inp" rows={5} value={newAnn.body}
                    onChange={e => setNewAnn(p => ({ ...p, body:e.target.value }))}
                    placeholder="Write your announcement here..."
                    style={{ resize:"vertical", fontFamily:"'DM Sans',sans-serif" }} />
                </div>
                <div style={{ background:"#EFF6FF", border:"1px solid #BFDBFE", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#1E40AF", marginBottom:14 }}>
                  Will be broadcast to all {users.filter(u => u.status==="Active").length} active portal users on the next login.
                </div>
                <button className="btn-primary" style={{ width:"100%", justifyContent:"center", fontSize:13 }} onClick={postAnnouncement}>
                  📢 Post Announcement
                </button>
              </div>
              {/* History */}
              <div>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:16 }}>Posted Announcements ({announcements.length})</div>
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {announcements.map(a => (
                    <div key={a.id} style={{ background:"#F8FAFC", borderRadius:10, padding:"14px 16px", border:"1px solid #F1F5F9",
                      borderLeft:`3px solid ${prioColor(a.priority)}` }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8 }}>
                        <div style={{ fontWeight:600, fontSize:13, color:"#0D1B2A", flex:1 }}>{a.title}</div>
                        <span style={{ background:prioBg(a.priority), color:prioColor(a.priority), borderRadius:20, padding:"2px 8px", fontSize:10, fontWeight:700, flexShrink:0 }}>{a.priority}</span>
                      </div>
                      <div style={{ fontSize:12, color:"#64748B", marginTop:5, lineHeight:1.6 }}>{a.body}</div>
                      <div style={{ display:"flex", justifyContent:"space-between", marginTop:8, fontSize:11, color:"#94A3B8" }}>
                        <span>{a.author} · {a.date}</span>
                        <span>{a.read} users read</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Tab 3: My Profile ── */}
        {activeTab === 3 && (
          <div style={{ padding:"24px" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
              {/* Profile info */}
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:20, padding:"16px", background:"linear-gradient(135deg,#0D1B2A,#1E3A5F)", borderRadius:12 }}>
                  <div style={{ width:54, height:54, borderRadius:"50%", background:"linear-gradient(135deg,#E8520A,#FF8C5A)",
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:800, color:"#fff", flexShrink:0 }}>S</div>
                  <div>
                    <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:16, color:"#fff" }}>{profile.name}</div>
                    <div style={{ fontSize:12, color:"rgba(255,255,255,.6)" }}>{profile.designation} · {profile.company}</div>
                    <div style={{ fontSize:11, color:"rgba(255,255,255,.4)", marginTop:2 }}>{profile.email}</div>
                  </div>
                </div>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:14 }}>Edit Profile</div>
                {[["Full Name","name"],["Phone","phone"],["Designation","designation"],["Company","company"],["Timezone","timezone"]].map(([l,k]) => (
                  <div key={k} style={{ marginBottom:12 }}>
                    <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>{l}</label>
                    <input className="inp" value={profile[k]} onChange={e => setProfile(p => ({ ...p, [k]:e.target.value }))} />
                  </div>
                ))}
                <div style={{ marginBottom:12 }}>
                  <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>Email (read-only)</label>
                  <input className="inp" value={profile.email} readOnly style={{ background:"#F8FAFC", color:"#94A3B8" }} />
                </div>
                <button className="btn-primary" style={{ width:"100%", justifyContent:"center", fontSize:13 }} onClick={() => showToast("Profile updated successfully","#10B981")}>Save Profile</button>
              </div>
              {/* Password change */}
              <div>
                <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:14 }}>Change Password</div>
                {[["Current Password","current"],["New Password","newpw"],["Confirm New Password","confirm"]].map(([l,k]) => (
                  <div key={k} style={{ marginBottom:12 }}>
                    <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>{l}</label>
                    <input className="inp" type="password" value={pwForm[k]} onChange={e => setPwForm(p => ({ ...p, [k]:e.target.value }))} placeholder={l} />
                  </div>
                ))}
                <div style={{ background:"#F8FAFC", borderRadius:8, padding:"12px 14px", marginBottom:16 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:"#475569", marginBottom:6 }}>Password Requirements:</div>
                  {["At least 8 characters","One uppercase letter","One number","One special character"].map((r,i) => (
                    <div key={i} style={{ fontSize:11, color:"#64748B", marginBottom:3 }}>✓ {r}</div>
                  ))}
                </div>
                <button className="btn-primary" style={{ width:"100%", justifyContent:"center", fontSize:13 }}
                  onClick={() => {
                    if (!pwForm.current || !pwForm.newpw) { showToast("All password fields are required","#EF4444"); return; }
                    if (pwForm.newpw !== pwForm.confirm) { showToast("New passwords do not match","#EF4444"); return; }
                    setPwForm({ current:"", newpw:"", confirm:"" });
                    showToast("Password changed successfully","#10B981");
                  }}>Update Password</button>

                <div style={{ marginTop:24, borderTop:"1px solid #F1F5F9", paddingTop:20 }}>
                  <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:14, color:"#0D1B2A", marginBottom:14 }}>Forgot Password Flow</div>
                  <div style={{ background:"#F0FDF4", border:"1px solid #BBF7D0", borderRadius:8, padding:"14px 16px", fontSize:12, color:"#166534", lineHeight:1.8 }}>
                    <strong>How it works:</strong><br/>
                    1. Click "Send Reset Link" below.<br/>
                    2. An OTP + reset link is emailed to your registered email.<br/>
                    3. OTP expires in 10 minutes.<br/>
                    4. After verification, set a new password.<br/>
                    5. All active sessions are invalidated.
                  </div>
                  <button className="btn-secondary" style={{ marginTop:12, width:"100%", justifyContent:"center", fontSize:12 }}
                    onClick={() => showToast("Password reset link sent to " + profile.email,"#3B82F6")}>
                    📧 Send Reset Link to My Email
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Tab 4: System Config ── */}
        {activeTab === 4 && (
          <div style={{ padding:"24px" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {[
                { title:"OTP Configuration",  icon:"&#128274;", fields:[["OTP Validity (minutes)","10"],["Max OTP attempts","3"],["Resend cooldown (seconds)","60"]] },
                { title:"Link Expiry",        icon:"&#9201;",   fields:[["Review link expiry (days)","30"],["Reactivation window (days)","7"],["OTP link expiry (minutes)","10"]] },
                { title:"Email Configuration",icon:"&#128231;", fields:[["SMTP / Service","SendGrid"],["Sender name","Dolluz Corp"],["Reply-to","admin@dolluz.com"]] },
                { title:"Branding",           icon:"&#127912;", fields:[["Company name","Dolluz Corp"],["Portal title","EPR Portal"],["Primary colour","#E8520A"]] },
              ].map((s, i) => (
                <div key={i} className="card" style={{ padding:"22px 24px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
                    <span style={{ fontSize:20 }} dangerouslySetInnerHTML={{ __html:s.icon }} />
                    <span style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#0D1B2A" }}>{s.title}</span>
                  </div>
                  {s.fields.map(([l,v],j) => (
                    <div key={j} style={{ marginBottom:14 }}>
                      <label style={{ fontSize:12, color:"#64748B", fontWeight:500, display:"block", marginBottom:5 }}>{l}</label>
                      <input defaultValue={v} />
                    </div>
                  ))}
                  <button className="btn-primary" style={{ marginTop:4, width:"100%", justifyContent:"center" }}
                    onClick={() => showToast(s.title + " saved","#10B981")}>Save</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {toast && (
        <div className="pop" style={{ position:"fixed", bottom:24, right:24, background: typeof toast==="object"?toast.color:"#0D1B2A",
          color:"#fff", padding:"12px 20px", borderRadius:10, fontSize:13, fontWeight:600,
          boxShadow:"0 8px 24px rgba(0,0,0,.25)", zIndex:999 }}>
          ✓ {typeof toast==="object" ? toast.msg : toast}
        </div>
      )}
    </div>
  );
};

// ─── Notification builder (derives from live state) ───────────────────────────

const buildNotifications = (employees, cycles) => {
  const notifs = [];
  const overdue = REVIEWS_DATA.filter(r => r.status === "Overdue");
  overdue.forEach(r => notifs.push({
    id: "ov_" + r.id, type:"overdue",
    title:"Overdue Review",
    body:`${r.employee}'s ${r.client.split(" ")[0]} review is overdue — stakeholder has not responded.`,
    page:"reviews", time:"Today"
  }));

  const leakers = employees.filter(e => gapPct(e) > 0);
  if (leakers.length > 0) notifs.push({
    id:"lk_all", type:"leakage",
    title:`Billing Leakage — ${leakers.length} Employee${leakers.length>1?"s":""}`,
    body:leakers.map(e => `${e.name.split(" ")[0]} (${gapPct(e)}% gap)`).join(", "),
    page:"resources", time:"Today"
  });

  const active = cycles.find(c => c.status === "Active");
  if (active) notifs.push({
    id:"cy_" + active.id, type:"deadline",
    title:`Active Cycle — ${active.q}`,
    body:`Review deadline is ${active.deadline}. ${active.sent - active.submitted} stakeholder${(active.sent-active.submitted)!==1?"s":""} yet to submit.`,
    page:"scheduler", time:"This week"
  });

  const submitted = REVIEWS_DATA.filter(r => r.status === "Submitted");
  if (submitted.length > 0) notifs.push({
    id:"sb_all", type:"submitted",
    title:`${submitted.length} Review${submitted.length>1?"s":""} Awaiting Approval`,
    body:submitted.map(r => r.employee.split(" ")[0]).slice(0,3).join(", ") + (submitted.length>3 ? ` +${submitted.length-3} more` : ""),
    page:"reviews", time:"Recently"
  });

  const pending = REVIEWS_DATA.filter(r => r.status === "Pending");
  if (pending.length > 0) notifs.push({
    id:"pd_all", type:"pending",
    title:`${pending.length} Reviews Not Yet Started`,
    body:`Stakeholders for ${pending.map(r=>r.employee.split(" ")[0]).slice(0,3).join(", ")} haven't opened their forms yet.`,
    page:"reviews", time:"This cycle"
  });

  const draft = cycles.filter(c => c.status === "Draft");
  if (draft.length > 0) notifs.push({
    id:"dr_all", type:"info",
    title:`${draft.length} Cycle${draft.length>1?"s":""} in Draft`,
    body:`${draft.map(c=>c.q).join(", ")} — activate when ready to begin sending review emails.`,
    page:"scheduler", time:"Pending"
  });

  return notifs;
};

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function Portal() {
  const [page,         setPage]         = useState("dashboard");
  const [clients,      setClients]      = useState(CLIENTS_INIT);
  const [employees,    setEmployees]    = useState(EMPLOYEES_INIT);
  const [cycles,       setCycles]       = useState(CYCLES_INIT);
  const [showNewCycle, setShowNewCycle] = useState(false);

  const leakageCount  = employees.filter(e => gapPct(e) > 0).length;
  const reviewCount   = REVIEWS_DATA.filter(r => ["Pending","Email Sent","In Progress","Overdue"].includes(r.status)).length;
  const notifications = buildNotifications(employees, cycles);

  const handleAddCycle = nc => {
    // The Scheduler's addCycle already guards activation, but cycles start as Draft here too
    setCycles(p => [...p, nc]);
    setShowNewCycle(false);
    setPage("scheduler");
    // Note: new cycle is Draft — user must go to Scheduler and Activate it there,
    // where the single-Active-cycle guard will enforce correctness
  };

  // Shared props passed to every page so TopBar is fully wired
  const topBarProps = {
    onNewCycle: () => setShowNewCycle(true),
    notifications,
    setPage,
  };

  const pages = {
    dashboard: <Dashboard  employees={employees} setPage={setPage} topBarProps={topBarProps} />,
    clients:   <ClientConfig clients={clients} setClients={setClients} employees={employees} topBarProps={topBarProps} />,
    resources: <AllocationPage clients={clients} employees={employees} setEmployees={setEmployees} topBarProps={topBarProps} />,
    employees: <EmployeeDatabase topBarProps={topBarProps} />,
    reviews:   <Reviews topBarProps={topBarProps} />,
    scoring:   <Scoring topBarProps={topBarProps} />,
    scheduler: <Scheduler employees={employees} cycles={cycles} setCycles={setCycles} topBarProps={topBarProps} />,
    reports:   <Reports topBarProps={topBarProps} employees={employees} />,
    settings:  <Settings topBarProps={topBarProps} />,
  };

  return (
    <>
      <FontLink />
      <div style={{ display:"flex", minHeight:"100vh", background:"#F0F4F8" }}>
        <Sidebar active={page} setActive={setPage} leakageCount={leakageCount} reviewCount={reviewCount} />
        <main style={{ marginLeft:236, flex:1, padding:"28px 32px", minHeight:"100vh" }}>
          {pages[page]}
        </main>
      </div>

      {/* Global New Review Cycle modal — accessible from every page */}
      {showNewCycle && (
        <NewCycleModal
          onAdd={handleAddCycle}
          onClose={() => setShowNewCycle(false)}
          existing={cycles}
        />
      )}
    </>
  );
}
