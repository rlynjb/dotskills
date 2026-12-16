# Opsgenie — On-Call Quick Reference

## Table of Contents

1. [Personal notification configuration](#1-personal-notification-configuration)
2. [Notification methods](#2-notification-methods)
3. [System architecture and responsibilities](#3-system-architecture-and-responsibilities)
4. [Roles and responsibilities](#4-roles-and-responsibilities)
5. [Immediate actions when receiving a call](#5-immediate-actions-when-receiving-a-call)
6. [On-call response reference workflow](#6-on-call-response-reference-workflow)
7. [Information to gather and document](#7-information-to-gather-and-document)
8. [Opsgenie alert actions](#8-opsgenie-alert-actions)
9. [Triage and decision-making](#9-triage-and-decision-making)
10. [When to involve other responders](#10-when-to-involve-other-responders)
11. [Teams on-call communication template](#11-teams-on-call-communication-template)
12. [Alert priority reference](#12-alert-priority-reference)
13. [Per-alert response checklist](#13-per-alert-response-checklist)
14. [Pre-shift readiness checklist](#14-pre-shift-readiness-checklist)
15. [Official Opsgenie documentation](#15-official-opsgenie-documentation)

---

## 1. Personal notification configuration

We configured two notification rules under **Settings → Notification Rules → New Alert** to differentiate critical alerts from regular alerts and minimize alert fatigue.

| Configuration | Rule 1 — Critical Alerts | Rule 2 — Default Alerts |
|---|---|---|
| Action | New Alert | New Alert |
| Condition | Priority equals P1 | Match all alerts |
| Applies to | P1 | P2–P5 |
| Voice call | ✅ | ❌ |
| Mobile push | ✅ | ✅ |
| SMS | ✅ | ✅ |
| Email | ✅ | ✅ |
| Notification delay | 0 minutes | 0 minutes |
| Repeat | ON | OFF |

**Configuration requirements:**

- Rule 1 must be positioned above Rule 2.
- Incoming Call Routing remains unchanged.
- Schedule Start and Schedule End remain unchanged.
- Confirm whether P2 alerts also require voice calls.

Opsgenie executes the first matching notification rule within each event type. See [notification preferences](https://support.atlassian.com/opsgenie/docs/create-and-manage-notification-preferences/).

## 2. Notification methods

| Method | Description |
|---|---|
| 📞 **Voice** | Automated phone call |
| 📱 **Mobile** | Opsgenie app push notification |
| 💬 **SMS** | Regular text message |
| ✉️ **Email** | Email containing alert information |

## 3. System architecture and responsibilities

<p align="center">
  <img src="assets/opsgenie/system-architecture.svg" alt="System architecture: integrations, alert creation, routing rules, escalation policies, on-call schedules, personal notification rules, and on-call engineer" width="460">
</p>

*Simplified architecture. Routing rules may also target an on-call schedule directly.*

### Supporting systems

| System | Responsibility |
|---|---|
| **Opsgenie** | Alert management, notification, routing, escalation and response tracking |
| **Microsoft Teams** | On-call communication, collaboration and escalation coordination |
| **Jira** | Issue tracking, change requests and implementation tracking |
| **GitLab / MR** | Code changes, merge requests and code review |

## 4. Roles and responsibilities

### 👤 Primary On-Call Engineer

*Response ownership*

- Receive and acknowledge alerts.
- Gather information and assess impact.
- Investigate and document findings.
- Coordinate resolution, escalation or ticket creation.
- Validate the outcome and close alerts when appropriate.

---

### 👥 Backup On-Call Engineer

*Fallback coverage and technical assistance*

- Respond when the primary on-call fails to respond within the escalation window.
- Provide additional troubleshooting assistance.
- Take over response ownership when necessary.

---

### 🔀 MR Reviewer / Technical Lead

*Technical oversight and validation*

- Provide technical guidance.
- Assist with complex technical decisions.
- Review proposed code changes and merge requests.
- Provide approvals within their designated authority.

## 5. Immediate actions when receiving a call

### Automated Opsgenie call

1. Answer the call.
2. Listen to the alert message.
3. Press **3 to acknowledge (ACK)**.
4. Open the Opsgenie mobile or web app.
5. Locate the alert and review its details.
6. Begin the on-call response workflow.

### Actual person calling through Opsgenie

1. Answer and confirm acceptance of the incoming call.
2. Listen to the caller's issue or request.
3. Gather relevant information.
4. Open the associated alert in Opsgenie.
5. Verify that the alert is acknowledged.
6. Add notes and begin triage.

Opsgenie automatically acknowledges the incoming-call alert when you confirm pickup of a routed call. See [incoming call routing](https://support.atlassian.com/opsgenie/docs/incoming-call-routing/).

### 📞 Phone dial-pad shortcuts

| Key | Action |
|:---:|---|
| 1 | Read alert description |
| 2 | Close alert |
| **🟢 3** | **Acknowledge (ACK)** |
| 4 | Escalate to next responder |
| 5 | List custom actions |
| 6 | Acknowledge all alerts |
| 7 | Take ownership of an acknowledged alert |
| \* | Replay options |
| 0 | End call |

*Available options depend on the alert's current state. Aggregated calls may offer different options.* See [voice and SMS notifications](https://support.atlassian.com/opsgenie/docs/send-voice-and-sms-notifications/).

**ACK means accepting responsibility for responding, not confirming that the issue has been resolved.**

## 6. On-call response reference workflow

<p align="center">
  <img src="assets/opsgenie/on-call-response-workflow.svg" alt="On-call response workflow: primary responder or backup, ACK, gather information, triage, document, communicate in Teams, decide to resolve, escalate or create a ticket, optional technical review, validate, document outcome and close" width="600">
</p>

### Legend

<p align="center">
  <img src="assets/opsgenie/workflow-legend.svg" alt="Blue: primary response activities. Orange: decision and escalation. Purple: collaboration and technical review. Green: resolution and validation. Gray: system activities and work tracking." width="600">
</p>

Critical incidents should be escalated immediately when warranted. Do not delay escalation until all documentation is completed.

## 7. Information to gather and document

### 📋 On-call intake template

| Field | Information to collect |
|---|---|
| Date and time | When was the issue reported or detected? |
| Reported by | Name, department, contact information |
| Application / service | LDC, Evo, Customer Portal, etc. |
| Environment | Production, staging, development |
| Issue / request | What happened or what is being requested? |
| Priority / severity | P1–P5 |
| Business impact | Affected users, functionality or operations |
| Evidence | Errors, logs, screenshots, existing tickets |
| Findings | Initial investigation results |
| Actions taken | Troubleshooting and communication |
| Next steps | Resolve, escalate, create ticket or handoff |

**Copyable notes template:**

```text
Date and time:
Reported by:
Application / service:
Environment:
Issue / request:
Priority / severity:
Business impact:
Evidence:
Findings:
Actions taken:
Next steps:
```

Use this information to populate the **Notes** section of the Opsgenie alert.

## 8. Opsgenie alert actions

| Action | Purpose |
|---|---|
| **ACK** | Acknowledge receipt |
| **Unack** | Reverse acknowledgment |
| **Add Note** | Document information, findings and progress |
| **Add Attachment** | Include supporting evidence |
| **Change Priority** | Adjust urgency based on assessed impact |
| **Add Responder** | Request assistance from another responder or team |
| **Escalate to Next** | Notify the next designated responder |
| **Assign** | Transfer alert ownership |
| **Snooze** | Temporarily defer notifications when appropriate |
| **Close** | End active alert tracking when closure criteria are met |

Available actions depend on your account permissions and team configuration. See [alert actions](https://support.atlassian.com/opsgenie/docs/how-to-use-alert-actions/) and [alert lifecycle](https://support.atlassian.com/opsgenie/docs/manage-alerts-through-their-lifecycle/).

## 9. Triage and decision-making

| Classification | Example | Next action |
|---|---|---|
| Critical incident | Production application unavailable | Immediate investigation and escalation |
| Technical issue | Feature malfunction or API failure | Troubleshoot and assess impact |
| Known recurring issue | Lingering slow database query | Review existing tickets, history and runbook |
| Service request | User needs assistance | Address or route to appropriate team |
| Change request | Configuration or functionality change | Discuss in Teams and create Jira ticket if required |
| Code defect | Bug requiring code modification | Jira ticket, implementation and MR review |
| Informational alert | Scheduled maintenance | Review and document as necessary |
| False positive | Alert without actual system failure | Validate, document and close |

## 10. When to involve other responders

| Scenario | Responder / Channel |
|---|---|
| Primary on-call does not respond | Backup On-Call |
| Additional troubleshooting assistance needed | Backup On-Call |
| Unfamiliar or recurring issue | Teams On-Call Chat |
| Critical production incident | Designated escalation responders + Teams |
| Complex technical decision | Technical Lead |
| Code changes require review | MR Reviewer |
| Production change requires approval | Designated approver |
| Issue requires follow-up implementation | Teams + Jira |
| Issue is within your knowledge and authority | Handle independently |

The backup on-call may be notified automatically through the team's escalation policy. Technical lead or MR reviewer involvement is conditional upon the issue.

## 11. Teams on-call communication template

Use the dedicated Teams on-call chat when an issue requires assistance, coordination, escalation, ticket creation or technical review.

```markdown
**On-Call Alert**

**Date/Time:**
**Priority:**
**Application/Service:**
**Environment:**

**Issue/Request:**
**Business Impact:**

**Findings:**
**Actions Taken:**

**Next Steps:**
**Assistance/Review Needed:**

**Opsgenie Alert Link:**
**Jira Ticket:**
**Merge Request:**
```

## 12. Alert priority reference

| Priority | Severity | Description |
|---|---|---|
| 🔴 **P1** | **Critical** | Major production outage or critical business impact |
| 🟠 **P2** | **High** | Significant functionality affected |
| 🟡 **P3** | **Moderate** | Limited impact or partial degradation |
| 🔵 **P4** | **Low** | Minor issue or non-urgent request |
| ⚪ **P5** | **Informational** | Minimal impact or awareness only |

Use your team's official severity definitions and response-time requirements in place of these general examples.

## 13. Per-alert response checklist

### ✅ On-call response checklist

- [ ] Receive and acknowledge (ACK) alert
- [ ] Open alert in Opsgenie
- [ ] Gather relevant information
- [ ] Assess severity, urgency and business impact
- [ ] Review existing tickets, logs and runbooks
- [ ] Add notes in Opsgenie
- [ ] Communicate in Teams if necessary
- [ ] Investigate or resolve the issue
- [ ] Involve Backup On-Call if assistance is required
- [ ] Escalate to Technical Lead if necessary
- [ ] Create Jira ticket if follow-up work is required
- [ ] Request MR review if code changes are required
- [ ] Validate resolution or accepted handoff
- [ ] Document final outcome and relevant links
- [ ] Close Opsgenie alert when appropriate

*Copy a fresh checklist for each alert.*

## 14. Pre-shift readiness checklist

### ✅ On-call readiness

- [ ] Verify Rule 1 and Rule 2 ordering
- [ ] Verify voice, SMS, mobile and email contact methods
- [ ] Test P1 and P2 notification delivery
- [ ] Confirm whether P2 requires voice calls
- [ ] Review Re-Notified Alert rules for unwanted calls
- [ ] Confirm primary on-call schedule
- [ ] Identify Backup On-Call Engineer
- [ ] Identify MR Reviewer / Technical Lead
- [ ] Review routing rules
- [ ] Review escalation policies and response windows
- [ ] Confirm access to Teams on-call chat
- [ ] Confirm Jira and repository access
- [ ] Confirm production access and permissions
- [ ] Locate monitoring dashboards and application runbooks
- [ ] Understand alert closure and handoff requirements

## 15. Official Opsgenie documentation

| Topic | Reference |
|---|---|
| Notification rules | [Notification preferences](https://support.atlassian.com/opsgenie/docs/create-and-manage-notification-preferences/) |
| Phone call actions | [Voice and SMS notifications](https://support.atlassian.com/opsgenie/docs/send-voice-and-sms-notifications/) |
| Incoming calls | [Incoming call routing](https://support.atlassian.com/opsgenie/docs/incoming-call-routing/) |
| Alert management | [Alert actions](https://support.atlassian.com/opsgenie/docs/how-to-use-alert-actions/) |
| Schedules and escalation | [On-call schedules](https://support.atlassian.com/opsgenie/docs/build-an-on-call-schedule/) |

---

**Core responsibility:** As the primary on-call engineer, you own the response process, not necessarily the technical solution. Your responsibility is to ensure that every alert is acknowledged, assessed, documented, and appropriately resolved or handed off.

This reference incorporates your team's primary on-call, backup on-call, MR reviewer/lead and dedicated Teams chat. Your actual escalation timings, approval authority, notification delivery and closure policies still need to be verified.
