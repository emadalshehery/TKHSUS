const express = require('express');
const db = require('better-sqlite3')('takhassusi.db', { readonly: true });
const app = express();

app.get('/api/plans/:major', (req, res) => {
  const { major } = req.params;
  const levels = db.prepare('SELECT level, hours FROM levels WHERE major_id = ? ORDER BY level').all(major);
  if (!levels.length) return res.status(404).json({ error: 'unknown major' });
  const courses = db.prepare('SELECT level, name FROM courses WHERE major_id = ? ORDER BY id').all(major);
  res.json({
    plan: levels.map(l => courses.filter(c => c.level === l.level).map(c => c.name)),
    hours: levels.map(l => l.hours)
  });
});

app.use(express.static('public'));
app.listen(process.env.PORT || 3000, () => console.log('TKHSUS running'));
