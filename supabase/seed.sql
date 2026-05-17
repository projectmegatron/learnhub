-- LearnHub starter seed data. Run after schema.sql in Supabase SQL Editor.
-- Demo password for all accounts: demo123

insert into profiles (id, name, email, phone, role, avatar, password_hash, permissions, is_suspended)
values
('11111111-1111-1111-1111-111111111111', 'Student Demo', 'student@learnhub.test', '+8801700000001', 'student', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', '$2a$10$wt3o7vKNMn.1lp2Bq7/7M.519KzhoEH1Fz0BV8Epn.lcU/nE66VQy', '["browse_courses","view_free_preview","enroll_course","watch_paid_video","take_quiz","submit_assignment","view_certificate"]'::jsonb, false),
('22222222-2222-2222-2222-222222222222', 'Adv. Md. Rahman', 'teacher@learnhub.test', '+8801812555777', 'teacher', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80', '$2a$10$wt3o7vKNMn.1lp2Bq7/7M.519KzhoEH1Fz0BV8Epn.lcU/nE66VQy', '["create_course","record_video","edit_video","build_quiz","grade_submission","use_teacher_ai"]'::jsonb, false),
('33333333-3333-3333-3333-333333333333', 'LearnHub Admin', 'admin@learnhub.test', '+8801911111222', 'admin', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80', '$2a$10$wt3o7vKNMn.1lp2Bq7/7M.519KzhoEH1Fz0BV8Epn.lcU/nE66VQy', '["manage_users","approve_courses","verify_payments","view_security_logs","manage_ai_agents","handle_copyright_alerts"]'::jsonb, false)
on conflict (email) do nothing;

insert into courses (id, title, bangla_title, slug, category, price, status, owner_teacher_id, free_preview_module_count, free_preview_lesson_count, is_published)
values
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Bangladesh Law Mastery: PRB, CrPC, Penal Code & Evidence Act', 'বাংলাদেশ আইন শিক্ষা: পিআরবি, সিআরপিসি, দণ্ডবিধি ও সাক্ষ্য আইন', 'bangladesh-law-mastery', 'Law Education', 2500, 'approved', '22222222-2222-2222-2222-222222222222', 1, 3, true),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'School Textbook Pilot: Class 6 Bangla', 'বিদ্যালয় পাঠ্যবই পাইলট: ষষ্ঠ শ্রেণি বাংলা', 'school-textbook-class-6-bangla', 'School Textbook', 0, 'approved', '22222222-2222-2222-2222-222222222222', 1, 5, true)
on conflict (id) do nothing;

insert into enrollments (user_id, course_id, status)
values ('11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'active')
on conflict (user_id, course_id) do nothing;

insert into payments (user_id, course_id, amount, method, trx_id, status)
values ('11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 2500, 'manual_bkash', 'DEMO-VERIFIED-001', 'verified')
on conflict do nothing;
