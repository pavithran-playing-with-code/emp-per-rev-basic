export const QUARTER_DEF = {
    1: { label: "Q1 (Jan–Mar)", start: "01-01", end: "03-31", months: "Jan–Mar" },
    2: { label: "Q2 (Apr–Jun)", start: "04-01", end: "06-30", months: "Apr–Jun" },
    3: { label: "Q3 (Jul–Sep)", start: "07-01", end: "09-30", months: "Jul–Sep" },
    4: { label: "Q4 (Oct–Dec)", start: "10-01", end: "12-31", months: "Oct–Dec" },
};

export const CYCLES_INIT = [
    {
        id: "CY2501", q: "Q1 2025", year: 2025, quarter: 1, start: "2025-01-10", deadline: "2025-03-31", r1: "2025-03-10", r2: "2025-03-22", status: "Closed", sent: 8, submitted: 8, closed: true,
        emailHistory: [
            { at: "Jan 10, 2025 09:00", type: "Review Request", recipients: 8, notes: "Initial Q1 2025 trigger — 8 stakeholders" },
            { at: "Mar 10, 2025 09:00", type: "Reminder 1", recipients: 3, notes: "3 stakeholders yet to open form" },
            { at: "Mar 22, 2025 09:00", type: "Reminder 2", recipients: 1, notes: "Final nudge — 1 outstanding" },
            { at: "Mar 28, 2025 16:00", type: "Cycle Closed", recipients: 8, notes: "Q1 2025 closed — all 8 submitted & approved" },
        ]
    },
    {
        id: "CY2502", q: "Q2 2025", year: 2025, quarter: 2, start: "2025-04-01", deadline: "2025-06-30", r1: "2025-06-10", r2: "2025-06-22", status: "Closed", sent: 8, submitted: 8, closed: true,
        emailHistory: [
            { at: "Apr 01, 2025 09:00", type: "Review Request", recipients: 8, notes: "Q2 2025 cycle initiated" },
            { at: "Jun 10, 2025 09:00", type: "Reminder 1", recipients: 2, notes: "2 stakeholders pending" },
            { at: "Jun 25, 2025 11:30", type: "Cycle Closed", recipients: 8, notes: "Q2 2025 closed — all 8 approved" },
        ]
    },
    {
        id: "CY2503", q: "Q3 2025", year: 2025, quarter: 3, start: "2025-07-01", deadline: "2025-09-30", r1: "2025-09-10", r2: "2025-09-22", status: "Closed", sent: 10, submitted: 10, closed: true,
        emailHistory: [
            { at: "Jul 01, 2025 09:00", type: "Review Request", recipients: 10, notes: "Q3 2025 — Aniket T now scoped across 2 clients" },
            { at: "Sep 10, 2025 09:00", type: "Reminder 1", recipients: 4, notes: "4 stakeholders yet to submit" },
            { at: "Sep 22, 2025 09:00", type: "Reminder 2", recipients: 1, notes: "1 stakeholder outstanding — Mark Stevens" },
            { at: "Sep 29, 2025 14:00", type: "Cycle Closed", recipients: 10, notes: "Q3 2025 closed — all 10 approved" },
        ]
    },
    {
        id: "CY2504", q: "Q4 2025", year: 2025, quarter: 4, start: "2025-10-01", deadline: "2025-12-31", r1: "2025-12-10", r2: "2025-12-22", status: "Closed", sent: 10, submitted: 10, closed: true,
        emailHistory: [
            { at: "Oct 01, 2025 09:00", type: "Review Request", recipients: 10, notes: "Q4 2025 cycle triggered" },
            { at: "Dec 10, 2025 09:00", type: "Reminder 1", recipients: 3, notes: "3 stakeholders pending at R1" },
            { at: "Dec 22, 2025 09:00", type: "Reminder 2", recipients: 1, notes: "Kavya Krishnan — final reminder" },
            { at: "Dec 30, 2025 17:00", type: "Cycle Closed", recipients: 10, notes: "Q4 2025 closed — all 10 submitted & approved" },
        ]
    },
    {
        id: "CY001", q: "Q1 2026", year: 2026, quarter: 1, start: "2026-01-15", deadline: "2026-03-31", r1: "2026-03-15", r2: "2026-03-25", status: "Active", sent: 10, submitted: 3, closed: false,
        emailHistory: [
            { at: "Jan 15, 2026 09:00", type: "Review Request", recipients: 10, notes: "Initial Q1 2026 trigger" },
            { at: "Mar 15, 2026 09:00", type: "Reminder 1", recipients: 7, notes: "Sent to 7 pending stakeholders" },
            { at: "Mar 06, 2026 14:22", type: "Submission Confirm", recipients: 1, notes: "Prashant G review confirmed" },
        ]
    },
    { id: "CY002", q: "Q2 2026", year: 2026, quarter: 2, start: "2026-04-01", deadline: "2026-06-30", r1: "2026-06-15", r2: "2026-06-25", status: "Scheduled", sent: 0, submitted: 0, closed: false, emailHistory: [] },
    { id: "CY003", q: "Q3 2026", year: 2026, quarter: 3, start: "2026-07-01", deadline: "2026-09-30", r1: "2026-09-15", r2: "2026-09-25", status: "Scheduled", sent: 0, submitted: 0, closed: false, emailHistory: [] },
    { id: "CY004", q: "Q4 2026", year: 2026, quarter: 4, start: "2026-10-01", deadline: "2026-12-31", r1: "2026-12-15", r2: "2026-12-25", status: "Scheduled", sent: 0, submitted: 0, closed: false, emailHistory: [] },
];