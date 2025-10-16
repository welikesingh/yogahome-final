// client/src/App.js
import React, { useEffect, useState } from "react";
import './App.css';
import {
  listInstructors, addInstructor, deleteInstructor,
  listCustomers, addCustomer, deleteCustomer, toggleCustomer,
  listPackages, addPackage, deletePackage,
  listClasses, addClass, deleteClass,
  listAttendance, addAttendance, deleteAttendance, toggleAttendance
} from './api';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [darkMode, setDarkMode] = useState(false);

  const [instructors, setInstructors] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    (async () => {
      try {
        const [is, cs, ps, sc, at] = await Promise.all([
          listInstructors(),
          listCustomers(),
          listPackages(),
          listClasses(),
          listAttendance()
        ]);
        setInstructors(is);
        setCustomers(cs);
        setPackages(ps);
        setSchedule(sc);
        setAttendance(at);
      } catch (e) {
        console.error('Initial fetch failed:', e);
      }
    })();
  }, []);

  const navigation = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'instructors', label: 'Instructors', icon: '🧘‍♀️' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'packages', label: 'Packages', icon: '📦' },
    { id: 'schedule', label: 'Schedule', icon: '📅' },
    { id: 'attendance', label: 'Attendance', icon: '✅' }
  ];

  return (
    <div className="app-container">
      <button
        className="theme-toggle"
        onClick={() => setDarkMode(v => !v)}
        title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <header className="app-header">
        <h1 className="app-title">Yoga Studio Management</h1>
        <nav className="nav">
          {navigation.map(item => (
            <button
              key={item.id}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="content">
        {currentPage === 'home' && <Home
          instructors={instructors} customers={customers}
          packages={packages} schedule={schedule}
        />}

        {currentPage === 'instructors' && <Instructors
          instructors={instructors}
          setInstructors={setInstructors}
        />}

        {currentPage === 'customers' && <Customers
          customers={customers}
          setCustomers={setCustomers}
          packages={packages}
        />}

        {currentPage === 'packages' && <Packages
          packages={packages}
          setPackages={setPackages}
        />}

        {currentPage === 'schedule' && <Schedule
          schedule={schedule}
          setSchedule={setSchedule}
          instructors={instructors}
        />}

        {currentPage === 'attendance' && <Attendance
          attendance={attendance}
          setAttendance={setAttendance}
          customers={customers}
          schedule={schedule}
        />}
      </main>
    </div>
  );
}

function Home({ instructors, customers, packages, schedule }) {
  return (
    <div>
      <h2 className="section-title">Welcome to Yoga Studio</h2>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-number">{instructors.length}</div><div className="stat-label">Active Instructors</div></div>
        <div className="stat-card"><div className="stat-number">{customers.filter(c => c.status === 'Active').length}</div><div className="stat-label">Active Members</div></div>
        <div className="stat-card"><div className="stat-number">{packages.length}</div><div className="stat-label">Available Packages</div></div>
        <div className="stat-card"><div className="stat-number">{schedule.length}</div><div className="stat-label">Upcoming Classes</div></div>
      </div>
      <div className="card">
        <h3 className="card-title">Today's Schedule</h3>
        <div className="card-content">
          {schedule.slice(0, 3).map(cls => (
            <div key={cls._id} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
              <strong>{cls.className}</strong> with {cls.instructor} at {cls.time}
              <span className="badge badge-success" style={{ marginLeft: '1rem' }}>
                {cls.enrolled}/{cls.capacity} enrolled
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Instructors({ instructors, setInstructors }) {
  const [form, setForm] = useState({ name: '', specialty: '', experience: '', email: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.specialty) return;
    const created = await addInstructor(form);
    setInstructors([created, ...instructors]);
    setForm({ name: '', specialty: '', experience: '', email: '' });
  };

  const remove = async (id) => {
    await deleteInstructor(id);
    setInstructors(instructors.filter(i => i._id !== id));
  };

  return (
    <div>
      <h2 className="section-title">Instructors Management</h2>
      <div className="form-container">
        <h3>Add New Instructor</h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Name *</label>
              <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Specialty *</label>
              <select className="form-select" value={form.specialty} onChange={e => setForm({ ...form, specialty: e.target.value })} required>
                <option value="">Select specialty</option>
                <option>Hatha Yoga</option><option>Vinyasa Flow</option><option>Yin Yoga</option><option>Power Yoga</option><option>Restorative Yoga</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Experience</label><input className="form-input" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
          </div>
          <button type="submit" className="btn btn-primary">➕ Add Instructor</button>
        </form>
      </div>

      <table className="data-table">
        <thead><tr><th>Name</th><th>Specialty</th><th>Experience</th><th>Email</th><th>Actions</th></tr></thead>
        <tbody>
          {instructors.map(i => (
            <tr key={i._id}>
              <td>{i.name}</td><td>{i.specialty}</td><td>{i.experience}</td><td>{i.email}</td>
              <td><button className="btn btn-danger" onClick={() => remove(i._id)}>🗑️ Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Customers({ customers, setCustomers, packages }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', package: '', status: 'Active' });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    const created = await addCustomer(form);
    setCustomers([created, ...customers]);
    setForm({ name: '', email: '', phone: '', package: '', status: 'Active' });
  };

  const remove = async (id) => {
    await deleteCustomer(id);
    setCustomers(customers.filter(c => c._id !== id));
  };

  const toggle = async (id) => {
    const updated = await toggleCustomer(id);
    setCustomers(customers.map(c => (c._id === id ? updated : c)));
  };

  return (
    <div>
      <h2 className="section-title">Customers Management</h2>
      <div className="form-container">
        <h3>Add New Customer</h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Name *</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
            <div className="form-group"><label className="form-label">Email *</label><input type="email" className="form-input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="form-group">
              <label className="form-label">Package</label>
              <select className="form-select" value={form.package} onChange={e => setForm({ ...form, package: e.target.value })}>
                <option value="">Select package</option>
                {packages.map(p => (<option key={p._id} value={p.name}>{p.name} - ${p.price}</option>))}
              </select>
            </div>
          </div>
          <button className="btn btn-primary">👤 Add Customer</button>
        </form>
      </div>

      <table className="data-table">
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Package</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {customers.map(c => (
            <tr key={c._id}>
              <td>{c.name}</td><td>{c.email}</td><td>{c.phone}</td><td>{c.package}</td>
              <td><span className={`badge ${c.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>{c.status}</span></td>
              <td>
                <div className="action-buttons">
                  <button className={`btn ${c.status === 'Active' ? 'btn-warning' : 'btn-success'}`} onClick={() => toggle(c._id)}>
                    {c.status === 'Active' ? '⏸️ Deactivate' : '▶️ Activate'}
                  </button>
                  <button className="btn btn-danger" onClick={() => remove(c._id)}>🗑️ Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Packages({ packages, setPackages }) {
  const [form, setForm] = useState({ name: '', price: '', duration: '', classes: '', description: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    const created = await addPackage(form);
    setPackages([created, ...packages]);
    setForm({ name: '', price: '', duration: '', classes: '', description: '' });
  };

  const remove = async (id) => {
    await deletePackage(id);
    setPackages(packages.filter(p => p._id !== id));
  };

  return (
    <div>
      <h2 className="section-title">Packages Management</h2>
      <div className="form-container">
        <h3>Create New Package</h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Package Name *</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
            <div className="form-group"><label className="form-label">Price ($) *</label><input type="number" className="form-input" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Duration</label><select className="form-select" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })}><option value="">Select</option><option>1 Week</option><option>1 Month</option><option>3 Months</option><option>6 Months</option><option>1 Year</option></select></div>
            <div className="form-group"><label className="form-label">Number of Classes</label><input type="number" className="form-input" value={form.classes} onChange={e => setForm({ ...form, classes: e.target.value })} /></div>
          </div>
          <div className="form-group"><label className="form-label">Description</label><input className="form-input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
          <button className="btn btn-primary">📦 Create Package</button>
        </form>
      </div>

      <div className="stats-grid">
        {packages.map(p => (
          <div key={p._id} className="card">
            <div className="card-title">{p.name}</div>
            <div className="card-content">
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>${p.price}</div>
              <div><strong>Duration:</strong> {p.duration}</div>
              <div><strong>Classes:</strong> {p.classes}</div>
              <div><strong>Description:</strong> {p.description}</div>
              <div style={{ marginTop: '1rem' }}>
                <button className="btn btn-danger" onClick={() => remove(p._id)}>🗑️ Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Schedule({ schedule, setSchedule, instructors }) {
  const [form, setForm] = useState({ className: '', instructor: '', time: '', date: '', capacity: '', enrolled: 0 });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.className || !form.instructor || !form.time || !form.date) return;
    const created = await addClass(form);
    setSchedule([created, ...schedule]);
    setForm({ className: '', instructor: '', time: '', date: '', capacity: '', enrolled: 0 });
  };

  const remove = async (id) => {
    await deleteClass(id);
    setSchedule(schedule.filter(s => s._id !== id));
  };

  return (
    <div>
      <h2 className="section-title">Schedule Management</h2>
      <div className="form-container">
        <h3>Schedule New Class</h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Class Name *</label><input className="form-input" value={form.className} onChange={e => setForm({ ...form, className: e.target.value })} required /></div>
            <div className="form-group">
              <label className="form-label">Instructor *</label>
              <select className="form-select" value={form.instructor} onChange={e => setForm({ ...form, instructor: e.target.value })} required>
                <option value="">Select instructor</option>
                {instructors.map(i => (<option key={i._id} value={i.name}>{i.name}</option>))}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Time *</label><input type="time" className="form-input" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} required /></div>
            <div className="form-group"><label className="form-label">Date *</label><input type="date" className="form-input" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required /></div>
          </div>
          <div className="form-group"><label className="form-label">Capacity</label><input type="number" className="form-input" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} placeholder="20" /></div>
          <button className="btn btn-primary">📅 Schedule Class</button>
        </form>
      </div>

      <table className="data-table">
        <thead><tr><th>Class Name</th><th>Instructor</th><th>Date</th><th>Time</th><th>Capacity</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {schedule.map(cls => (
            <tr key={cls._id}>
              <td>{cls.className}</td><td>{cls.instructor}</td><td>{cls.date}</td><td>{cls.time}</td>
              <td>{cls.enrolled}/{cls.capacity}</td>
              <td><span className={`badge ${cls.enrolled < cls.capacity ? 'badge-success' : 'badge-warning'}`}>{cls.enrolled < cls.capacity ? 'Available' : 'Full'}</span></td>
              <td><button className="btn btn-danger" onClick={() => remove(cls._id)}>🗑️ Cancel</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Attendance({ attendance, setAttendance, customers, schedule }) {
  const [form, setForm] = useState({ customerId: '', classId: '', date: '', status: 'Present' });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.customerId || !form.classId || !form.date) return;
    const customer = customers.find(c => c._id === form.customerId);
    const cls = schedule.find(s => s._id === form.classId);
    const created = await addAttendance({
      customerName: customer?.name || 'Unknown',
      className: cls?.className || 'Unknown',
      date: form.date,
      status: form.status
    });
    setAttendance([created, ...attendance]);
    setForm({ customerId: '', classId: '', date: '', status: 'Present' });
  };

  const remove = async (id) => {
    await deleteAttendance(id);
    setAttendance(attendance.filter(a => a._id !== id));
  };

  const toggle = async (id) => {
    const updated = await toggleAttendance(id);
    setAttendance(attendance.map(a => (a._id === id ? updated : a)));
  };

  return (
    <div>
      <h2 className="section-title">Attendance Tracking</h2>
      <div className="form-container">
        <h3>Mark Attendance</h3>
        <form onSubmit={submit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Customer *</label>
              <select className="form-select" value={form.customerId} onChange={e => setForm({ ...form, customerId: e.target.value })} required>
                <option value="">Select customer</option>
                {customers.map(c => (<option key={c._id} value={c._id}>{c.name}</option>))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Class *</label>
              <select className="form-select" value={form.classId} onChange={e => setForm({ ...form, classId: e.target.value })} required>
                <option value="">Select class</option>
                {schedule.map(s => (<option key={s._id} value={s._id}>{s.className} - {s.date} at {s.time}</option>))}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Date *</label><input type="date" className="form-input" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required /></div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                <option>Present</option><option>Absent</option>
              </select>
            </div>
          </div>
          <button className="btn btn-primary">✅ Mark Attendance</button>
        </form>
      </div>

      <table className="data-table">
        <thead><tr><th>Customer</th><th>Class</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {attendance.map(a => (
            <tr key={a._id}>
              <td>{a.customerName}</td><td>{a.className}</td><td>{a.date}</td>
              <td><span className={`badge ${a.status === 'Present' ? 'badge-success' : 'badge-danger'}`}>{a.status}</span></td>
              <td>
                <div className="action-buttons">
                  <button className={`btn ${a.status === 'Present' ? 'btn-warning' : 'btn-success'}`} onClick={() => toggle(a._id)}>
                    {a.status === 'Present' ? '❌ Mark Absent' : '✅ Mark Present'}
                  </button>
                  <button className="btn btn-danger" onClick={() => remove(a._id)}>🗑️ Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
