**SSIT presentation note** — Use the standalone edition for offline judging. The landing showcase illustrates 78% readiness. The editable Manikanta K profile starts at 72%. Use Student Profile to flip the prototype card and Attendance to review subjects. In the browser demo, public links work only on the same browser and origin. References below to server storage, public sharing and Gemini apply to registered accounts on the full-stack edition.

# GRADENCE • Judge brief

## Problem and proposed solution

A transcript shows academic results. A repository shows work. A certificate shows participation. A student deciding how to spend the next free hour still has to connect all three to a career goal. GRADENCE brings these records into one editable profile and lets the student test a decision before committing time. Its intended impact is a clearer study plan and less repeated work when preparing applications. No placement outcome has been measured.

## Ten-slide outline

1. **GRADENCE — Beyond Academics. Towards Excellence.** Ask what a degree leaves out.
2. **The Problem** — Follow Manikanta between a transcript, a course tracker and a repository.
3. **Limitations of Existing Systems** — Show why a grade alone cannot identify a missing project skill.
4. **Our Proposed Solution** — Collect evidence, compare goals, choose a next step, share selected work.
5. **Platform Overview** — Walk through academics, projects, award vault, learning tasks, XP, timeline and résumé.
6. **Student Digital Twin and Skill DNA** — Rotate the core and connect proficiency to project evidence.
7. **AI Copilot and Future Simulator** — Test PyTorch and distinguish simulated progress from recorded progress.
8. **Technical Architecture** — Show the React client, Express boundary, SQLite storage and optional Gemini call.
9. **Live Demonstration and Real-World Impact** — Convert a scenario to a goal and preview a public identity.
10. **Future Scope and Conclusion** — Propose a consent-based campus pilot measuring goal completion and portfolio preparation time.

## Three-minute pitch

**0:00–0:30**

Imagine you are Manikanta, a second-year computer science student. You have a good academic record, a few projects and a folder full of certificates. You want to become an AI engineer. You have one free hour tonight. Do you revise for an exam, start another course or improve a project? Which of your current tools can help you make that decision?

**0:30–1:00**

This is GRADENCE. Manikanta’s overview brings together subject grades, learning activity and evidence of work. The score here is 72 out of 100. We show the weights because a score without an explanation is hard to act on. It is a planning aid. It cannot tell us whether Manikanta will get a job. Let’s open the Digital Twin and see what sits behind it.

**1:00–1:30**

Each orbiting node reflects part of the profile. Selecting technical skills takes us into Skill DNA. Manikanta has recorded Python and SQL. We can see the projects that use them, check proficiency levels and try a short quiz. In Career Navigator, the AI engineer path lists five requirements. Manikanta has recorded three. The two missing requirements are PyTorch and APIs.

**1:30–2:00**

Here is the decision we started with. What if Manikanta learns PyTorch? Watch the two columns. Coverage goes from three of five to four of five. The broader development score moves from 72 to 76. Those numbers answer different questions. We can turn this experiment into a learning goal. Manikanta still has to do the work and record the skill before the actual profile changes.

**2:00–2:30**

Now Manikanta can ask Gradence Copilot for a roadmap. With Gemini configured, the server supplies profile context. Today we can run entirely without an API key. The offline label tells you exactly what you are seeing. Local rules identify a gap and recommend practice. We can also bring an upcoming exam into the daily plan, or finish a learning task and watch progress update.

**2:30–3:00**

Finally, Manikanta chooses what another person can see. Let’s select a name, skills and completed projects. The preview shows the public page. Attendance and grades stay private. Manikanta can take the same work into a résumé, export a PDF and withdraw the public page at any time. Our next step would be to test this with a student group. Did they finish more of the goals they chose? Could they explain their work more clearly? That is what we want GRADENCE to help students do.

## Live sequence

1. Use Explore Live Demo. If already signed in to a demo, reset before presenting. Start Guided Demo.
2. Point out the baseline and upcoming exam. Select Next.
3. Drag the twin. Select Technical and explain the ring. Next opens Skill DNA.
4. Choose Python and point to related projects. Next opens Career Navigator.
5. Compare AI Engineer with Data Analyst. Leave AI Engineer selected for reproducibility.
6. Next opens Future Simulator. Select PyTorch once. Show 76 versus 72 and 80 versus 60. Create a learning goal, review and save.
7. Next opens Copilot. Request a 30-day roadmap. Read the mode aloud.
8. Next opens Portfolio Studio. Select Name, Skills and Projects, waiting for each save. Publish, open the local link and unpublish. Finish the tour.
9. Optional close. Export a résumé and show a newly completed task changing XP.

## Engineering and scoring

React and Three.js run in the browser. Express uses bcrypt, signed HTTP-only same-site cookies, Zod and rate limits. SQLite stores one versioned JSON document per user and a separate public projection in the same row. The JWT selects the owner. A conditional update rejects stale edits. Public reads use only the allowlisted projection. The Google Gen AI SDK runs on the server. Offline recommendations use target gaps and low grades. The model never writes directly to the profile.

Component percentages round before weighting and cap at 100. Technical skill levels sum to a maximum of 16 points, soft skills to 8. Each level contributes 1–4 points. Four completed projects, ten completed tasks and four achievements fill their respective categories. Credit-weighted CGPA times ten fills academics. Weights are 30% technical, 20% projects, 15% academics, 15% soft skills, 10% learning and 10% achievements. Role coverage counts exact case-insensitive skill names. XP derives from saved evidence, with 20 per completed task, 50 per completed project, 30 per award and 25 per passed skill quiz.

## Feasibility, limits and future scope

A single Node process and local database suit a laptop presentation. Before campus deployment, normalize records into relational tables, migrate to PostgreSQL, move media to scanned private object storage, add revocable sessions, email verification, data retention controls and server-graded assessments. Current demo accounts persist. Evidence is self-reported. The four short quizzes are illustrative. No certification verification, automatic extraction, streaming chat, separate XP ledger, full badge system, AI-scheduled planner, fullscreen twin, full skill tree, semester timeline filters or individual public timeline controls are implemented. Career descriptions and certification guidance are limited. The landing preview uses separate illustrative metrics. Notifications and timelines derive from current records. The system does not preserve an immutable event history.

## Twenty judge questions

1. **Why 3D?** It lets students select a dimension and inspect how its underlying records affect progress.
2. **What happens without WebGL?** The HTML node buttons and numeric breakdown remain available.
3. **How does simulation avoid changing records?** It scores a structured clone. Saving a goal adds a pending task.
4. **Why do the two percentages differ?** Readiness measures six categories. Coverage counts role requirements.
5. **Can a student inflate scores?** Exact duplicate names are blocked within categories and totals are capped. Misrepresentation is still possible.
6. **What is the academic formula?** Sum grade times credits and divide by total credits.
7. **How are incomplete projects handled?** They remain editable and contribute no completed-project points.
8. **Can reopening tasks farm XP?** No. XP is recalculated from current completion states.
9. **What backs the demo?** A browser-local dataset with fictional Manikanta K records.
10. **How do you isolate users?** Signed session identity scopes private queries and writes.
11. **Can a stale tab overwrite another?** The version check rejects stale writes with HTTP 409.
12. **What is shared publicly?** Explicitly enabled portfolio sections. Grades and attendance are excluded from the projection.
13. **Can someone revoke access?** Unpublishing clears the public projection. Prior copies cannot be recalled.
14. **Where is the API key?** Only in the backend environment.
15. **What happens during an AI outage?** A labelled deterministic response replaces the failed request.
16. **How do you avoid hallucinated credentials?** The model receives instructions and cannot edit records. Users must still check suggested text.
17. **Are certificates trusted?** No. Type and size checks cannot establish authenticity.
18. **How does the résumé export work?** jsPDF lays out editable sections as text with page breaks.
19. **What would break at scale?** Whole-document reads, inline files and SQLite write contention would become bottlenecks.
20. **How would you evaluate value?** Compare goal completion and time to prepare a portfolio before and after a voluntary pilot.

