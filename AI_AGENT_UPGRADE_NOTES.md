# LearnHub AI Agent Upgrade Notes

This build upgrades the AI Agent Center for the law-first LMS roadmap.

## New / Improved Agents

### Teacher-side agents
- Course Architect Agent: builds course → milestone → module → lesson → quiz → assignment structure.
- Video Script Writer: creates Bangla-first lesson scripts with hook, explanation, case study, recap and CTA.
- PDF to MCQ Agent: creates MCQs, answer keys, difficulty level and explanations from pasted PDF text.
- Question Bank Builder: creates video MCQ, written assignment, rubric, model answer and viva questions.
- Legal Citation Verifier: flags legal/citation/source gaps for teacher review.
- Assignment Feedback Assistant: prepares rubric-based feedback drafts for teachers.
- Video Creation Planner: scene plan, slide outline, recording checklist and B-roll ideas.
- Video Edit Assistant: trim, caption, blur, recap and HLS-ready export checklist.
- Subtitle & Translation Agent: Bangla subtitle, English summary, transcript and chapter split.
- Image Prompt Maker: course thumbnail, lesson illustration and slide background prompts.
- AI Prompt Coach: teaches teachers/admins how to write effective prompts.
- Notification Writer: creates SMS, email and push messages.

### Admin-side agents
- Admin Recommendation Agent: identifies pending marking, low completion, payment issues and content gaps.
- Fraud & Copyright Watchdog: detects multi-device/IP anomalies, suspicious payments and copyright risks.
- Course Approval Reviewer: checks syllabus, preview policy, copyright declaration, quiz quality and certificate rules.
- Pricing & Growth Agent: recommends pricing, coupons, free-to-paid conversion and payment reminders.
- Support Triage Agent: classifies payment/video/assignment support tickets and drafts replies.
- AI Prompt Coach and Notification Writer are also available to admins.

## UX Improvements

- Agent category badges: Content, Assessment, Media, Admin, Growth, Support.
- Agent workflow pipeline chips for each agent.
- Difficulty selector: Beginner, Standard, Advanced, Exam-focused.
- Output format selector: Draft, Checklist, JSON, Table.
- Question/item count selector.
- Copy generated output button.
- Teacher/Admin-specific AI job queue.
- Human review and copyright/safety reminders.

## Current Implementation

This is still front-end simulation/demo mode, but the structure is ready for real backend integration.

Recommended backend integration:
- LLM API: OpenAI / Claude / Gemini
- PDF/OCR: pdf-parse, Tesseract, Google Vision or AWS Textract
- Vector search: pgvector / Pinecone / Qdrant
- Queue worker: BullMQ + Redis
- Storage: Cloudflare R2 / S3
- Video: FFmpeg + HLS + DRM provider
- Notifications: SMS + email + push queue
- Fraud: device fingerprint, session log and payment risk scoring
- Copyright: similarity checker + source declaration workflow

## Verified

- npm install
- npm run build
- npx tsc --noEmit
