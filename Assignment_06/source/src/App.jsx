import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const APP_BASE = import.meta.env.BASE_URL;

const ICONS = {
  people: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 8v6 M23 11h-6",
  search: "m21 21-4.35-4.35 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z",
  plus: "M12 5v14 M5 12h14",
  close: "M18 6 6 18 M6 6l12 12",
  edit: "M12 20h9 M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z",
  trash: "M3 6h18 M8 6V4h8v2 M19 6l-1 14H6L5 6 M10 11v5 M14 11v5",
  report: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h8",
  external: "M14 3h7v7 M10 14 21 3 M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
  check: "m5 12 4 4L19 6",
};

function Icon({ name, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

const emptyForm = () => ({
  name: "",
  username: "",
  email: "",
  address: { street: "", suite: "", city: "" },
  phone: "",
  website: "",
});

const fallbackUsers = [
  {
    id: 101,
    name: "Leanne Graham",
    username: "Bret",
    email: "leanne@example.com",
    address: { street: "Kulas Light", suite: "Apt. 556", city: "Gwenborough" },
    phone: "1-770-736-8031",
    website: "hildegard.org",
  },
  {
    id: 102,
    name: "Ervin Howell",
    username: "Antonette",
    email: "ervin@example.com",
    address: { street: "Victor Plains", suite: "Suite 879", city: "Wisokyburgh" },
    phone: "010-692-6593",
    website: "anastasia.net",
  },
  {
    id: 103,
    name: "Clementine Bauch",
    username: "Samantha",
    email: "clementine@example.com",
    address: { street: "Douglas Extension", suite: "Suite 847", city: "McKenziehaven" },
    phone: "1-463-123-4447",
    website: "ramiro.info",
  },
];

function App() {
  const [kw, setKw] = useState("");
  const [newUser, setNewUser] = useState(null);
  const handleAdded = useCallback(() => setNewUser(null), []);

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <a className="brand" href={APP_BASE} aria-label="People directory home">
          <span className="brand-mark"><Icon name="people" size={20} /></span>
          <span className="brand-name">people<span>.</span></span>
        </a>

        <div className="sidebar-section">
          <p className="sidebar-label">Workspace</p>
          <a className="side-link side-link-active" href={APP_BASE} aria-current="page">
            <Icon name="people" size={18} />
            <span>Directory</span>
            <span className="side-link-dot" aria-hidden="true" />
          </a>
          <a className="side-link" href={`${APP_BASE}report.html`}>
            <Icon name="report" size={18} />
            <span>Assignment report</span>
            <Icon name="external" size={14} />
          </a>
        </div>

        <div className="sidebar-note">
          <span className="note-spark" aria-hidden="true">✳</span>
          <p>IT4409<br /><strong>React CRUD · 20261</strong></p>
        </div>

        <div className="profile-row">
          <div className="profile-avatar" aria-hidden="true">KB</div>
          <div className="profile-copy">
            <strong>Kiều Giang Biên</strong>
            <span>20235272</span>
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <p>IT4409 <span>/</span> Assignment 06</p>
          <div className="topbar-right">
            <span className="react-badge"><span className="react-orbit" aria-hidden="true">✣</span> React</span>
            <span className="student-tag">20235272</span>
          </div>
        </header>

        <main className="page-content">
          <section className="page-heading" aria-labelledby="page-title">
            <div>
              <p className="eyebrow">PEOPLE / DIRECTORY</p>
              <h1 id="page-title">People directory</h1>
              <p className="page-subtitle">Keep every contact in one clear place.</p>
            </div>
            <AddUser onAdd={setNewUser} />
          </section>

          <section className="directory-panel" aria-label="User directory">
            <div className="panel-topline">
              <div className="panel-title-wrap">
                <div className="panel-icon"><Icon name="people" size={19} /></div>
                <div>
                  <h2>All people</h2>
                  <p>Search, add, edit, or remove a user.</p>
                </div>
              </div>
              <div className="panel-meta">
                <span className="live-dot" aria-hidden="true" />
                <span>JSONPlaceholder sample data</span>
              </div>
            </div>

            <SearchForm keyword={kw} onChangeValue={setKw} />
            <ResultTable keyword={kw} user={newUser} onAdded={handleAdded} />
          </section>

          <footer className="page-footer">
            <span>Built with React hooks and one-way data flow.</span>
            <a href={`${APP_BASE}report.html`}>Read the assignment report <Icon name="external" size={14} /></a>
          </footer>
        </main>
      </div>
    </div>
  );
}

function SearchForm({ keyword, onChangeValue }) {
  return (
    <div className="search-row">
      <label className="search-control">
        <Icon name="search" size={18} />
        <span className="sr-only">Search by name or username</span>
        <input
          type="search"
          value={keyword}
          placeholder="Search by name or username"
          onChange={(event) => onChangeValue(event.target.value)}
        />
        {keyword && (
          <button className="clear-search" type="button" onClick={() => onChangeValue("")} aria-label="Clear search">
            <Icon name="close" size={16} />
          </button>
        )}
      </label>
      <span className="search-hint">Press and type to filter</span>
    </div>
  );
}

function AddUser({ onAdd }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const firstInput = useRef(null);

  useEffect(() => {
    if (!adding) return undefined;
    firstInput.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setAdding(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [adding]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (["street", "suite", "city"].includes(name)) {
      setForm((current) => ({ ...current, address: { ...current.address, [name]: value } }));
    } else {
      setForm((current) => ({ ...current, [name]: value }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.username.trim()) {
      setError("Name and username are required.");
      return;
    }
    onAdd({
      ...form,
      id: `local-${Date.now()}`,
      name: form.name.trim(),
      username: form.username.trim(),
      address: { ...form.address },
    });
    setForm(emptyForm());
    setError("");
    setAdding(false);
  };

  return (
    <>
      <button className="primary-button" type="button" onClick={() => setAdding(true)}>
        <Icon name="plus" size={18} />
        Add user
      </button>
      {adding && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setAdding(false)}>
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="add-title">
            <div className="modal-header">
              <div>
                <p className="eyebrow">DIRECTORY ENTRY</p>
                <h2 id="add-title">Add a person</h2>
              </div>
              <button className="icon-button" type="button" onClick={() => setAdding(false)} aria-label="Close add user form">
                <Icon name="close" />
              </button>
            </div>
            <p className="modal-intro">Add the contact details below. Name and username are required.</p>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <FormField label="Name" name="name" value={form.name} onChange={handleChange} inputRef={firstInput} required />
                <FormField label="Username" name="username" value={form.username} onChange={handleChange} required />
                <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
                <FormField label="Phone" name="phone" value={form.phone} onChange={handleChange} />
                <FormField label="Street" name="street" value={form.address.street} onChange={handleChange} />
                <FormField label="Suite" name="suite" value={form.address.suite} onChange={handleChange} />
                <FormField label="City" name="city" value={form.address.city} onChange={handleChange} />
                <FormField label="Website" name="website" value={form.website} onChange={handleChange} />
              </div>
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="modal-actions">
                <button className="secondary-button" type="button" onClick={() => setAdding(false)}>Cancel</button>
                <button className="primary-button" type="submit"><Icon name="plus" size={17} /> Add user</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}

function FormField({ label, name, value, onChange, type = "text", required = false, inputRef }) {
  return (
    <label className="form-field">
      <span>{label}{required && <span className="required-mark"> *</span>}</span>
      <input
        ref={inputRef}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete="off"
      />
    </label>
  );
}

function ResultTable({ keyword, user, onAdded }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sourceMode, setSourceMode] = useState("loading");
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState("");
  const processedUsers = useRef(new Set());

  useEffect(() => {
    let active = true;
    const loadUsers = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        if (active) {
          setUsers(data.slice(0, 10));
          setSourceMode("api");
        }
      } catch {
        if (active) {
          setUsers(fallbackUsers);
          setSourceMode("sample");
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadUsers();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!user || processedUsers.current.has(user.id)) return;
    processedUsers.current.add(user.id);
    setUsers((current) => [user, ...current]);
    setNotice(`${user.name} was added to the directory.`);
    onAdded();
  }, [user, onAdded]);

  const normalizedKeyword = keyword.trim().toLocaleLowerCase();
  const filteredUsers = useMemo(() => {
    if (!normalizedKeyword) return users;
    return users.filter((person) =>
      [person.name, person.username].some((value) => value?.toLocaleLowerCase().includes(normalizedKeyword)),
    );
  }, [users, normalizedKeyword]);

  const saveEdit = (event) => {
    event.preventDefault();
    if (!editing?.name.trim() || !editing?.username.trim()) return;
    setUsers((current) => current.map((person) => person.id === editing.id ? editing : person));
    setNotice(`${editing.name} was updated.`);
    setEditing(null);
  };

  const updateEditing = (name, value) => {
    if (["street", "suite", "city"].includes(name)) {
      setEditing((current) => ({ ...current, address: { ...current.address, [name]: value } }));
    } else {
      setEditing((current) => ({ ...current, [name]: value }));
    }
  };

  const startEditing = (person) => {
    setEditing({ ...person, address: { ...(person.address || {}) } });
  };

  const removeUser = (person) => {
    setUsers((current) => current.filter((item) => item.id !== person.id));
    setNotice(`${person.name} was removed from the directory.`);
  };

  return (
    <>
      {notice && <div className="notice" role="status"><Icon name="check" size={17} /><span>{notice}</span></div>}
      <div className="table-heading">
        <div>
          <h3>Directory records</h3>
          <p>{loading ? "Loading people…" : `${filteredUsers.length} of ${users.length} people`}</p>
        </div>
        <span className={`source-pill source-${sourceMode}`}>
          <span className="source-indicator" />
          {sourceMode === "api" ? "API connected" : sourceMode === "sample" ? "Offline sample" : "Loading"}
        </span>
      </div>

      <div className="table-scroll">
        <table className="people-table">
          <thead>
            <tr>
              <th scope="col">Person</th>
              <th scope="col">Username</th>
              <th scope="col">Email</th>
              <th scope="col">Location</th>
              <th scope="col">Phone</th>
              <th scope="col" className="actions-heading">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && Array.from({ length: 4 }, (_, index) => (
              <tr className="loading-row" key={`loading-${index}`}>
                <td colSpan="6"><span className="loading-line" /></td>
              </tr>
            ))}
            {!loading && filteredUsers.map((person) => (
              <tr key={person.id}>
                <td>
                  <div className="person-cell">
                    <span className="person-avatar">{initials(person.name)}</span>
                    <div><strong>{person.name}</strong><span>#{person.id}</span></div>
                  </div>
                </td>
                <td><span className="username">@{person.username}</span></td>
                <td><a className="email-link" href={`mailto:${person.email}`}>{person.email || "—"}</a></td>
                <td>
                  <div className="location-cell">
                    <strong>{person.address?.city || "—"}</strong>
                    <span>{[person.address?.street, person.address?.suite].filter(Boolean).join(", ")}</span>
                  </div>
                </td>
                <td className="phone-cell">{person.phone || "—"}</td>
                <td>
                  <div className="row-actions">
                    <button className="row-action edit-action" type="button" onClick={() => startEditing(person)} aria-label={`Edit ${person.name}`}>
                      <Icon name="edit" size={16} /><span>Edit</span>
                    </button>
                    <button className="row-action delete-action" type="button" onClick={() => removeUser(person)} aria-label={`Delete ${person.name}`}>
                      <Icon name="trash" size={16} /><span>Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!loading && filteredUsers.length === 0 && (
              <tr><td colSpan="6"><div className="empty-state"><span className="empty-icon"><Icon name="search" size={20} /></span><strong>No people found</strong><span>Try a different name or username.</span></div></td></tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setEditing(null)}>
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="edit-title">
            <div className="modal-header">
              <div><p className="eyebrow">DIRECTORY ENTRY</p><h2 id="edit-title">Edit person</h2></div>
              <button className="icon-button" type="button" onClick={() => setEditing(null)} aria-label="Close edit user form"><Icon name="close" /></button>
            </div>
            <p className="modal-intro">Changes are applied to this directory record.</p>
            <form onSubmit={saveEdit}>
              <div className="form-grid">
                <FormField label="Name" name="name" value={editing.name || ""} onChange={(event) => updateEditing("name", event.target.value)} required />
                <FormField label="Username" name="username" value={editing.username || ""} onChange={(event) => updateEditing("username", event.target.value)} required />
                <FormField label="Email" name="email" type="email" value={editing.email || ""} onChange={(event) => updateEditing("email", event.target.value)} />
                <FormField label="Phone" name="phone" value={editing.phone || ""} onChange={(event) => updateEditing("phone", event.target.value)} />
                <FormField label="Street" name="street" value={editing.address?.street || ""} onChange={(event) => updateEditing("street", event.target.value)} />
                <FormField label="Suite" name="suite" value={editing.address?.suite || ""} onChange={(event) => updateEditing("suite", event.target.value)} />
                <FormField label="City" name="city" value={editing.address?.city || ""} onChange={(event) => updateEditing("city", event.target.value)} />
                <FormField label="Website" name="website" value={editing.website || ""} onChange={(event) => updateEditing("website", event.target.value)} />
              </div>
              <div className="modal-actions">
                <button className="secondary-button" type="button" onClick={() => setEditing(null)}>Cancel</button>
                <button className="primary-button" type="submit">Save changes</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}

function initials(name = "") {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

export default App;
