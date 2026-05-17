# LearnHub Authentication, RBAC & Journey Upgrade

## What changed

This version moves the project from a free role-switch demo toward a production-style LMS flow.

### 1. Authentication layer
- Added a dedicated login page.
- Added demo credentials for Student, Teacher and Admin.
- Session is persisted in localStorage for demo testing.
- Logout clears the session and returns the user to Home.

Demo accounts:

| Role | Email | Password |
|---|---|---|
| Student | student@learnhub.test | demo123 |
| Teacher | teacher@learnhub.test | demo123 |
| Admin | admin@learnhub.test | demo123 |

### 2. RBAC guards
Protected pages now require the correct role.

| Page | Allowed role |
|---|---|
| student-dashboard | Student |
| learning-page | Student |
| teacher-dashboard | Teacher |
| teacher-studio | Teacher |
| admin-dashboard | Admin |
| security-logs | Admin |

If a user opens a protected page without login, the app shows the login screen. If a logged-in user opens a page for another role, the app shows an RBAC access blocked page.

### 3. Student journey
- Course discovery: Law Education first.
- Free first module preview.
- Paid unlock after preview.
- MCQ gate after video.
- Written answer submission after module.
- Teacher rubric feedback and certificate flow.

### 4. Teacher journey
- Course outline builder.
- Video record/edit studio.
- PDF/text to MCQ/script workflow.
- Written submission review and rubric marking.
- AI agents for scripts, MCQ, assignments, prompts and notifications.

### 5. Admin journey
- User/RBAC command center.
- Course approval and free-preview policy review.
- Manual payment verification path.
- Fraud, DRM, copyright and account-sharing alerts.
- Admin AI recommendations.

## Production notes
This is still frontend/demo-auth. For real launch, connect it to Supabase/Auth.js or a NestJS backend with JWT, database-backed roles and server-side permission checks.
