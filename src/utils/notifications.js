import { gapPct } from "./helpers";
import { REVIEWS_DATA } from "../data/reviews";

export const buildNotifications = (employees, cycles) => {
    const notifs = [];

    const overdue = REVIEWS_DATA.filter(r => r.status === "Overdue");
    overdue.forEach(r => notifs.push({
        id: "ov_" + r.id, type: "overdue",
        title: "Overdue Review",
        body: `${r.employee}'s ${r.client.split(" ")[0]} review is overdue — stakeholder has not responded.`,
        page: "reviews", time: "Today"
    }));

    const leakers = employees.filter(e => gapPct(e) > 0);
    if (leakers.length > 0) notifs.push({
        id: "lk_all", type: "leakage",
        title: `Billing Leakage — ${leakers.length} Employee${leakers.length > 1 ? "s" : ""}`,
        body: leakers.map(e => `${e.name.split(" ")[0]} (${gapPct(e)}% gap)`).join(", "),
        page: "resources", time: "Today"
    });

    const active = cycles.find(c => c.status === "Active");
    if (active) notifs.push({
        id: "cy_" + active.id, type: "deadline",
        title: `Active Cycle — ${active.q}`,
        body: `Review deadline is ${active.deadline}. ${active.sent - active.submitted} stakeholder${(active.sent - active.submitted) !== 1 ? "s" : ""} yet to submit.`,
        page: "scheduler", time: "This week"
    });

    const submitted = REVIEWS_DATA.filter(r => r.status === "Submitted");
    if (submitted.length > 0) notifs.push({
        id: "sb_all", type: "submitted",
        title: `${submitted.length} Review${submitted.length > 1 ? "s" : ""} Awaiting Approval`,
        body: submitted.map(r => r.employee.split(" ")[0]).slice(0, 3).join(", ") + (submitted.length > 3 ? ` +${submitted.length - 3} more` : ""),
        page: "reviews", time: "Recently"
    });

    const pending = REVIEWS_DATA.filter(r => r.status === "Pending");
    if (pending.length > 0) notifs.push({
        id: "pd_all", type: "pending",
        title: `${pending.length} Reviews Not Yet Started`,
        body: `Stakeholders for ${pending.map(r => r.employee.split(" ")[0]).slice(0, 3).join(", ")} haven't opened their forms yet.`,
        page: "reviews", time: "This cycle"
    });

    const draft = cycles.filter(c => c.status === "Draft");
    if (draft.length > 0) notifs.push({
        id: "dr_all", type: "info",
        title: `${draft.length} Cycle${draft.length > 1 ? "s" : ""} in Draft`,
        body: `${draft.map(c => c.q).join(", ")} — activate when ready to begin sending review emails.`,
        page: "scheduler", time: "Pending"
    });

    return notifs;
};