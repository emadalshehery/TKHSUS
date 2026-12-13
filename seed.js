const fs = require('fs');
const db = require('better-sqlite3')('takhassusi.db');
const { KKU_PLANS, KKU_LEVEL_HOURS } = new Function(
  fs.readFileSync('plans-kku.js', 'utf8') + ';return {KKU_PLANS,KKU_LEVEL_HOURS}')();
const names = { cs:'علوم الحاسب', ce:'هندسة الحاسب', is:'نظم المعلومات', sec:'الأمن السيبراني',
  civil:'الهندسة المدنية', elec:'الهندسة الكهربائية', ind:'الهندسة الصناعية', mech:'الهندسة الميكانيكية' };

db.pragma('foreign_keys = ON');
db.exec('DROP TABLE IF EXISTS courses; DROP TABLE IF EXISTS levels; DROP TABLE IF EXISTS majors;');
db.exec(fs.readFileSync('schema.sql', 'utf8'));

const addMajor = db.prepare('INSERT INTO majors VALUES (?,?)');
const addLevel = db.prepare('INSERT INTO levels VALUES (?,?,?)');
const addCourse = db.prepare('INSERT INTO courses (major_id, level, name) VALUES (?,?,?)');

db.transaction(() => {
  for (const [id, plan] of Object.entries(KKU_PLANS)) {
    addMajor.run(id, names[id]);
    plan.forEach((courses, i) => {
      addLevel.run(id, i + 1, KKU_LEVEL_HOURS[id][i]);
      courses.forEach(c => addCourse.run(id, i + 1, c));
    });
  }
})();
console.log(db.prepare('SELECT COUNT(*) n FROM courses').get().n, 'courses seeded');
