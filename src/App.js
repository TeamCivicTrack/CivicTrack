import React, { useState } from "react";

import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate
} from "react-router-dom";

import {
  Leaf,
  FileText,
  Search,
  ClipboardList,
  CheckCircle,
  Clock,
  AlertTriangle,
  MapPin,
  LogOut,
  Menu,
  X,
  Trash2,
  Droplets,
  Lightbulb,
  Construction,
  Camera,
  Building2,
  User,
  ArrowRight
} from "lucide-react";

import {
  getComplaints,
  addComplaint,
  updateComplaint
} from "./services/complaintService";

// ======================================
// AUTHENTICATION
// ======================================

const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("civictrack_user")) || null;
  } catch {
    return null;
  }
};

const departments = [
  "Roads Department",
  "Sanitation Department",
  "Water Supply Department",
  "Electricity Department",
  "Parks and Public Spaces Department",
  "General Civic Services"
];

const statuses = [
  "Pending",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
  "Rejected"
];

// ======================================
// PROTECTED ROUTE
// ======================================

function ProtectedRoute({ children, role }) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/dashboard"}
        replace
      />
    );
  }

  return children;
}

// ======================================
// NAVBAR
// ======================================

function Navbar() {
  const user = getUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("civictrack_user");
    setOpen(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="brand">
        <Leaf size={30} color="#ffe000" />
        CivicTrack
      </Link>

      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <div className={"nav-links " + (open ? "show" : "")}>

        <Link to="/" onClick={() => setOpen(false)}>
          Home
        </Link>

        <Link to="/about" onClick={() => setOpen(false)}>
          About
        </Link>

        {user?.role === "citizen" && (
          <>
            <Link to="/dashboard" onClick={() => setOpen(false)}>
              Dashboard
            </Link>

            <Link to="/report" onClick={() => setOpen(false)}>
              Report Issue
            </Link>

            <Link to="/track" onClick={() => setOpen(false)}>
              Track Complaint
            </Link>
          </>
        )}

        {user?.role === "admin" && (
          <Link to="/admin" onClick={() => setOpen(false)}>
            Admin Dashboard
          </Link>
        )}

        {!user ? (
          <Link to="/login" className="nav-login">
            Login
          </Link>
        ) : (
          <button className="logout-btn" onClick={logout}>
            <LogOut size={17} />
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

// ======================================
// HOME PAGE
// ======================================

function Home() {
  return (
    <>
      <section className="hero">

        <div className="hero-content">

          <span className="tag">
            Smart City. Better Tomorrow.
          </span>

          <h1>
            Fix Your City,
            <br />
            <span>One Click</span> at a Time.
          </h1>

          <p>
            Report civic issues like potholes, garbage,
            broken lights and help build a cleaner,
            safer and smarter city.
          </p>

          <div className="hero-buttons">

            <Link to="/login" className="btn-yellow">
              Report an Issue
              <ArrowRight />
            </Link>

            <Link to="/login" className="btn-outline">
              <Search size={18} />
              Track Complaint
            </Link>

          </div>

          <div className="hero-stats">

            <div>
              <h2>50K+</h2>
              <p>Issues Reported</p>
            </div>

            <div>
              <h2>4.8/5</h2>
              <p>Citizen Rating</p>
            </div>

            <div>
              <h2>24h</h2>
              <p>Avg Response</p>
            </div>

          </div>

        </div>
      </section>

      <section className="public-stats">

        <div className="stat-card">
          <AlertTriangle color="#1685e8" />
          <h2>248</h2>
          <p>Total Issues</p>
        </div>

        <div className="stat-card">
          <CheckCircle color="#078a53" />
          <h2>182</h2>
          <p>Resolved</p>
        </div>

        <div className="stat-card">
          <Clock color="#ed9c00" />
          <h2>48</h2>
          <p>In Progress</p>
        </div>

        <div className="stat-card">
          <ClipboardList color="#8146d8" />
          <h2>18</h2>
          <p>Pending</p>
        </div>

      </section>

      <section className="content-section">

        <h2>Browse by Category</h2>

        <div className="category-grid">

          <Category
            icon={<Construction />}
            title="Roads"
          />

          <Category
            icon={<Trash2 />}
            title="Garbage"
          />

          <Category
            icon={<Droplets />}
            title="Water"
          />

          <Category
            icon={<Lightbulb />}
            title="Streetlights"
          />

          <Category
            icon={<Building2 />}
            title="Others"
          />

        </div>

      </section>

      <section className="content-section map-section">

        <h2>
          <MapPin />
          Live Issues Map
        </h2>

        <p>
          Explore reported civic issues across your city.
        </p>

        <div className="map-placeholder">

          <MapPin size={45} />

          <h3>Hyderabad Civic Issues Map</h3>

          <p>
            Map integration can be connected using
            Leaflet and OpenStreetMap.
          </p>

        </div>

      </section>

      <Footer />
    </>
  );
}

// ======================================
// CATEGORY COMPONENT
// ======================================

function Category({ icon, title }) {
  return (
    <div className="category-card">
      {icon}
      <h3>{title}</h3>
    </div>
  );
}

// ======================================
// FOOTER
// ======================================

function Footer() {
  return (
    <footer>

      <h2>
        <Leaf color="#ffe000" />
        CivicTrack
      </h2>

      <p>Together for a Better City.</p>

      <p>© 2026 CivicTrack. All rights reserved.</p>

    </footer>
  );
}

// ======================================
// LOGIN PAGE
// ======================================

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("citizen");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password.");
      return;
    }

    const user = {
      name:
        role === "admin"
          ? "Administrator"
          : email.split("@")[0],
      email,
      role
    };

    localStorage.setItem(
      "civictrack_user",
      JSON.stringify(user)
    );

    navigate(
      role === "admin"
        ? "/admin"
        : "/dashboard"
    );
  };

  return (
    <div className="login-page">

      <div className="login-brand">

        <Leaf size={55} color="#ffe000" />

        <h1>CIVICTRACK</h1>

        <h2>Together for a Better City</h2>

        <p>Report • Track • Resolve</p>

      </div>

      <form className="login-form" onSubmit={login}>

        <h2>Welcome Back!</h2>

        <p>Sign in to continue</p>

        <div className="role-select">

          <button
            type="button"
            className={role === "citizen" ? "selected" : ""}
            onClick={() => setRole("citizen")}
          >
            <User size={17} />
            Citizen
          </button>

          <button
            type="button"
            className={role === "admin" ? "selected" : ""}
            onClick={() => setRole("admin")}
          >
            <Building2 size={17} />
            Administrator
          </button>

        </div>

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="primary-btn" type="submit">
          Login
          <ArrowRight size={18} />
        </button>

        <p className="demo-note">
          Demo login: enter any email and password.
          Role selection determines the demo dashboard.
        </p>

      </form>

    </div>
  );
}

// ======================================
// CITIZEN DASHBOARD
// ======================================

function CitizenDashboard() {
  const user = getUser();

  const complaints = getComplaints().filter(
    (c) => c.citizenEmail === user.email
  );

  return (
    <DashboardLayout title="Citizen Dashboard">

      <h2>Welcome, {user.name}!</h2>

      <p>
        Track your issues and help build a better city.
      </p>

      <div className="stats-grid">

        <Stat
          title="Total Complaints"
          value={complaints.length}
          icon={<FileText />}
        />

        <Stat
          title="Pending"
          value={complaints.filter(
            c => c.status === "Pending"
          ).length}
          icon={<Clock />}
        />

        <Stat
          title="In Progress"
          value={complaints.filter(
            c => c.status === "In Progress"
          ).length}
          icon={<AlertTriangle />}
        />

        <Stat
          title="Resolved"
          value={complaints.filter(
            c => c.status === "Resolved"
          ).length}
          icon={<CheckCircle />}
        />

      </div>

      <div className="panel">

        <div className="panel-heading">

          <h2>My Complaints</h2>

          <Link to="/report" className="primary-btn small">
            + Report Issue
          </Link>

        </div>

        <ComplaintTable complaints={complaints} />

      </div>

    </DashboardLayout>
  );
}

// ======================================
// STAT CARD
// ======================================

function Stat({ title, value, icon }) {
  return (
    <div className="stat-card">

      {icon}

      <h2>{value}</h2>

      <p>{title}</p>

    </div>
  );
}

// ======================================
// DASHBOARD LAYOUT
// ======================================

function DashboardLayout({ title, children }) {
  return (
    <main className="dashboard">

      <div className="dashboard-heading">
        <h1>{title}</h1>
      </div>

      {children}

    </main>
  );
}

// ======================================
// COMPLAINT TABLE
// ======================================

function ComplaintTable({ complaints }) {
  if (!complaints || complaints.length === 0) {
    return (
      <p className="empty">
        No complaints found. Report your first issue!
      </p>
    );
  }

  return (
    <div className="table-wrap">

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Location</th>
            <th>Department</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {complaints.map((c) => (
            <tr key={c.id}>

              <td>{c.id}</td>

              <td>{c.category}</td>

              <td>{c.location}</td>

              <td>{c.department || "Not Assigned"}</td>

              <td>
                <span className="status">
                  {c.status}
                </span>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

// ======================================
// REPORT ISSUE PAGE
// ======================================

function ReportIssue() {
  const user = getUser();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    citizenName: user.name,
    citizenEmail: user.email,
    category: "Roads",
    description: "",
    location: "",
    photo: "",
    priority: "Medium"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const uploadPhoto = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Please upload an image smaller than 1 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        photo: reader.result
      }));
    };

    reader.readAsDataURL(file);
  };

  const submit = (e) => {
    e.preventDefault();

    try {
      const complaint = addComplaint(form);

      alert(
        "Complaint submitted! Your ID: " + complaint.id
      );

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Unable to submit complaint. Please try again.");
    }
  };

  return (
    <DashboardLayout title="Report a Civic Issue">

      <form
        className="panel issue-form"
        onSubmit={submit}
      >

        <label>Issue Category</label>

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option>Roads</option>
          <option>Garbage</option>
          <option>Water</option>
          <option>Streetlights</option>
          <option>Others</option>
        </select>

        <label>Description</label>

        <textarea
          name="description"
          placeholder="Describe the issue..."
          value={form.description}
          onChange={handleChange}
          required
        />

        <label>Location</label>

        <input
          name="location"
          placeholder="Enter location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <label>Priority</label>

        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>

        <label>
          <Camera size={17} />
          Upload Issue Photograph
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={uploadPhoto}
        />

        {form.photo && (
          <img
            className="preview-image"
            src={form.photo}
            alt="Issue preview"
          />
        )}

        <button className="primary-btn" type="submit">
          Submit Complaint
          <ArrowRight size={18} />
        </button>

      </form>

    </DashboardLayout>
  );
}

// ======================================
// TRACK COMPLAINT
// ======================================

function TrackComplaint() {
  const [id, setId] = useState("");
  const [complaint, setComplaint] = useState(null);

  const search = (e) => {
    e.preventDefault();

    const found = getComplaints().find(
      c =>
        String(c.id).toLowerCase() ===
        id.trim().toLowerCase()
    );

    setComplaint(found || null);

    if (!found) {
      alert("Complaint not found.");
    }
  };

  return (
    <DashboardLayout title="Track Your Complaint">

      <form className="search-form" onSubmit={search}>

        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Enter Complaint ID"
          required
        />

        <button className="primary-btn" type="submit">
          Track
        </button>

      </form>

      {complaint && (

        <div className="panel">

          <h2>Complaint ID: {complaint.id}</h2>

          <p>
            <b>Category:</b> {complaint.category}
          </p>

          <p>
            <b>Description:</b> {complaint.description}
          </p>

          <p>
            <b>Location:</b> {complaint.location}
          </p>

          <p>
            <b>Department:</b> {complaint.department || "Not Assigned"}
          </p>

          <p>
            <b>Officer:</b> {complaint.officer || "Not Assigned"}
          </p>

          <p>
            <b>Status:</b>{" "}
            <span className="status">
              {complaint.status}
            </span>
          </p>

          <p>
            <b>Admin Remarks:</b>{" "}
            {complaint.adminRemarks || "No remarks yet"}
          </p>

          <p>
            <b>Resolution:</b>{" "}
            {complaint.resolutionNotes || "Not yet resolved"}
          </p>

          {complaint.photo && (
            <>
              <h3>Reported Photograph</h3>

              <img
                className="preview-image"
                src={complaint.photo}
                alt="Reported issue"
              />
            </>
          )}

          {complaint.resolutionPhoto && (
            <>
              <h3>Resolution Photograph</h3>

              <img
                className="preview-image"
                src={complaint.resolutionPhoto}
                alt="Resolution evidence"
              />
            </>
          )}

          <h3>Complaint History</h3>

          {(complaint.history || []).map((h, i) => (
            <div className="history-item" key={i}>

              <strong>
                {h.previousStatus} → {h.newStatus}
              </strong>

              <p>{h.date}</p>

              <p>{h.remarks}</p>

              <small>
                Responsible: {h.officer}
              </small>

            </div>
          ))}

        </div>

      )}

    </DashboardLayout>
  );
}

// ======================================
// ADMIN DASHBOARD
// ======================================

function AdminDashboard() {
  const [complaints, setComplaints] = useState(getComplaints());
  const [selected, setSelected] = useState(null);

  const refresh = () => {
    setComplaints(getComplaints());
  };

  const count = (status) => {
    return complaints.filter(
      c => c.status === status
    ).length;
  };

  return (
    <DashboardLayout title="Administrator Dashboard">

      <p>
        Manage and resolve citizen complaints across the city.
      </p>

      <div className="stats-grid">

        <Stat
          title="Total Complaints"
          value={complaints.length}
          icon={<FileText />}
        />

        <Stat
          title="Pending"
          value={count("Pending")}
          icon={<Clock />}
        />

        <Stat
          title="In Progress"
          value={count("In Progress")}
          icon={<AlertTriangle />}
        />

        <Stat
          title="Resolved"
          value={count("Resolved")}
          icon={<CheckCircle />}
        />

        <Stat
          title="High Priority"
          value={complaints.filter(
            c => ["High", "Critical"].includes(c.priority)
          ).length}
          icon={<AlertTriangle />}
        />

      </div>

      <div className="panel">

        <div className="panel-heading">

          <h2>Complaint Management</h2>

          <button
            className="secondary-btn"
            onClick={refresh}
            type="button"
          >
            Refresh
          </button>

        </div>

        <ComplaintTable complaints={complaints} />

        <div className="admin-list">

          {complaints.map((c) => (

            <button
              key={c.id}
              type="button"
              className={
                "complaint-row " +
                (selected?.id === c.id ? "active" : "")
              }
              onClick={() => setSelected(c)}
            >

              <div>

                <strong>
                  {c.id} – {c.category}
                </strong>

                <p>
                  {c.citizenName} • {c.location}
                </p>

              </div>

              <span className="status">
                {c.status}
              </span>

            </button>

          ))}

        </div>

      </div>

      {selected && (

        <AdminComplaintEditor
          key={selected.id}
          complaint={selected}
          onSave={() => {
            refresh();
            setSelected(null);
          }}
        />

      )}

    </DashboardLayout>
  );
}

// ======================================
// ADMIN COMPLAINT EDITOR
// ======================================

function AdminComplaintEditor({ complaint, onSave }) {
  const [form, setForm] = useState({
    status: complaint.status || "Pending",
    priority: complaint.priority || "Medium",
    department: complaint.department || "Not Assigned",
    officer: complaint.officer || "",
    adminRemarks: complaint.adminRemarks || "",
    resolutionNotes: complaint.resolutionNotes || "",
    rejectionReason: complaint.rejectionReason || "",
    resolutionPhoto: complaint.resolutionPhoto || ""
  });

  const change = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const uploadResolution = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Please select an image smaller than 1 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        resolutionPhoto: reader.result
      }));
    };

    reader.readAsDataURL(file);
  };

  const save = (e) => {
    e.preventDefault();

    if (
      form.status === "Rejected" &&
      !form.rejectionReason.trim()
    ) {
      alert("Please provide a rejection reason.");
      return;
    }

    if (
      form.status === "Resolved" &&
      !form.resolutionNotes.trim()
    ) {
      alert("Please enter resolution notes.");
      return;
    }

    try {
      updateComplaint(complaint.id, {
        ...form,
        adminRemarks:
          form.status === "Rejected"
            ? form.rejectionReason
            : form.adminRemarks
      });

      alert("Complaint updated successfully!");

      onSave();
    } catch (error) {
      console.error(error);
      alert("Unable to update complaint.");
    }
  };

  return (
    <form
      className="panel issue-form"
      onSubmit={save}
    >

      <h2>Manage Complaint: {complaint.id}</h2>

      {complaint.photo && (
        <img
          className="preview-image"
          src={complaint.photo}
          alt="Reported issue"
        />
      )}

      <p>
        <b>Citizen:</b> {complaint.citizenName}
      </p>

      <p>
        <b>Description:</b> {complaint.description}
      </p>

      <p>
        <b>Location:</b> {complaint.location}
      </p>

      <label>Department Assignment</label>

      <select
        name="department"
        value={form.department}
        onChange={change}
      >

        <option>Not Assigned</option>

        {departments.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}

      </select>

      <label>Assign Officer</label>

      <input
        name="officer"
        value={form.officer}
        onChange={change}
        placeholder="Enter officer name"
      />

      <label>Priority</label>

      <select
        name="priority"
        value={form.priority}
        onChange={change}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
        <option>Critical</option>
      </select>

      <label>Complaint Status</label>

      <select
        name="status"
        value={form.status}
        onChange={change}
      >

        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}

      </select>

      {form.status === "Rejected" && (
        <>
          <label>Reason for Rejection</label>

          <textarea
            name="rejectionReason"
            value={form.rejectionReason}
            onChange={change}
            required
          />
        </>
      )}

      <label>Administrative Remarks</label>

      <textarea
        name="adminRemarks"
        value={form.adminRemarks}
        onChange={change}
      />

      {form.status === "Resolved" && (
        <>

          <label>Resolution Notes</label>

          <textarea
            name="resolutionNotes"
            value={form.resolutionNotes}
            onChange={change}
            required
          />

          <label>Upload Completion Photograph</label>

          <input
            type="file"
            accept="image/*"
            onChange={uploadResolution}
          />

          {form.resolutionPhoto && (
            <img
              className="preview-image"
              src={form.resolutionPhoto}
              alt="Completed work"
            />
          )}

        </>
      )}

      <button className="primary-btn" type="submit">
        Save Complaint Updates
      </button>

    </form>
  );
}

// ======================================
// ABOUT PAGE
// ======================================

function About() {
  return (
    <DashboardLayout title="About CivicTrack">

      <div className="panel">

        <h2>Together for a Better City</h2>

        <p>
          CivicTrack is a citizen-centric municipal
          complaint management platform that connects
          citizens with municipal authorities.
        </p>

        <p>
          Our mission is to make civic issue reporting
          simple, transparent and efficient.
        </p>

      </div>

    </DashboardLayout>
  );
}

// ======================================
// MAIN APPLICATION
// ======================================

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="citizen">
              <CitizenDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/report"
          element={
            <ProtectedRoute role="citizen">
              <ReportIssue />
            </ProtectedRoute>
          }
        />

        <Route
          path="/track"
          element={
            <ProtectedRoute role="citizen">
              <TrackComplaint />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </>
  );
}