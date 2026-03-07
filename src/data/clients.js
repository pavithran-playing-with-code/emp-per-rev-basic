export const CLIENT_COLORS = { CL001: "#E8520A", CL002: "#3B82F6", CL003: "#10B981", CL004: "#8B5CF6" };

export const CLIENTS_INIT = [
    {
        id: "CL001", code: "CL001", name: "HCL Healthcare", industry: "Healthcare", domain: "hcl.com",
        domains: ["hcl.com", "hcl.in"], status: "active",
        primaryContact: { name: "Dr. Arjun Nair", email: "arjun.nair@hcl.com", phone: "+91 98400 12345" },
        departments: [{ id: "D1", name: "Medical Coding" }, { id: "D2", name: "Medical Billing" }],
        stakeholders: [
            { id: "S1", name: "Dr. Arjun Nair", email: "arjun.nair@hcl.com", designation: "Senior Director", level: "client", deptId: null, active: true },
            { id: "S2", name: "Dr. Priya Sharma", email: "priya.sharma@hcl.com", designation: "VP Operations", level: "client", deptId: null, active: true },
            { id: "S3", name: "Meena Iyer", email: "meena.iyer@hcl.com", designation: "Dept Manager", level: "dept", deptId: "D1", active: true },
            { id: "S4", name: "Sundar Raj", email: "sundar.raj@hcl.com", designation: "Team Lead", level: "dept", deptId: "D2", active: false },
        ]
    },
    {
        id: "CL002", code: "CL002", name: "Verizon Consumer Group", industry: "Telecom", domain: "verizon.com",
        domains: ["verizon.com"], status: "active",
        primaryContact: { name: "Mark Stevens", email: "mark.stevens@verizon.com", phone: "+1 212 555 0191" },
        departments: [{ id: "D3", name: "Network Ops" }, { id: "D4", name: "Software Dev" }],
        stakeholders: [
            { id: "S5", name: "Mark Stevens", email: "mark.stevens@verizon.com", designation: "Director Engineering", level: "client", deptId: null, active: true },
            { id: "S6", name: "Lisa Romano", email: "lisa.romano@verizon.com", designation: "Sr. Manager", level: "dept", deptId: "D4", active: true },
        ]
    },
    {
        id: "CL003", code: "CL003", name: "City Union Bank", industry: "Banking", domain: "cityunionbank.com",
        domains: ["cityunionbank.com", "cub.co.in"], status: "active",
        primaryContact: { name: "Kavya Krishnan", email: "kavya.k@cityunionbank.com", phone: "+91 98765 43210" },
        departments: [{ id: "D5", name: "IT & Systems" }, { id: "D6", name: "Digital Banking" }],
        stakeholders: [
            { id: "S7", name: "Kavya Krishnan", email: "kavya.k@cityunionbank.com", designation: "Senior Manager IT", level: "client", deptId: null, active: true },
        ]
    },
    {
        id: "CL004", code: "CL004", name: "Tata Motors", industry: "Automobile", domain: "tatamotors.com",
        domains: ["tatamotors.com"], status: "onboarding",
        primaryContact: { name: "Rohit Sharma", email: "rohit.sharma@tatamotors.com", phone: "+91 99001 88234" },
        departments: [{ id: "D7", name: "Supply Chain Tech" }],
        stakeholders: []
    },
];