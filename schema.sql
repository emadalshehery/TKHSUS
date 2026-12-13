CREATE TABLE majors (
  id   TEXT PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE levels (
  major_id TEXT NOT NULL REFERENCES majors(id),
  level    INTEGER NOT NULL,
  hours    INTEGER NOT NULL,
  PRIMARY KEY (major_id, level)
);
CREATE TABLE courses (
  id       INTEGER PRIMARY KEY,
  major_id TEXT NOT NULL,
  level    INTEGER NOT NULL,
  name     TEXT NOT NULL,
  FOREIGN KEY (major_id, level) REFERENCES levels(major_id, level)
);
