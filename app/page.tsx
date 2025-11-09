import React from "react";

export default function Home() {
  return (
    <div style={styles.page}>
      <main style={styles.wrapper}>
        <h1 style={styles.heading}>Task Tracker - Employee Task Management System</h1>

        <section style={styles.block}>
          <h2>About the Project</h2>
          <p>
            Task Tracker is a full-stack web application designed to manage employee tasks efficiently.
            It includes authentication, CRUD operations, and real-time task updates.
          </p>
        </section>

        <section style={styles.block}>
          <h2>Project Overview</h2>
          <ul style={styles.list}>
            <li>
              <strong>Backend:</strong> <code style={styles.code}>backend/</code> — Node.js, Express, and MongoDB.
            </li>
            <li>
              <strong>Frontend:</strong> <code style={styles.code}>frontend/</code> — React with Context API.
            </li>
            <li>
              <strong>Docs:</strong> README.md.
            </li>
          </ul>
        </section>

        <section style={styles.block}>
          <h2>Running Locally</h2>
          <div style={styles.stepBox}>
            <h3>1. Start Backend</h3>
            <pre style={styles.codeBox}>cd backend && npm install && npm start</pre>
            <p>Backend runs at: <b>http://localhost:5000</b></p>
          </div>

          <div style={styles.stepBox}>
            <h3>2. Start Frontend</h3>
            <pre style={styles.codeBox}>cd frontend && npm install && npm start</pre>
            <p>Frontend runs at: <b>http://localhost:3000</b></p>
          </div>

          <div style={styles.stepBox}>
            <h3>3. Connect MongoDB</h3>
            <pre style={styles.codeBox}>mongod</pre>
            <p>
              Or update the MongoDB Atlas URL inside <code style={styles.code}>backend/.env</code>.
            </p>
          </div>
        </section>

        <section style={styles.block}>
          <h2>Key Features</h2>
          <ul style={styles.list}>
            <li>✔ User Authentication (JWT)</li>
            <li>✔ CRUD Operations for Tasks</li>
            <li>✔ Task Filtering and Sorting</li>
            <li>✔ Search by Title or Assignee</li>
            <li>✔ Role-based Task Management</li>
            <li>✔ Responsive Dashboard UI</li>
          </ul>
        </section>

        <section style={styles.block}>
          <h2>Main Files</h2>
          <div style={styles.fileBox}>
            <p><b>Backend:</b></p>
            <ul style={styles.list}>
              <li><code style={styles.code}>server.js</code> — Express setup</li>
              <li><code style={styles.code}>models/User.js</code> — User schema</li>
              <li><code style={styles.code}>models/Task.js</code> — Task schema</li>
              <li><code style={styles.code}>routes/auth.js</code> — Auth APIs</li>
              <li><code style={styles.code}>routes/tasks.js</code> — Task APIs</li>
            </ul>

            <p style={{ marginTop: "1rem" }}><b>Frontend:</b></p>
            <ul style={styles.list}>
              <li><code style={styles.code}>src/App.jsx</code> — Main component</li>
              <li><code style={styles.code}>src/context/AuthContext.jsx</code> — Auth context</li>
              <li><code style={styles.code}>src/context/TaskContext.jsx</code> — Task context</li>
              <li><code style={styles.code}>src/components/Dashboard/Dashboard.jsx</code> — Dashboard</li>
              <li><code style={styles.code}>src/components/Tasks/</code> — Task UI components</li>
              <li><code style={styles.code}>src/components/Auth/</code> — Auth UI</li>
            </ul>
          </div>
        </section>

        <section style={styles.block}>
          <h2>API Routes</h2>
          <div style={styles.fileBox}>
            <p><b>Authentication:</b></p>
            <ul style={styles.list}>
              <li><code style={styles.code}>POST /api/auth/signup</code> — Register new user</li>
              <li><code style={styles.code}>POST /api/auth/login</code> — Login user</li>
            </ul>

            <p style={{ marginTop: "1rem" }}><b>Tasks:</b></p>
            <ul style={styles.list}>
              <li><code style={styles.code}>GET /api/tasks</code> — Get tasks</li>
              <li><code style={styles.code}>POST /api/tasks</code> — Create task</li>
              <li><code style={styles.code}>PUT /api/tasks/:id</code> — Update task</li>
              <li><code style={styles.code}>DELETE /api/tasks/:id</code> — Delete task</li>
            </ul>
          </div>
        </section>

        <section style={styles.block}>
          <h2>Testing Checklist</h2>
          <ol style={styles.list}>
            <li>Sign up a new user</li>
            <li>Add and edit multiple tasks</li>
            <li>Apply filters and sorting</li>
            <li>Search tasks</li>
            <li>Logout and login again</li>
          </ol>
        </section>

        <section style={styles.block}>
          <h2>Documentation</h2>
          <ul style={styles.list}>
            <li>README.md — Complete project documentation</li>
          </ul>
        </section>

        <footer style={styles.footer}>
          <p>Project ready for submission. Deployed & tested successfully.</p>
        </footer>
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)",
    padding: "2rem 1rem",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Poppins", sans-serif',
  },
  wrapper: {
    maxWidth: "900px",
    margin: "0 auto",
    background: "#fff",
    borderRadius: "10px",
    padding: "2.5rem 2rem",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
  },
  heading: {
    fontSize: "2.2rem",
    textAlign: "center",
    color: "#1f2937",
    marginBottom: "1.8rem",
  },
  block: {
    marginBottom: "1.8rem",
    paddingBottom: "1.5rem",
    borderBottom: "1px solid #eee",
  },
  codeBox: {
    background: "#1e1e1e",
    color: "#10b981",
    padding: "0.8rem",
    borderRadius: "6px",
    fontSize: "0.9rem",
    overflowX: "auto",
  },
  code: {
    background: "#f3f4f6",
    padding: "0.2rem 0.5rem",
    borderRadius: "4px",
    fontFamily: "monospace",
    color: "#d63384",
  },
  list: {
    marginLeft: "1.5rem",
    lineHeight: "1.7",
  },
  stepBox: {
    background: "#f9fafb",
    padding: "1rem",
    borderRadius: "8px",
    marginBottom: "1rem",
  },
  fileBox: {
    background: "#f9fafb",
    padding: "1rem",
    borderRadius: "8px",
  },
  footer: {
    textAlign: "center",
    paddingTop: "1.5rem",
    color: "#2563eb",
    fontWeight: "600",
  },
};
