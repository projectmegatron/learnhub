# Production upgrade summary

## Solved in this version

- JWT access/refresh token API
- Password hashing with bcrypt
- RBAC protected backend routes
- Supabase persistent storage adapter
- In-memory fallback for local development
- Student registration and login
- Course creation by teacher
- Admin course approval route
- Student payment submission route
- Admin payment verification route
- Automatic enrollment unlock after verified payment
- Student written assignment submission route
- Teacher grading route
- Admin dashboard API with review queues
- Teacher/Admin AI route with human-review warning
- Supabase schema and seed SQL
- Vercel environment guide

## Not toy anymore

Without Supabase env it uses memory fallback for local preview. With Supabase env it stores real users, courses, enrollments, payments and submissions in database.
