import { useState } from "react";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'DM Sans',sans-serif;background:#0D1B2A;min-height:100vh;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
  .fade{animation:fadeUp .4s ease both;}
  ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-thumb{background:#E8520A55;border-radius:10px;}
`;

/* ─── Merge field filler (replaces tokens with real sample values) ─── */
const MERGE = {
  EmployeeName:     "Rajesh T",
  Quarter:          "Q1 2026",
  Year:             "2026",
  Deadline:         "March 31, 2026",
  ReviewLink:       "https://epr.dolluz.com/review?t=abc123xyz",
  StakeholderName:  "Dr. Priya Sharma",
  ClientName:       "HCL Healthcare",
  DeptName:         "Medical Billing",
  ResourceCount:    "6",
  ReminderNumber:   "1",
  TotalReminders:   "3",
  AdminNote:        "Please review and re-submit the corrected form.",
  SubmittedAt:      "March 06, 2026 at 3:42 PM",
  PortalLink:       "https://epr.dolluz.com/admin/reviews/RV010",
  RecipientName:    "Dr. Priya Sharma",
  SubmitterEmail:   "priya.sharma@hcl.com",
  IncludeScore:     "false",
  UserName:         "Vijay S",
  UserEmail:        "vijay.s@dolluz.com",
  TempPassword:     "Dolluz@2026!",
  UserRole:         "Sub-Admin",
  PortalURL:        "https://epr.dolluz.com/admin",
  Resource2:        "Priya S",
  Resource3:        "Mohan R",
  Resource4:        "Kavitha N",
  Link2:            "https://epr.dolluz.com/review?t=def456abc",
  Link3:            "https://epr.dolluz.com/review?t=ghi789def",
  Link4:            "https://epr.dolluz.com/review?t=jkl012ghi",
};

const fill = (str) => str.replace(/\{(\w+)\}/g, (_, k) => MERGE[k] || `{${k}}`);

/* ─── Shared email chrome ───────────────────────────────────────────── */
const EmailShell = ({ children, preheader = "" }) => (
  <div style={{ background: "#F0F4F8", padding: "0", fontFamily: "Georgia, 'Times New Roman', serif" }}>
    {/* Preheader (hidden in real email, shown here dimmed) */}
    <div style={{ background: "#E2E8F0", padding: "6px 24px", fontSize: 11, color: "#94A3B8", fontFamily: "sans-serif", letterSpacing: .3 }}>
      📧 Preheader: {preheader}
    </div>
    <table width="100%" cellPadding={0} cellSpacing={0} style={{ background: "#F0F4F8", padding: "32px 0" }}>
      <tbody><tr><td align="center">
        <table width="600" cellPadding={0} cellSpacing={0} style={{ maxWidth: 600, width: "100%" }}>
          <tbody>
            {/* Header */}
            <tr><td style={{
              background: "linear-gradient(135deg, #0D1B2A 0%, #1A3352 100%)",
              borderRadius: "16px 16px 0 0",
              padding: "28px 40px 24px",
            }}>
              <table width="100%" cellPadding={0} cellSpacing={0}><tbody><tr>
                <td>
                  <div style={{ fontFamily: "'Sora', Georgia, serif", fontWeight: 800, fontSize: 22, color: "#FFFFFF", letterSpacing: -0.5 }}>
                    Dolluz<span style={{ color: "#E8520A" }}>.</span>
                  </div>
                  <div style={{ fontFamily: "sans-serif", fontSize: 10, color: "#4A6FA5", fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginTop: 3 }}>
                    Employee Performance Review Portal
                  </div>
                </td>
                <td align="right">
                  <div style={{ fontFamily: "sans-serif", fontSize: 11, color: "#4A6FA5" }}>
                    Confidential · Internal Use Only
                  </div>
                </td>
              </tr></tbody></table>
            </td></tr>

            {/* Body */}
            <tr><td style={{ background: "#FFFFFF", padding: "0" }}>
              {children}
            </td></tr>

            {/* Footer */}
            <tr><td style={{
              background: "#F8FAFC",
              borderTop: "1px solid #E2E8F0",
              borderRadius: "0 0 16px 16px",
              padding: "24px 40px",
            }}>
              <table width="100%" cellPadding={0} cellSpacing={0}><tbody>
                <tr><td style={{ paddingBottom: 12 }}>
                  <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#94A3B8", lineHeight: 1.6 }}>
                    This is an automated message from the Dolluz EPR Portal. Please do not reply directly to this email.
                    For any queries, contact <span style={{ color: "#E8520A" }}>admin@dolluz.com</span>
                  </div>
                </td></tr>
                <tr><td style={{ borderTop: "1px solid #E2E8F0", paddingTop: 12 }}>
                  <table width="100%" cellPadding={0} cellSpacing={0}><tbody><tr>
                    <td style={{ fontFamily: "sans-serif", fontSize: 11, color: "#CBD5E1" }}>
                      © 2026 Dolluz Corp · EPR Portal · All rights reserved
                    </td>
                    <td align="right" style={{ fontFamily: "sans-serif", fontSize: 11, color: "#CBD5E1" }}>
                      Secured · Confidential
                    </td>
                  </tr></tbody></table>
                </td></tr>
              </tbody></table>
            </td></tr>
          </tbody>
        </table>
      </td></tr></tbody>
    </table>
  </div>
);

/* ─── Reusable inner components ─────────────────────────────────────── */
const HeroBanner = ({ icon, title, subtitle, color = "#E8520A" }) => (
  <div style={{ background: `linear-gradient(135deg, ${color}12 0%, ${color}06 100%)`, borderBottom: `3px solid ${color}`, padding: "32px 40px 28px" }}>
    <div style={{ fontSize: 36, marginBottom: 12 }}>{icon}</div>
    <div style={{ fontFamily: "'Sora', Georgia, serif", fontWeight: 800, fontSize: 24, color: "#0D1B2A", letterSpacing: -0.5, lineHeight: 1.2, marginBottom: 8 }}>{title}</div>
    <div style={{ fontFamily: "sans-serif", fontSize: 14, color: "#64748B", lineHeight: 1.6 }}>{subtitle}</div>
  </div>
);

const Body = ({ children }) => (
  <div style={{ padding: "28px 40px" }}>{children}</div>
);

const Para = ({ children, style = {} }) => (
  <p style={{ fontFamily: "sans-serif", fontSize: 14, color: "#374151", lineHeight: 1.7, marginBottom: 16, ...style }}>{children}</p>
);

const Divider = () => <div style={{ height: 1, background: "#F1F5F9", margin: "20px 0" }} />;

const InfoCard = ({ rows, color = "#E8520A" }) => (
  <table width="100%" cellPadding={0} cellSpacing={0} style={{ background: "#F8FAFC", border: `1.5px solid ${color}22`, borderRadius: 12, marginBottom: 20, overflow: "hidden" }}>
    <tbody>
      {rows.map(([label, value], i) => (
        <tr key={i} style={{ background: i % 2 === 0 ? "#F8FAFC" : "#FFFFFF" }}>
          <td style={{ padding: "10px 16px", fontFamily: "sans-serif", fontSize: 12, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: .6, width: 140, borderRight: "1px solid #F1F5F9" }}>{label}</td>
          <td style={{ padding: "10px 16px", fontFamily: "sans-serif", fontSize: 13, color: "#0D1B2A", fontWeight: 600 }}>{value}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const CtaButton = ({ text, href = "#", color = "#E8520A" }) => (
  <table cellPadding={0} cellSpacing={0} style={{ marginBottom: 8 }}><tbody><tr><td>
    <a href={href} style={{
      display: "inline-block", background: color,
      color: "#FFFFFF", fontFamily: "sans-serif", fontSize: 15, fontWeight: 700,
      padding: "14px 32px", borderRadius: 10, textDecoration: "none",
      letterSpacing: .3, boxShadow: `0 4px 16px ${color}44`,
    }}>{text} →</a>
  </td></tr></tbody></table>
);

const SmallNote = ({ children }) => (
  <p style={{ fontFamily: "sans-serif", fontSize: 11, color: "#94A3B8", lineHeight: 1.5, fontStyle: "italic" }}>{children}</p>
);

const StatusChip = ({ label, color, bg }) => (
  <span style={{ display: "inline-block", background: bg, color, fontFamily: "sans-serif", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 100, marginLeft: 8 }}>{label}</span>
);

/* ══════════════════════════════════════════════════════════════════════
   TEMPLATE 1 — Review Request (First)
══════════════════════════════════════════════════════════════════════ */
const T_ReviewRequest = () => (
  <EmailShell preheader={fill("Q1 2026 Performance Review — Your team at HCL Healthcare. 6 resources awaiting your review.")}>
    <HeroBanner icon="📋" title={fill("Q1 2026 Performance Review")} subtitle={fill("You have {ResourceCount} associates from HCL Healthcare awaiting your review this quarter.")} />
    <Body>
      <Para>Dear <strong>{fill("{StakeholderName}")}</strong>,</Para>
      <Para>
        It's time for the <strong>Q1 2026</strong> performance review cycle at <strong>HCL Healthcare</strong>. As the designated reviewer for your team, we kindly request you to complete the performance evaluations for the associates listed below.
      </Para>

      <InfoCard rows={[
        ["Client",   fill("{ClientName}")],
        ["Quarter",  fill("{Quarter}")],
        ["Department", fill("{DeptName}")],
        ["Deadline", fill("{Deadline}")],
      ]} />

      {/* Resource link list */}
      <div style={{ background: "#FAFBFF", border: "1.5px solid #E0E7FF", borderRadius: 12, padding: "20px 20px 12px", marginBottom: 20 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#6366F1", fontWeight: 700, textTransform: "uppercase", letterSpacing: .8, marginBottom: 14 }}>
          Your Team — Click Each Link to Review
        </div>
        {[
          [fill("{EmployeeName}"), "Reimbursement Coordinator", fill("{ReviewLink}")],
          [fill("{Resource2}"),    "Medical Biller",            fill("{Link2}")],
          [fill("{Resource3}"),    "Revenue Analyst",           fill("{Link3}")],
          [fill("{Resource4}"),    "Coding Specialist",         fill("{Link4}")],
        ].map(([name, role, link], i) => (
          <table key={i} width="100%" cellPadding={0} cellSpacing={0} style={{ marginBottom: 8, background: "#FFFFFF", border: "1px solid #E0E7FF", borderRadius: 8, overflow: "hidden" }}>
            <tbody><tr>
              <td style={{ padding: "11px 14px" }}>
                <div style={{ fontFamily: "sans-serif", fontSize: 13, fontWeight: 700, color: "#0D1B2A" }}>{name}</div>
                <div style={{ fontFamily: "sans-serif", fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{role}</div>
              </td>
              <td align="right" style={{ padding: "11px 14px" }}>
                <a href={link} style={{ display: "inline-block", background: "#E8520A", color: "#fff", fontFamily: "sans-serif", fontSize: 12, fontWeight: 700, padding: "7px 16px", borderRadius: 7, textDecoration: "none" }}>
                  Review Now
                </a>
              </td>
            </tr></tbody>
          </table>
        ))}
        <div style={{ fontFamily: "sans-serif", fontSize: 11, color: "#94A3B8", marginTop: 8, fontStyle: "italic" }}>
          Each link is unique per associate. Please use the individual links above.
        </div>
      </div>

      {/* How it works */}
      <div style={{ background: "#F0FDF4", border: "1.5px solid #BBF7D0", borderRadius: 12, padding: "16px 20px", marginBottom: 20 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#166534", fontWeight: 700, marginBottom: 10 }}>How it works</div>
        {[
          ["Click", "any review link above"],
          ["Enter",  "your work email for domain verification"],
          ["Enter",  "the 6-digit OTP sent to your inbox"],
          ["Complete", "the review form and submit"],
        ].map(([step, desc], i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 6, fontFamily: "sans-serif", fontSize: 13, color: "#374151" }}>
            <span style={{ background: "#E8520A", color: "#fff", borderRadius: "50%", width: 20, height: 20, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{i+1}</span>
            <span><strong>{step}</strong> {desc}</span>
          </div>
        ))}
      </div>

      <Divider />
      <SmallNote>Links expire on {fill("{Deadline}")} or immediately upon submission. Your progress is auto-saved — you may return anytime before the deadline.</SmallNote>
    </Body>
  </EmailShell>
);

/* ══════════════════════════════════════════════════════════════════════
   TEMPLATE 2 — Reminder
══════════════════════════════════════════════════════════════════════ */
const T_Reminder = () => (
  <EmailShell preheader="⏰ Gentle reminder — your Q1 2026 performance reviews are pending. Deadline approaching.">
    <HeroBanner icon="⏰" title="Friendly Reminder — Review Pending" subtitle={fill("Your Q1 2026 review for {EmployeeName} has not yet been submitted. The deadline is {Deadline}.")} color="#F59E0B" />
    <Body>
      <Para>Dear <strong>{fill("{StakeholderName}")}</strong>,</Para>
      <Para>
        We noticed that the performance review for <strong>{fill("{EmployeeName}")}</strong> is still pending. The submission deadline is <strong>{fill("{Deadline}")}</strong> — please complete it at your earliest convenience.
      </Para>

      {/* Urgency indicator */}
      <div style={{ background: "#FFFBEB", border: "1.5px solid #FDE68A", borderRadius: 12, padding: "16px 20px", marginBottom: 20, textAlign: "center" }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 13, color: "#92400E", fontWeight: 700, marginBottom: 4 }}>⚠️ Action Required Before {fill("{Deadline}")}</div>
        <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#B45309" }}>
          Your review link is still active and your progress has been saved.
        </div>
      </div>

      <InfoCard rows={[
        ["Employee", fill("{EmployeeName}")],
        ["Quarter",  fill("{Quarter}")],
        ["Client",   fill("{ClientName}")],
        ["Deadline", fill("{Deadline}")],
      ]} color="#F59E0B" />

      <CtaButton text="Complete Review Now" color="#F59E0B" />

      <Divider />
      <Para style={{ fontSize: 13, color: "#64748B" }}>
        If you have already submitted this review, please disregard this message. If you are experiencing any difficulty accessing the review form, please contact us at <span style={{ color: "#E8520A" }}>admin@dolluz.com</span>.
      </Para>
      <SmallNote>This is reminder {"{ReminderNumber}"} of {"{TotalReminders}"}. If this review is not submitted by {fill("{Deadline}")}, the Dolluz admin team will follow up directly.</SmallNote>
    </Body>
  </EmailShell>
);

/* ══════════════════════════════════════════════════════════════════════
   TEMPLATE 3 — Reactivation / Revision
══════════════════════════════════════════════════════════════════════ */
const T_Reactivation = () => (
  <EmailShell preheader={fill("Your review for {EmployeeName} has been re-opened for amendments. Please re-submit at your earliest.")}>
    <HeroBanner icon="🔄" title="Review Re-opened for Amendments" subtitle={fill("The Q1 2026 review for {EmployeeName} has been reactivated by the Dolluz admin team.")} color="#6366F1" />
    <Body>
      <Para>Dear <strong>{fill("{StakeholderName}")}</strong>,</Para>
      <Para>
        Following your earlier submission, the Dolluz admin team has re-opened the performance review for <strong>{fill("{EmployeeName}")}</strong> to allow for amendments. Please review the note below and re-submit at your earliest convenience.
      </Para>

      {/* Admin note */}
      <div style={{ background: "#EEF2FF", border: "1.5px solid #C7D2FE", borderLeft: "4px solid #6366F1", borderRadius: "0 12px 12px 0", padding: "16px 20px", marginBottom: 20 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 11, color: "#6366F1", fontWeight: 700, textTransform: "uppercase", letterSpacing: .8, marginBottom: 6 }}>Note from Dolluz Admin</div>
        <div style={{ fontFamily: "sans-serif", fontSize: 14, color: "#312E81", lineHeight: 1.6 }}>{fill("{AdminNote}")}</div>
      </div>

      <InfoCard rows={[
        ["Employee",   fill("{EmployeeName}")],
        ["Quarter",    fill("{Quarter}")],
        ["Re-opened",  fill("{SubmittedAt}")],
        ["Action",     "Please review, amend, and re-submit"],
      ]} color="#6366F1" />

      <CtaButton text="Open & Amend Review" color="#6366F1" />

      <Divider />
      <Para style={{ fontSize: 13, color: "#64748B" }}>
        Your previous responses have been preserved. You may update any responses before re-submitting. Once re-submitted, this link will expire permanently.
      </Para>
      <SmallNote>This reactivation link expires in 30 days or immediately upon re-submission.</SmallNote>
    </Body>
  </EmailShell>
);

/* ══════════════════════════════════════════════════════════════════════
   TEMPLATE 4 — Submission Confirmation
══════════════════════════════════════════════════════════════════════ */
const T_Confirmation = () => (
  <EmailShell preheader={fill("Thank you — your Q1 2026 review for {EmployeeName} has been received by the Dolluz team.")}>
    <HeroBanner icon="✅" title="Review Submitted Successfully" subtitle={fill("Thank you, {StakeholderName}. Your review for {EmployeeName} has been received.")} color="#10B981" />
    <Body>
      <Para>Dear <strong>{fill("{StakeholderName}")}</strong>,</Para>
      <Para>
        We have successfully received your performance review for <strong>{fill("{EmployeeName}")}</strong>. Thank you for taking the time to complete this evaluation — your feedback is invaluable to the Dolluz team.
      </Para>

      {/* Success summary */}
      <div style={{ background: "#F0FDF4", border: "1.5px solid #BBF7D0", borderRadius: 12, padding: "20px", marginBottom: 20 }}>
        {[
          ["✓", "17 performance criteria submitted"],
          ["✓", `Submitted on ${fill("{SubmittedAt}")}`],
          ["✓", "Review link has been securely closed"],
          ["✓", "Dolluz admin team has been notified"],
        ].map(([icon, text], i) => (
          <div key={i} style={{ fontFamily: "sans-serif", fontSize: 13, color: "#166534", display: "flex", alignItems: "center", gap: 10, padding: "6px 0", borderBottom: i < 3 ? "1px solid #BBF7D0" : "none" }}>
            <span style={{ color: "#10B981", fontWeight: 800, fontSize: 16 }}>{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>

      <InfoCard rows={[
        ["Employee",    fill("{EmployeeName}")],
        ["Quarter",     fill("{Quarter}")],
        ["Client",      fill("{ClientName}")],
        ["Submitted",   fill("{SubmittedAt}")],
        ["Status",      "Received — Pending Admin Approval"],
      ]} color="#10B981" />

      <Divider />
      <Para style={{ fontSize: 13, color: "#64748B" }}>
        If you need to make any amendments to this review, please reach out to the Dolluz admin team at <span style={{ color: "#E8520A", fontWeight: 600 }}>admin@dolluz.com</span>. Amendment requests are subject to admin approval and will be sent on the same email thread.
      </Para>
      <SmallNote>This is an automated confirmation. No further action is required from you at this time.</SmallNote>
    </Body>
  </EmailShell>
);

/* ══════════════════════════════════════════════════════════════════════
   TEMPLATE 5 — Admin Notification (on submission)
══════════════════════════════════════════════════════════════════════ */
const T_AdminNotify = () => (
  <EmailShell preheader={fill("ACTION: {EmployeeName}'s Q1 2026 review submitted by {StakeholderName} — pending your approval.")}>
    <HeroBanner icon="🔔" title="Review Submitted — Action Required" subtitle={fill("{StakeholderName} has submitted the Q1 2026 review for {EmployeeName}. Please review and approve in the portal.")} color="#3B82F6" />
    <Body>
      <Para>Hi <strong>Admin</strong>,</Para>
      <Para>
        A new performance review has been submitted and is awaiting your approval in the EPR Portal.
      </Para>

      <InfoCard rows={[
        ["Employee",    fill("{EmployeeName}")],
        ["Quarter",     fill("{Quarter}")],
        ["Client",      fill("{ClientName}")],
        ["Submitted By", fill("{StakeholderName}")],
        ["Submitted At", fill("{SubmittedAt}")],
        ["PDF Copy",    "Sent to stakeholder (as requested)"],
      ]} color="#3B82F6" />

      {/* Action buttons row */}
      <table cellPadding={0} cellSpacing={0} style={{ marginBottom: 20 }}><tbody><tr>
        <td style={{ paddingRight: 12 }}>
          <CtaButton text="Approve in Portal" color="#10B981" />
        </td>
        <td>
          <a href={fill("{PortalLink}")} style={{ display: "inline-block", background: "#F1F5F9", color: "#475569", fontFamily: "sans-serif", fontSize: 14, fontWeight: 600, padding: "13px 24px", borderRadius: 10, textDecoration: "none", border: "1.5px solid #E2E8F0" }}>
            View Full Review
          </a>
        </td>
      </tr></tbody></table>

      {/* Quick note on scoring */}
      <div style={{ background: "#FFF5F0", border: "1.5px solid #FED7C3", borderRadius: 12, padding: "14px 18px", marginBottom: 16 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#92400E", fontWeight: 700, marginBottom: 4 }}>🔒 Scoring — Internal Only</div>
        <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#B45309", lineHeight: 1.5 }}>
          The weighted score and suggested hike % for this review are available in the portal under <strong>Scoring &amp; Hikes</strong>. These figures are never shared with the stakeholder or employee.
        </div>
      </div>

      <Divider />
      <SmallNote>This notification was sent to all Admin and Super Admin users. To manage notification preferences, visit System Settings in the portal.</SmallNote>
    </Body>
  </EmailShell>
);

/* ══════════════════════════════════════════════════════════════════════
   TEMPLATE 6 — PDF Copy (Send a Copy checkbox)
══════════════════════════════════════════════════════════════════════ */
const T_PdfCopy = () => (
  <EmailShell preheader={fill("Your requested copy — Q1 2026 performance review for {EmployeeName} is attached as a PDF.")}>
    <HeroBanner icon="📎" title="Your Review Copy — PDF Attached" subtitle={fill("As requested, a copy of the completed Q1 2026 review for {EmployeeName} is attached to this email.")} color="#8B5CF6" />
    <Body>
      <Para>Dear <strong>{fill("{RecipientName}")}</strong>,</Para>
      <Para>
        As requested at the time of submission, please find attached the completed performance review for <strong>{fill("{EmployeeName}")}</strong> for <strong>{fill("{Quarter}")}</strong>.
      </Para>

      {/* Attachment visual */}
      <div style={{ background: "#F5F3FF", border: "1.5px solid #DDD6FE", borderRadius: 12, padding: "16px 20px", marginBottom: 20, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 48, height: 48, background: "#EF4444", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
          📄
        </div>
        <div>
          <div style={{ fontFamily: "sans-serif", fontSize: 14, fontWeight: 700, color: "#0D1B2A" }}>
            {fill("{EmployeeName}")} — Q1 2026 Performance Review.pdf
          </div>
          <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#7C3AED", marginTop: 3 }}>
            PDF · Dolluz Corp · Attached to this email
          </div>
        </div>
      </div>

      <InfoCard rows={[
        ["Employee",   fill("{EmployeeName}")],
        ["Quarter",    fill("{Quarter} {Year}")],
        ["Submitted",  fill("{SubmittedAt}")],
        ["Submitted By", fill("{SubmitterEmail}")],
        ["Score",      "Not included in this copy"],
      ]} color="#8B5CF6" />

      {/* Priority note */}
      <div style={{ background: "#FAFAFA", border: "1px solid #E2E8F0", borderRadius: 12, padding: "14px 18px", marginBottom: 16 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#64748B", lineHeight: 1.6 }}>
          <strong style={{ color: "#0D1B2A" }}>About this copy:</strong> This PDF was sent to you because the reviewer ticked the "Send a copy to my email" option before submitting. The <strong>overall performance score and hike recommendation</strong> are not included in this copy — those are internal to Dolluz only.
        </div>
      </div>

      <Divider />
      <Para style={{ fontSize: 13, color: "#64748B" }}>
        If you believe you received this email in error, or if you have questions about this review, please contact <span style={{ color: "#E8520A", fontWeight: 600 }}>admin@dolluz.com</span>.
      </Para>
      <SmallNote>This is an automated copy. The original review has been securely stored in the Dolluz EPR Portal.</SmallNote>
    </Body>
  </EmailShell>
);

/* ══════════════════════════════════════════════════════════════════════
   TEMPLATE 7 — New Portal User Welcome
   Trigger: Admin creates a new user in Settings > User Management
   Recipients: New admin_user (sub_admin, hr_viewer, viewer)
   Purpose: Delivers portal URL + temporary password + role context
══════════════════════════════════════════════════════════════════════ */
const T_WelcomeUser = () => (
  <EmailShell preheader={fill("Welcome to the Dolluz EPR Portal, {UserName}. Your {UserRole} access is ready.")}>
    <HeroBanner
      icon="🎉"
      title="Welcome to the EPR Portal"
      subtitle={fill("Your {UserRole} account has been created. Here are your login credentials.")}
      color="#0D1B2A"
    />
    <Body>
      <Para>Hi <strong>{fill("{UserName}")}</strong>,</Para>
      <Para>
        You have been granted <strong>{fill("{UserRole}")}</strong> access to the Dolluz Employee Performance Review (EPR) Portal.
        You can now log in and begin reviewing the resources and reports assigned to your role.
      </Para>

      {/* Credentials card */}
      <div style={{ background: "#F8FAFC", border: "1.5px solid #E2E8F0", borderRadius: 12, padding: "20px 24px", marginBottom: 20 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 11, color: "#64748B", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>Your Login Credentials</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {[
              ["Portal URL",   fill("{PortalURL}"),    "#3B82F6"],
              ["Email",        fill("{UserEmail}"),    "#0D1B2A"],
              ["Password",     fill("{TempPassword}"), "#E8520A"],
              ["Your Role",    fill("{UserRole}"),     "#8B5CF6"],
            ].map(([label, value, color]) => (
              <tr key={label} style={{ borderBottom: "1px solid #F1F5F9" }}>
                <td style={{ fontFamily: "sans-serif", fontSize: 12, color: "#64748B", padding: "10px 0", width: "30%" }}>{label}</td>
                <td style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 700, color, padding: "10px 0" }}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Security notice */}
      <div style={{ background: "#FEF2F2", border: "1.5px solid #FECACA", borderRadius: 12, padding: "14px 18px", marginBottom: 20, display: "flex", gap: 12 }}>
        <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>🔐</span>
        <div>
          <div style={{ fontFamily: "sans-serif", fontSize: 12, fontWeight: 700, color: "#991B1B", marginBottom: 4 }}>Action Required on First Login</div>
          <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#B91C1C", lineHeight: 1.6 }}>
            You will be prompted to change your temporary password immediately after signing in. Choose a strong password that meets the portal's security policy.
          </div>
        </div>
      </div>

      <CtaButton text="Sign In to EPR Portal" color="#0D1B2A" href={fill("{PortalURL}")} />

      <Divider />

      {/* Role capabilities summary */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 10 }}>What you can do as a <span style={{ color: "#8B5CF6" }}>{fill("{UserRole}")}</span>:</div>
        <div style={{ fontFamily: "sans-serif", fontSize: 12, color: "#4B5563", lineHeight: 1.8 }}>
          The portal contains Review Management, Scoring &amp; Hikes, Reports, and Cycle Scheduling tools. Your role determines which sections are read-only vs editable.
          Contact <span style={{ color: "#E8520A", fontWeight: 600 }}>admin@dolluz.com</span> if you need elevated permissions.
        </div>
      </div>

      <Para style={{ fontSize: 13, color: "#64748B" }}>
        If you did not expect this email or believe it was sent in error, please contact <span style={{ color: "#E8520A" }}>admin@dolluz.com</span> immediately so we can revoke the account.
      </Para>
    </Body>
  </EmailShell>
);

/* ─── Template registry ──────────────────────────────────────────────── */
const TEMPLATES = [
  {
    id: "request",
    label: "Review Request",
    icon: "📋",
    tag: "First send",
    tagColor: "#3B82F6",
    subject: fill("[Dolluz] {Quarter} Performance Review — Your Team ({ResourceCount} Resources)"),
    trigger: "Admin clicks 'Send Review' in portal",
    component: T_ReviewRequest,
  },
  {
    id: "reminder",
    label: "Reminder",
    icon: "⏰",
    tag: "Automated",
    tagColor: "#F59E0B",
    subject: fill("[Reminder] [Dolluz] {Quarter} Review Pending — Please Complete Before {Deadline}"),
    trigger: "Scheduled — 15 days & 5 days before deadline",
    component: T_Reminder,
  },
  {
    id: "reactivation",
    label: "Reactivation",
    icon: "🔄",
    tag: "On request",
    tagColor: "#6366F1",
    subject: fill("[Dolluz] Review Re-opened — {Quarter} {EmployeeName} — Please Amend"),
    trigger: "Admin reactivates an expired or submitted review",
    component: T_Reactivation,
  },
  {
    id: "confirm",
    label: "Confirmation",
    icon: "✅",
    tag: "On submit",
    tagColor: "#10B981",
    subject: fill("[Dolluz] Review Received — {Quarter} {EmployeeName}"),
    trigger: "Stakeholder submits the review form",
    component: T_Confirmation,
  },
  {
    id: "admin",
    label: "Admin Alert",
    icon: "🔔",
    tag: "Internal",
    tagColor: "#E8520A",
    subject: fill("[EPR Portal] Review Submitted — {EmployeeName} by {StakeholderName} — {Quarter}"),
    trigger: "Auto-sent to Admin on every submission",
    component: T_AdminNotify,
  },
  {
    id: "pdfcopy",
    label: "PDF Copy",
    icon: "📎",
    tag: "On request",
    tagColor: "#8B5CF6",
    subject: fill("[Dolluz] Review Response Copy — {EmployeeName} | {Quarter} {Year}"),
    trigger: "'Send a Copy' checkbox ticked — sent to up to 3 parties",
    component: T_PdfCopy,
  },
  {
    id: "welcome",
    label: "Welcome User",
    icon: "🎉",
    tag: "On user create",
    tagColor: "#0D1B2A",
    subject: fill("[Dolluz EPR] Welcome — Your Portal Access is Ready"),
    trigger: "Admin creates a new user in Settings > User Management",
    component: T_WelcomeUser,
  },
];

/* ─── Main App ───────────────────────────────────────────────────────── */
export default function EmailTemplates() {
  const [active, setActive] = useState("request");
  const tmpl = TEMPLATES.find(t => t.id === active);
  const Comp = tmpl.component;

  return (
    <>
      <style>{STYLE}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: "#0D1B2A", fontFamily: "'DM Sans', sans-serif" }}>

        {/* ── Sidebar ── */}
        <div style={{ width: 260, background: "#0A1520", padding: "24px 12px", flexShrink: 0, display: "flex", flexDirection: "column", gap: 4, borderRight: "1px solid rgba(255,255,255,.06)" }}>
          {/* Logo */}
          <div style={{ padding: "4px 10px 20px", borderBottom: "1px solid rgba(255,255,255,.06)", marginBottom: 8 }}>
            <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 20, color: "#fff", letterSpacing: -0.5 }}>
              Dolluz<span style={{ color: "#E8520A" }}>.</span>
            </div>
            <div style={{ fontSize: 10, color: "#4A6FA5", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginTop: 2 }}>
              Email Templates
            </div>
          </div>

          <div style={{ fontSize: 10, color: "#4A6FA5", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 10px 8px" }}>
          7 Templates
          </div>

          {TEMPLATES.map(t => (
            <div key={t.id} onClick={() => setActive(t.id)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "11px 12px",
              borderRadius: 10, cursor: "pointer", transition: "all .2s",
              background: active === t.id ? "rgba(232,82,10,.16)" : "transparent",
              borderLeft: active === t.id ? "3px solid #E8520A" : "3px solid transparent",
            }}>
              <span style={{ fontSize: 18 }}>{t.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: active === t.id ? "#fff" : "#8CA4BE" }}>{t.label}</div>
                <div style={{ fontSize: 10, marginTop: 1 }}>
                  <span style={{ background: t.tagColor + "33", color: t.tagColor, padding: "1px 6px", borderRadius: 100, fontWeight: 700, fontSize: 9, letterSpacing: .5 }}>{t.tag}</span>
                </div>
              </div>
              {active === t.id && <span style={{ color: "#E8520A", fontSize: 12 }}>▶</span>}
            </div>
          ))}

          {/* Merge fields hint */}
          <div style={{ marginTop: "auto", padding: "14px 12px", background: "rgba(232,82,10,.08)", borderRadius: 10, border: "1px solid rgba(232,82,10,.2)" }}>
            <div style={{ fontSize: 10, color: "#E8520A", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Merge Fields Active</div>
            {Object.entries(MERGE).slice(0, 5).map(([k, v]) => (
              <div key={k} style={{ fontSize: 10, color: "#4A6FA5", marginBottom: 3, fontFamily: "monospace" }}>
                <span style={{ color: "#E8520A" }}>{`{${k}}`}</span>
                <span style={{ color: "#2D5F8A" }}> → {v.length > 18 ? v.slice(0,18)+"…" : v}</span>
              </div>
            ))}
            <div style={{ fontSize: 9, color: "#2D5F8A", marginTop: 6, fontStyle: "italic" }}>+{Object.keys(MERGE).length - 5} more fields</div>
          </div>
        </div>

        {/* ── Preview area ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Top bar */}
          <div style={{ background: "#0A1520", borderBottom: "1px solid rgba(255,255,255,.06)", padding: "14px 24px", display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
            <span style={{ fontSize: 22 }}>{tmpl.icon}</span>
            <div>
              <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>{tmpl.label}</div>
              <div style={{ fontSize: 11, color: "#4A6FA5", marginTop: 1 }}>Trigger: {tmpl.trigger}</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ background: "#1A3352", border: "1px solid rgba(255,255,255,.1)", borderRadius: 8, padding: "8px 14px", maxWidth: 400 }}>
                <div style={{ fontSize: 9, color: "#4A6FA5", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 3 }}>Subject Line</div>
                <div style={{ fontFamily: "monospace", fontSize: 11, color: "#93C5FD", wordBreak: "break-all", lineHeight: 1.4 }}>{tmpl.subject}</div>
              </div>
            </div>
          </div>

          {/* Email preview */}
          <div style={{ flex: 1, overflow: "auto", padding: "24px" }} className="fade">
            <Comp key={active} />
          </div>
        </div>
      </div>
    </>
  );
}
