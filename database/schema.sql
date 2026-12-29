CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student','coordinator','mentor','admin') NOT NULL DEFAULT 'student',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE student_profiles (
  user_id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  student_number VARCHAR(30) NOT NULL UNIQUE,
  course VARCHAR(100) NOT NULL,
  institution VARCHAR(150) NOT NULL,
  phone VARCHAR(20),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  area_of_interest VARCHAR(100) NOT NULL,
  statement VARCHAR(2000) NOT NULL,
  status ENUM('submitted','under_review','approved','rejected') NOT NULL DEFAULT 'submitted',
  submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  reviewed_by INT, reviewed_at TIMESTAMP NULL, decision_reason VARCHAR(500),
  active_student INT AS (IF(status='rejected', NULL, student_id)) UNIQUE,
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (reviewed_by) REFERENCES users(id)
);

CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description VARCHAR(2000) NOT NULL,
  capacity INT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE project_assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL UNIQUE,
  project_id INT NOT NULL,
  mentor_id INT NOT NULL,
  assigned_by INT NOT NULL,
  status ENUM('assigned','in_progress','submitted_for_review','completed') NOT NULL DEFAULT 'assigned',
  completed_by INT,
  completed_at TIMESTAMP NULL,
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (mentor_id) REFERENCES users(id),
  FOREIGN KEY (assigned_by) REFERENCES users(id),
  FOREIGN KEY (completed_by) REFERENCES users(id)
);

CREATE TABLE progress_updates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT NOT NULL,
  progress_text VARCHAR(2000) NOT NULL,
  submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  mentor_feedback VARCHAR(2000),
  feedback_at TIMESTAMP NULL,
  FOREIGN KEY (assignment_id) REFERENCES project_assignments(id)
);

CREATE TABLE certificates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT NOT NULL UNIQUE,
  certificate_number VARCHAR(40) NOT NULL UNIQUE,
  verification_token_hash CHAR(64) NOT NULL UNIQUE,
  issued_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  issued_by INT NOT NULL,
  revoked_at TIMESTAMP NULL,
  FOREIGN KEY (assignment_id) REFERENCES project_assignments(id),
  FOREIGN KEY (issued_by) REFERENCES users(id)
);
CREATE TABLE uploaded_documents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  owner_id INT NOT NULL,
  storage_key VARCHAR(100) NOT NULL UNIQUE,
  file_type VARCHAR(50) NOT NULL,
  size INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id)
);
CREATE TABLE audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  actor_id INT,
  action VARCHAR(255) NOT NULL,
  outcome INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE sessions (
  session_id VARCHAR(128) COLLATE utf8mb4_bin NOT NULL PRIMARY KEY,
  expires INT UNSIGNED NOT NULL,
  data MEDIUMTEXT COLLATE utf8mb4_bin
);
CREATE TABLE milestones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  due_date DATE NOT NULL,
  done_at TIMESTAMP NULL,
  FOREIGN KEY (assignment_id) REFERENCES project_assignments(id)
);
CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  message VARCHAR(255) NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
