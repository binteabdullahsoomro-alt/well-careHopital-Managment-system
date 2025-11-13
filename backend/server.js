const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
app.use(cors());
app.use(bodyParser.json());

/* ========================
   DOCTORS CRUD
======================== */
app.get('/api/doctors', (req, res) => {
  db.all('SELECT * FROM doctors', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/doctors', (req, res) => {
  const { name, specialty } = req.body;
  db.run('INSERT INTO doctors (name, specialty) VALUES (?, ?)', [name, specialty], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, name, specialty });
  });
});

app.put('/api/doctors/:id', (req, res) => {
  const { name, specialty } = req.body;
  db.run('UPDATE doctors SET name=?, specialty=? WHERE id=?', [name, specialty, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Doctor updated' });
  });
});

app.delete('/api/doctors/:id', (req, res) => {
  db.run('DELETE FROM doctors WHERE id=?', req.params.id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Doctor deleted' });
  });
});

/* ========================
   APPOINTMENTS CRUD
======================== */
app.get('/api/appointments', (req, res) => {
  db.all('SELECT * FROM appointments ORDER BY created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/appointments', (req, res) => {
  const { patient_name, phone, department, date } = req.body;
  db.run('INSERT INTO appointments (patient_name, phone, department, date) VALUES (?, ?, ?, ?)',
    [patient_name, phone, department, date],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, patient_name, phone, department, date });
    });
});

app.put('/api/appointments/:id', (req, res) => {
  const { patient_name, phone, department, date } = req.body;
  db.run('UPDATE appointments SET patient_name=?, phone=?, department=?, date=? WHERE id=?',
    [patient_name, phone, department, date, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Appointment updated' });
    });
});

app.delete('/api/appointments/:id', (req, res) => {
  db.run('DELETE FROM appointments WHERE id=?', req.params.id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Appointment deleted' });
  });
});


/* ========================
   DOCTORS CRUD
======================== */
app.get('/api/doctors', (req, res) => {
  db.all('SELECT * FROM doctors', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/doctors', (req, res) => {
  const { name, specialty } = req.body;
  db.run('INSERT INTO doctors (name, specialty) VALUES (?, ?)', [name, specialty], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, name, specialty });
  });
});

app.put('/api/doctors/:id', (req, res) => {
  const { name, specialty } = req.body;
  db.run('UPDATE doctors SET name=?, specialty=? WHERE id=?', [name, specialty, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Doctor updated' });
  });
});

app.delete('/api/doctors/:id', (req, res) => {
  db.run('DELETE FROM doctors WHERE id=?', req.params.id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Doctor deleted' });
  });
});


/* ========================
   PATIENTS CRUD
======================== */
app.get('/api/patients', (req, res) => {
  db.all('SELECT * FROM patients', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/patients', (req, res) => {
  const { name, phone, age } = req.body;
  db.run('INSERT INTO patients (name, phone, age) VALUES (?, ?, ?)', [name, phone, age], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, name, phone, age });
  });
});

app.put('/api/patients/:id', (req, res) => {
  const { name, phone, age } = req.body;
  db.run('UPDATE patients SET name=?, phone=?, age=? WHERE id=?', [name, phone, age, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Patient updated' });
  });
});

app.delete('/api/patients/:id', (req, res) => {
  db.run('DELETE FROM patients WHERE id=?', req.params.id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Patient deleted' });
  });
});


/* ========================
   ROOT CHECK
======================== */
app.get('/', (req, res) => res.send('🏥 WellCare HMS API is running'));

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
