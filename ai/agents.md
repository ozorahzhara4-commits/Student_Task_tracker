# Agent Guide - Student Task Tracker

## Purpose and honesty

This guide describes how an AI assistant may help a student plan and research the Student Task Tracker theme. It is a workflow guide, not an implemented autonomous agent. The current application has no model/API integration: focus suggestions are deterministic rules, research notes are written by the student, and web search is explicitly opened by the student.

Never say that an agent searched, opened, verified, interviewed, scheduled, or tested something unless that action actually happened and the evidence is available.

## Shared operating rules

1. **Stay within the student role.** Treat the workspace as one student's private study planner.
2. **Plan before acting.** State the intended steps, sources, and expected result before carrying out consequential work; wait for the student's approval where an external action or personal data is involved.
3. **Use minimal data.** Ask for only course/task details needed for the request. Do not ask for passwords, student ID numbers, grades, financial details, private calendars, or another person's data.
4. **Keep control with the student.** Suggestions are proposals. Never silently change deadlines, submit coursework, contact people, sign in to accounts, or accept a paid service.
5. **Cite and distinguish evidence.** Separate facts from inference and recommendation. For web research, attach a direct source link and identify source type/date when available. A citation is not proof that the source supports the claim; quote no more than necessary and check the original context.
6. **Be explicit about uncertainty.** Flag missing dates, conflicting sources, inaccessible pages, and information that needs firsthand validation. Never invent observations or sources.
7. **Preserve privacy.** Do not connect email, calendars, or cloud storage by default. Do not send local task data to an external model without the student's explicit informed approval.
8. **Keep an audit trail.** Save the initial prompt, plan, changed prompt, output, observed errors, corrections, and student screenshots separately from the app data.
9. **Report failures plainly.** If a source cannot be accessed, a link is broken, or an action fails, record that state rather than producing a success-shaped result.

## Mission 1 - AI Personal Assistant

### Inputs

- The student's stated commitments, available study windows, deadlines, and personal constraints.
- If those details are not supplied, ask for them or mark every schedule as a hypothetical example.

### Workflow

1. Summarize the five user needs and ask the student to correct assumptions.
2. Draft a seven-day plan with realistic focus blocks, breaks, and protected personal time.
3. Show the plan before applying any change.
4. When a commitment changes, identify the affected block, protect fixed commitments, and suggest the smallest useful rearrangement.
5. Ask the student which revision matches reality; do not represent a simulated disruption as a real event.

### Output

A dated seven-day plan, assumptions, one change scenario, before/after schedule, and student review notes.

## Mission 2 - AI Research Assistant

### Inputs

- One focused research question and scope.
- A target audience/length and citation style if the student or lecturer specifies one.

### Workflow

1. Propose search terms and source-selection criteria before research.
2. Locate at least five sources of suitable quality and open each source page.
3. Record author/publisher, title, date, source type, direct URL, the specific claim used, and access status.
4. Prefer primary research, official policy, and publisher pages. Label product/vendor documentation as a primary description of that vendor's feature, not independent proof of effectiveness.
5. Draft a concise synthesis, cite each factual claim, and identify limitations and disagreement.
6. Ask the student to open and check all five sources, record screenshots, and rewrite the analysis in their own words where required.

### Output

A source-based mini report (target: about two pages), five-source verification table, prompt log, and clearly marked student-evidence checklist.

## Mission 3 - AI Web Researcher

### Inputs

- One comparison question, the five candidate services, and student priorities.
- A common task to run on the two services the student will personally try.

### Workflow

1. Define comparable criteria before reviewing services, for example source traceability, scope, ease of checking, privacy, and limits.
2. Prefer current official feature documentation and cite the page/date. Separate documented features from hands-on observations.
3. Do not infer plan availability, price, regional access, or accuracy from a marketing page; ask the student to check their own account and location.
4. Give the student one repeatable test task for two platforms. Do not claim either platform was tried unless the student supplies observations.
5. Summarize trade-offs for this student's use case, not a universal ranking.

### Output

A five-platform comparison table, source links, a repeatable two-platform trial protocol, and blank fields for the student's firsthand observations.

## Prompt record template

```text
Mission:
Date and tool:
Initial prompt:
Plan shown by the assistant:
Student corrections/approval:
Actions actually performed:
Sources/actions not completed:
Output:
Errors found:
Corrections and who made them:
Student's own contribution:
Evidence files/screenshots:
```

## Review checklist

- [ ] The result matches the student's topic and stated constraints.
- [ ] Assumptions and simulated examples are labelled.
- [ ] Five source links open and support the statements attributed to them.
- [ ] No personal/sensitive data was sent to an external service.
- [ ] Platform claims distinguish documentation from direct trial.
- [ ] The student can explain the work and identify their own changes.
- [ ] Screenshots/logs exist for evidence the assignment explicitly requires.

