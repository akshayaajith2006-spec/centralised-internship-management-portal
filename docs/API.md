# API notes

Base URL (local): `http://localhost:5000/api`

## General rules
- Send `credentials: 'include'` with every request (login uses a cookie, valid for 1 hour).
- Allowed frontend origin: `http://localhost:5173`.
- Send JSON with `Content-Type: application/json`. For file upload, do NOT set Content-Type.
- Success: `{ "success": true, "data": ... }` (some actions return only `success`).
- Failure: `{ "success": false, "error": { "code": "...", "message": "..." } }` (`message` is not always present).
- Login and register: 10 attempts per 15 minutes. A 429 (too many requests) reply is not JSON.

## Common errors
| Status | Code | Meaning |
|---|---|---|
| 401 | NOT_LOGGED_IN | Log in first |
| 403 | FORBIDDEN | Wrong role, or not your record |
| 403 | BAD_ORIGIN | Request from a site that is not allowed |
| 400 | INVALID_INPUT | Missing or invalid field |
| 400 / 500 | SERVER_ERROR | Broken request or server fault |

Roles: `student`, `mentor`, `coordinator`, `admin`. "Staff" below means coordinator or admin.

## Auth
| Route | Send | Returns in `data` | Errors |
|---|---|---|---|
| POST /auth/register | email, password (8 to 72) | id (201) | INVALID_INPUT, 409 EMAIL_TAKEN |
| POST /auth/login | email, password | id, role | 401 BAD_LOGIN |
| GET /auth/me | | id, role | 401 |
| POST /auth/logout | | (success only) | |

Register does not save a name. Save it with PATCH /students/me.

## Student
| Route | Send | Returns in `data` | Errors |
|---|---|---|---|
| GET /students/me | | name, student_number, course, institution, phone (or null) | |
| PATCH /students/me | name (100), student_number (30), course (100), institution (150), phone (20, optional) | the saved profile | 409 STUDENT_NUMBER_TAKEN |
| POST /applications | area_of_interest (100), statement (2000) | id, status (201) | 409 PROFILE_REQUIRED, 409 ALREADY_APPLIED |
| GET /applications/me | | list: id, area_of_interest, statement, status, decision_reason, submitted_at | |
| GET /assignments/me | | list: id, student_id, status, title, description, start_date, end_date, mentor_email | |
| POST /assignments/:id/progress | progress_text (2000) | id (201) | 403 if not yours or completed |
| POST /documents | form-data field `file`, PDF, max 2 MB | id (201) | BAD_UPLOAD, PDF_ONLY |
| GET /certificates/me | | list: id, certificate_number, revoked_at, student_id, name, title, start_date, end_date | |

## Mentor
| Route | Send | Returns in `data` | Errors |
|---|---|---|---|
| GET /mentor/assignments | | same fields as /assignments/me | |
| POST /assignments/:id/feedback | update_id (number, the progress `id`), feedback (2000), recommend_completion (true/false) | (success only) | 403 if not your student or completed |

## Staff
| Route | Send | Returns in `data` | Errors |
|---|---|---|---|
| GET /admin/summary | | list: status, total | |
| GET /admin/applications?page=1 | | 20 per page: id, status, area_of_interest, statement, submitted_at, name, student_number, course, institution | |
| PATCH /admin/applications/:id | status (approved or rejected), reason (max 500, needed to reject) | (success only) | 409 NOT_PENDING |
| GET /admin/mentors | | list: id, email | |
| GET /admin/unassigned-students | | list: student_id, name, area_of_interest | |
| GET /admin/assignments | | list: id, student_id, student_name, status, title, mentor_email, certificate_id, certificate_number, revoked_at | |
| GET /projects | | list: id, title, description, capacity, start_date, end_date, active (1/0) | |
| POST /projects | title (150), description (2000), capacity (number 1 to 1000), start_date, end_date (YYYY-MM-DD), active (true/false) | id (201) | |
| PUT /projects/:id | all the fields above | (success only) | 404 NOT_FOUND |
| POST /projects/:id/assignments | student_id, mentor_id (numbers) | id (201) | 409 NOT_ELIGIBLE, PROJECT_FULL, ALREADY_ASSIGNED |
| POST /assignments/:id/complete | | (success only) | 409 NOT_ELIGIBLE, NOT_STARTED |
| POST /assignments/:id/certificate | | id, certificate_number (201) | 409 NOT_COMPLETED, ALREADY_ISSUED |
| POST /certificates/:id/revoke | | (success only) | 409 NOT_ACTIVE |

Completion needs: mentor recommended it, every progress update has feedback, every milestone is done.

## Admin only
| Route | Send | Returns in `data` | Errors |
|---|---|---|---|
| GET /admin/users | | list: id, email, role, is_active (1/0), created_at | |
| PATCH /admin/users/:id | role AND is_active (must be true/false, not 1/0) | (success only) | 404 NOT_FOUND, 409 CANNOT_CHANGE_SELF |

## Shared
| Route | Who | Returns |
|---|---|---|
| GET /assignments/:id/progress | that student, their mentor, staff | list including id, assignment_id, progress_text, mentor_feedback, feedback_at (empty list if not yours) |
| GET /assignments/:id/milestones | that student, their mentor, staff | list: id, title, due_date, done_at |
| POST /assignments/:id/milestones (title, due_date) | their mentor, staff | id (201). 409 ALREADY_COMPLETED |
| POST /assignments/:id/milestones/:milestoneId/done | their mentor, staff | success. 409 NOT_PENDING |
| GET /documents | student (own), staff (all) | list: id, owner_id, size, created_at |
| GET /documents/:id/download | student (own), staff | PDF file. 404 NOT_FOUND |
| GET /certificates/:id/download | student (own), staff | PDF file. 404 NOT_FOUND, 410 REVOKED |
| GET /certificates/verify/:token | public, 30 per minute | valid, certificate_number, name, project. 404 INVALID_CERTIFICATE |

For downloads, use a normal link to the full address, not `response.json()`.

## Health
GET /health and GET /health/db
