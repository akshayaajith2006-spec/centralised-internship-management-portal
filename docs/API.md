# API notes

Success: `{ "success": true, "data": ... }` (some actions return only success)
Failure: `{ "success": false, "error": { "code": "..." } }`

## Connecting from React (Vite)
Add to vite.config.js, then call relative paths like fetch('/api/auth/me'):

    server: { proxy: { '/api': 'http://localhost:5000' } }

Send JSON with the header Content-Type: application/json.
Login and register: 10 attempts per 15 minutes.

## Auth
- POST /api/auth/register {email, password (8+)}
- POST /api/auth/login {email, password}
- GET /api/auth/me
- POST /api/auth/logout

## Student
- GET /api/students/me
- PATCH /api/students/me {name, student_number, course, institution, phone?}
- POST /api/applications {area_of_interest, statement}
- GET /api/applications/me
- GET /api/assignments/me
- POST /api/assignments/:id/progress {progress_text}
- POST /api/documents (form-data field "file", PDF, max 2 MB)
- GET /api/certificates/me

## Mentor
- GET /api/mentor/assignments
- POST /api/assignments/:id/feedback {update_id, feedback, recommend_completion}

## Coordinator / admin
- GET /api/admin/summary
- GET /api/admin/applications?page=1
- PATCH /api/admin/applications/:id {status: approved|rejected, reason (needed to reject)}
- GET /api/admin/mentors
- GET /api/admin/unassigned-students
- GET, POST /api/projects ; PUT /api/projects/:id
  {title, description, capacity, start_date, end_date (YYYY-MM-DD), active}
- POST /api/projects/:id/assignments {student_id, mentor_id}
- POST /api/assignments/:id/complete
- POST /api/assignments/:id/certificate
- POST /api/certificates/:id/revoke

## Shared
- GET /api/assignments/:id/progress
- GET /api/documents ; GET /api/documents/:id/download (student, staff)
- GET /api/certificates/:id/download (student, staff)
- GET /api/certificates/verify/:token (public)
## Admin only
- GET /api/admin/users
- PATCH /api/admin/users/:id {role, is_active}

## Milestones
- GET /api/assignments/:id/milestones (assigned student and mentor, staff)
- POST /api/assignments/:id/milestones {title, due_date} (assigned mentor, staff)
- POST /api/assignments/:id/milestones/:milestoneId/done (assigned mentor, staff)
- Completion is blocked until every milestone is done.
