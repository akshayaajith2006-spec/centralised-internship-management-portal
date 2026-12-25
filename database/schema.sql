CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student','coordinator','mentor','admin') NOT NULL DEFAULT 'student',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS student_profiles (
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
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (mentor_id) REFERENCES users(id),
  FOREIGN KEY (assigned_by) REFERENCES users(id)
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
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (project_id) REFERENCES projects(id),
  FOREIGN KEY (mentor_id) REFERENCES users(id),
  FOREIGN KEY (assigned_by) REFERENCES users(id)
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

ALTER TABLE project_assignments
  ADD completed_by INT, ADD completed_at TIMESTAMP NULL,
  ADD FOREIGN KEY (completed_by) REFERENCES users(id);
  CREATE TABLE progress_updates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT NOT NULL,
  progress_text VARCHAR(2000) NOT NULL,
  submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  mentor_feedback VARCHAR(2000),
  feedback_at TIMESTAMP NULL,
  FOREIGN KEY (assignment_id) REFERENCES project_assignments(id)
);

ALTER TABLE project_assignments
  ADD completed_by INT, ADD completed_at TIMESTAMP NULL,
  ADD FOREIGN KEY (completed_by) REFERENCES users(id);
  