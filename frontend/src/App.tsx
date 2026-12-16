import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Network,
  Search,
  FileText,
  FolderOpen,
  History,
  Plus,
  Upload,
  LogOut,
  Scale,
  Menu,
  X,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
} from "lucide-react";

import {
  api,
  getToken,
  setToken,
  clearToken,
} from "./services/api";

import KnowledgeGraph from "./components/KnowledgeGraph";

type Page = "research" | "documents" | "graph" | "history";

function Brand() {
  return (
    <div className="brand">
      <div className="brand-symbol">
        <Scale size={21} strokeWidth={1.6} />
      </div>
      <span>LexGraph<span className="brand-dot">.</span></span>
    </div>
  );
}

function Landing({
  onStart,
}: {
  onStart: (register: boolean) => void;
}) {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Brand />

        <nav>
          <a href="#platform">Platform</a>
          <a href="#method">How it works</a>
        </nav>

        <div className="button-group">
          <button
            className="secondary-button"
            onClick={() => onStart(false)}
          >
            Sign in
          </button>

          <button
            className="primary-button"
            onClick={() => onStart(true)}
          >
            Get started <ArrowUpRight size={16} />
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="eyebrow">
          LEGAL INTELLIGENCE PLATFORM
        </div>

        <h1>
          Legal research,
          <br />
          <em>connected.</em>
        </h1>

        <p>
          Discover relationships across legal documents,
          explore connected precedents and uncover
          evidence-backed answers with GraphRAG.
        </p>

        <button
          className="primary-button hero-button"
          onClick={() => onStart(true)}
        >
          Start your research <ArrowRight size={19} />
        </button>

        <div className="hero-note">
          Document-grounded research. Traceable evidence.
        </div>
      </section>

      <section className="product-preview">
        <div className="preview-top">
          <Brand />
          <span>Illustrative workspace</span>
        </div>

        <div className="preview-body">
          <aside className="preview-sidebar">
            <small>WORKSPACE</small>
            <div className="preview-active">
              <Search size={16} /> Research
            </div>
            <div><FileText size={16} /> Documents</div>
            <div><Network size={16} /> Knowledge graph</div>
            <div><History size={16} /> History</div>
          </aside>

          <div className="preview-content">
            <small className="eyebrow">LEGAL RESEARCH</small>

            <h2>Explore the evidence.</h2>

            <div className="preview-query">
              How are the cited judgments connected?
              <ArrowRight size={18} />
            </div>

            <div className="preview-answer">
              <span className="eyebrow">RESEARCH APPROACH</span>
              <p>
                Identify relevant passages, follow legal
                relationships and trace each conclusion
                back to its supporting document.
              </p>

              <div className="preview-source">
                <FileText size={18} />
                <div>
                  <strong>Source evidence</strong>
                  <small>Document-level traceability</small>
                </div>
              </div>
            </div>
          </div>

          <div className="preview-graph">
            <svg viewBox="0 0 280 260">
              <g stroke="#a6b4a8" strokeWidth="1.5">
                <line x1="140" y1="130" x2="55" y2="55" />
                <line x1="140" y1="130" x2="225" y2="55" />
                <line x1="140" y1="130" x2="55" y2="210" />
                <line x1="140" y1="130" x2="225" y2="210" />
              </g>

              {[
                [140, 130, "Case", "#345849"],
                [55, 55, "Precedent", "#637e98"],
                [225, 55, "Court", "#637e98"],
                [55, 210, "Section", "#a27c45"],
                [225, 210, "Statute", "#987866"],
              ].map(([x, y, label, color]) => (
                <g key={String(label)}>
                  <circle
                    cx={x}
                    cy={y}
                    r="17"
                    fill={String(color)}
                  />
                  <text
                    x={x}
                    y={Number(y) + 33}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#47534b"
                  >
                    {label}
                  </text>
                </g>
              ))}
            </svg>
            <small>Illustrative legal network</small>
          </div>
        </div>
      </section>

      <section className="features" id="platform">
        <div className="eyebrow">THE PLATFORM</div>
        <h2>Beyond conventional document search.</h2>

        <div className="feature-grid">
          {[
            {
              icon: BookOpen,
              title: "Document intelligence",
              text: "Transform legal documents into searchable evidence and structured legal entities.",
            },
            {
              icon: Network,
              title: "Connected knowledge",
              text: "Explore relationships between judgments, statutes, courts and legal concepts.",
            },
            {
              icon: Search,
              title: "Evidence-backed research",
              text: "Retrieve relevant passages and connected evidence with traceable citations.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article className="feature-card" key={title}>
              <Icon size={27} strokeWidth={1.5} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="method-section" id="method">
        <div className="eyebrow">HOW IT WORKS</div>
        <h2>From documents to discovery.</h2>

        <div className="method-grid">
          {[
            ["01", "Upload", "Add your legal documents."],
            ["02", "Connect", "Extract entities and relationships."],
            ["03", "Retrieve", "Combine vector and graph search."],
            ["04", "Discover", "Research with supporting evidence."],
          ].map(([number, title, description]) => (
            <div key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="landing-footer">
        <Brand />
        <span>
          Legal research assistance, not legal advice.
        </span>
      </footer>
    </div>
  );
}

function Auth({
  register,
  onSuccess,
  onBack,
}: {
  register: boolean;
  onSuccess: (user: any) => void;
  onBack: () => void;
}) {
  const [signup, setSignup] = useState(register);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const result = signup
        ? await api.register(name, email, password)
        : await api.login(email, password);

      setToken(result.access_token);
      onSuccess(result.user);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-layout">
      <section className="auth-editorial">
        <Brand />

        <div>
          <div className="eyebrow">LEXGRAPH WORKSPACE</div>
          <h1>Clarity through connected knowledge.</h1>
          <p>
            A dedicated environment for document-grounded
            legal research.
          </p>
        </div>

        <small>GraphRAG Legal Discovery Engine</small>
      </section>

      <section className="auth-form-area">
        <button className="text-button" onClick={onBack}>
          ← Back to home
        </button>

        <form className="auth-form" onSubmit={submit}>
          <h2>{signup ? "Create your account" : "Welcome back"}</h2>

          <p>
            {signup
              ? "Set up your legal research workspace."
              : "Sign in to your research workspace."}
          </p>

          {signup && (
            <label>
              Full name
              <input
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
            />
          </label>

          {error && <div className="error">{error}</div>}

          <button className="primary-button" disabled={busy}>
            {busy
              ? "Please wait..."
              : signup
              ? "Create account"
              : "Sign in"}
            <ArrowRight size={17} />
          </button>

          <p className="auth-switch">
            {signup ? "Already registered?" : "New to LexGraph?"}
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setSignup(!signup);
                setError("");
              }}
            >
              {signup ? "Sign in" : "Create account"}
            </button>
          </p>
        </form>
      </section>
    </div>
  );
}

function Workspace({
  user,
  onLogout,
}: {
  user: any;
  onLogout: () => void;
}) {
  const [page, setPage] = useState<Page>("research");
  const [cases, setCases] = useState<any[]>([]);
  const [activeCase, setActiveCase] = useState("");
  const [documents, setDocuments] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [question, setQuestion] = useState("");
  const [mode, setMode] = useState("graphrag");
  const [result, setResult] = useState<any>(null);
  const [askedQuestion, setAskedQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(false);
  const [caseName, setCaseName] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function loadCases() {
    try {
      const data = await api.cases();
      setCases(data);

      setActiveCase((current) =>
        data.some((item: any) => item.id === current)
          ? current
          : data[0]?.id || ""
      );
    } catch (err: any) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadCases();
  }, []);

  useEffect(() => {
    setDocuments([]);
    setEdges([]);
    setHistory([]);
    setResult(null);
    setAskedQuestion("");
    setError("");

    if (!activeCase) return;

    let cancelled = false;

    async function refresh() {
      try {
        const data = await api.documents(activeCase);

        if (!cancelled) setDocuments(data);
      } catch (err: any) {
        if (!cancelled) setError(err.message);
      }
    }

    refresh();

    const timer = window.setInterval(refresh, 4000);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [activeCase]);

  useEffect(() => {
    if (!activeCase) return;

    let cancelled = false;

    if (page === "graph") {
      api.graph(activeCase)
        .then((data) => {
          if (!cancelled) setEdges(data);
        })
        .catch((err) => {
          if (!cancelled) setError(err.message);
        });
    }

    if (page === "history") {
      api.history(activeCase)
        .then((data) => {
          if (!cancelled) setHistory(data);
        })
        .catch((err) => {
          if (!cancelled) setError(err.message);
        });
    }

    return () => {
      cancelled = true;
    };
  }, [activeCase, page]);

  async function createCase(event: React.FormEvent) {
    event.preventDefault();

    try {
      const item = await api.createCase(caseName);
      setCases((previous) => [item, ...previous]);
      setActiveCase(item.id);
      setCaseName("");
      setModal(false);
      setPage("documents");
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function uploadFiles(files: FileList | null) {
    if (!files || !activeCase) return;

    setUploading(true);
    setError("");

    try {
      for (const file of Array.from(files)) {
        await api.upload(activeCase, file);
      }

      setDocuments(await api.documents(activeCase));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function ask(event: React.FormEvent) {
    event.preventDefault();

    if (!question.trim() || !activeCase || busy) return;

    setBusy(true);
    setError("");
    setResult(null);
    setAskedQuestion(question);

    try {
      setResult(
        await api.ask(activeCase, question, mode)
      );
      setQuestion("");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const currentCase = cases.find(
    (item) => item.id === activeCase
  );

  const ready = documents.filter(
    (doc) => doc.status === "ready"
  );

  const navigation = [
    { id: "research", label: "Research", icon: Search },
    { id: "documents", label: "Documents", icon: FileText },
    { id: "graph", label: "Knowledge graph", icon: Network },
    { id: "history", label: "Research history", icon: History },
  ];

  const titles: Record<Page, string> = {
    research: "Research",
    documents: "Document library",
    graph: "Knowledge graph",
    history: "Research history",
  };

  return (
    <div className="workspace">
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <Brand />

        <div className="sidebar-section">
          <div className="sidebar-label">WORKSPACE</div>

          <div className="workspace-select">
            <FolderOpen size={18} />

            <select
              value={activeCase}
              disabled={busy || uploading}
              onChange={(e) => setActiveCase(e.target.value)}
            >
              {!cases.length && (
                <option value="">No workspace</option>
              )}

              {cases.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            <ChevronDown size={14} />
          </div>

          <button
            className="new-workspace"
            onClick={() => setModal(true)}
            disabled={busy || uploading}
          >
            <Plus size={16} /> New workspace
          </button>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">DISCOVERY</div>

          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-item ${page === id ? "active" : ""}`}
              onClick={() => {
                setPage(id as Page);
                setSidebarOpen(false);
              }}
            >
              <Icon size={18} strokeWidth={1.7} />
              {label}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{user.name}</strong>
              <small>Research account</small>
            </div>
          </div>

          <button className="nav-item" onClick={onLogout}>
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="workspace-header">
          <button
            className="icon-button mobile-menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={22} />
          </button>

          <span>
            Workspace / {currentCase?.name || "Overview"}
          </span>

          <span className="header-status">
            <i /> Research environment
          </span>
        </header>

        <div className="workspace-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">LEXGRAPH DISCOVERY</div>
              <h1>{titles[page]}</h1>
            </div>

            {activeCase && (
              <button
                className="secondary-button"
                onClick={() => setPage("documents")}
              >
                <FileText size={17} /> {ready.length} indexed
              </button>
            )}
          </div>

          {error && (
            <div className="error">
              <AlertCircle size={17} />
              {error}
              <button onClick={() => setError("")}>
                <X size={16} />
              </button>
            </div>
          )}

          {!activeCase ? (
            <div className="empty-state">
              <FolderOpen size={42} strokeWidth={1.3} />
              <h2>Create your first workspace</h2>
              <p>
                Organize documents, research questions
                and legal relationships in one place.
              </p>

              <button
                className="primary-button"
                onClick={() => setModal(true)}
              >
                <Plus size={18} /> Create workspace
              </button>
            </div>
          ) : (
            <>
              {page === "research" && (
                <div className="research-layout">
                  <section className="research-main">
                    {!result && !busy && (
                      <div className="research-intro">
                        <Scale size={36} strokeWidth={1.3} />
                        <h2>What would you like to discover?</h2>
                        <p>
                          Ask questions about your indexed
                          legal documents and connected evidence.
                        </p>

                        <div className="suggestions">
                          {[
                            "Summarize the key findings in the documents.",
                            "Which legal provisions are referenced?",
                            "Identify the cited judgments and their relationships.",
                          ].map((text) => (
                            <button
                              key={text}
                              onClick={() => setQuestion(text)}
                            >
                              {text}
                              <ArrowUpRight size={15} />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {askedQuestion && (
                      <div className="question-card">
                        <small>YOUR QUESTION</small>
                        <p>{askedQuestion}</p>
                      </div>
                    )}

                    {busy && (
                      <div className="loading-state">
                        <LoaderCircle className="spin" size={23} />
                        Retrieving legal evidence and generating
                        your response...
                      </div>
                    )}

                    {result && (
                      <article className="answer-card">
                        <div className="answer-heading">
                          <Scale size={20} />
                          <strong>Research response</strong>
                        </div>

                        <div className="markdown">
                          <ReactMarkdown>
                            {result.answer}
                          </ReactMarkdown>
                        </div>

                        <small className="disclaimer">
                          AI-generated legal research assistance.
                          Verify conclusions against original documents.
                        </small>
                      </article>
                    )}

                    <form className="query-box" onSubmit={ask}>
                      <textarea
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Ask a legal research question..."
                        rows={3}
                        maxLength={5000}
                      />

                      <div className="query-footer">
                        <select
                          value={mode}
                          onChange={(e) => setMode(e.target.value)}
                        >
                          <option value="graphrag">
                            GraphRAG retrieval
                          </option>
                          <option value="vector">
                            Vector retrieval
                          </option>
                        </select>

                        <button
                          className="primary-button"
                          disabled={
                            busy ||
                            !question.trim() ||
                            !ready.length
                          }
                        >
                          Research <ArrowRight size={17} />
                        </button>
                      </div>
                    </form>

                    {!ready.length && (
                      <p className="muted">
                        Upload a document and wait for indexing
                        before asking a question.
                      </p>
                    )}
                  </section>

                  <aside className="evidence-panel">
                    <div className="panel-heading">
                      <BookOpen size={19} />
                      <h3>Supporting evidence</h3>
                    </div>

                    {!result?.citations?.length && (
                      <p className="muted">
                        Supporting passages will appear here
                        after a research response.
                      </p>
                    )}

                    {result?.citations?.map((item: any) => (
                      <div className="citation-card" key={item.id}>
                        <div className="citation-top">
                          <span>{item.id}</span>
                          <small>Page {item.page}</small>
                        </div>

                        <h4>{item.document_name}</h4>
                        <p>{item.text}</p>
                        <small>{item.retrieval} retrieval</small>
                      </div>
                    ))}
                  </aside>
                </div>
              )}

              {page === "documents" && (
                <>
                  <div className="stats-grid">
                    {[
                      ["Documents", documents.length],
                      ["Indexed", ready.length],
                      [
                        "Legal entities",
                        ready.reduce(
                          (sum, doc) => sum + (doc.entity_count || 0),
                          0
                        ),
                      ],
                      [
                        "Evidence chunks",
                        ready.reduce(
                          (sum, doc) => sum + (doc.chunk_count || 0),
                          0
                        ),
                      ],
                    ].map(([label, value]) => (
                      <div className="stat-card" key={label}>
                        <span>{label}</span>
                        <strong>{value}</strong>
                      </div>
                    ))}
                  </div>

                  <label className="upload-zone">
                    <Upload size={28} strokeWidth={1.5} />
                    <h3>
                      {uploading ? "Uploading..." : "Upload legal documents"}
                    </h3>
                    <p>PDF, TXT or DOCX · Up to 25 MB per file</p>
                    <small>
                      Use public or fictional documents only.
                      Document text is processed by Gemini.
                    </small>

                    <input
                      type="file"
                      multiple
                      accept=".pdf,.txt,.docx"
                      disabled={uploading}
                      onChange={(e) => {
                        uploadFiles(e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </label>

                  <div className="table-container">
                    <table>
                      <thead>
                        <tr>
                          <th>Document</th>
                          <th>Status</th>
                          <th>Pages</th>
                          <th>Chunks</th>
                          <th>Entities</th>
                        </tr>
                      </thead>

                      <tbody>
                        {documents.map((doc) => (
                          <tr key={doc.id}>
                            <td>
                              <div className="file-name">
                                <FileText size={19} />
                                {doc.name}
                              </div>
                              {doc.error && (
                                <small className="error-text">
                                  {doc.error}
                                </small>
                              )}
                            </td>

                            <td>
                              <span className={`status ${doc.status}`}>
                                {doc.status === "ready" ? (
                                  <CheckCircle2 size={14} />
                                ) : doc.status === "processing" ? (
                                  <LoaderCircle size={14} className="spin" />
                                ) : (
                                  <AlertCircle size={14} />
                                )}
                                {doc.status}
                              </span>
                            </td>

                            <td>{doc.page_count || 0}</td>
                            <td>{doc.chunk_count || 0}</td>
                            <td>{doc.entity_count || 0}</td>
                          </tr>
                        ))}

                        {!documents.length && (
                          <tr>
                            <td colSpan={5} className="table-empty">
                              No documents uploaded yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {page === "graph" && (
                <>
                  <p className="muted">
                    Explore connected legal entities.
                    Select a relationship to inspect its evidence.
                  </p>
                  <KnowledgeGraph edges={edges} />
                </>
              )}

              {page === "history" && (
                <div className="history-list">
                  {!history.length && (
                    <div className="empty-state">
                      <History size={35} />
                      <h2>No research history yet</h2>
                      <p>Your previous research will appear here.</p>
                    </div>
                  )}

                  {history.map((item) => (
                    <details className="history-card" key={item.id}>
                      <summary>
                        <div>
                          <strong>{item.question}</strong>
                          <small>
                            {new Date(item.created_at).toLocaleString()}
                            {" · "}{item.mode}
                          </small>
                        </div>
                        <ChevronDown size={18} />
                      </summary>

                      <div className="markdown">
                        <ReactMarkdown>
                          {item.answer}
                        </ReactMarkdown>
                      </div>
                    </details>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {modal && (
        <div className="modal-overlay">
          <form className="modal" onSubmit={createCase}>
            <div className="modal-heading">
              <h2>New research workspace</h2>

              <button
                type="button"
                className="icon-button"
                onClick={() => setModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <p>Give your legal research collection a name.</p>

            <label>
              Workspace name
              <input
                autoFocus
                required
                maxLength={150}
                value={caseName}
                onChange={(e) => setCaseName(e.target.value)}
                placeholder="e.g. Constitutional Law Research"
              />
            </label>

            {error && <p className="error-text">{error}</p>}

            <button className="primary-button">
              Create workspace <ArrowRight size={17} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<
    "landing" | "auth" | "workspace"
  >("landing");

  const [signup, setSignup] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(!!getToken());

  useEffect(() => {
    if (!getToken()) return;

    api.me()
      .then((data) => {
        setUser(data);
        setScreen("workspace");
      })
      .catch(() => clearToken())
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="app-loading">
        <Brand />
        <p>Loading your workspace...</p>
      </div>
    );
  }

  if (screen === "workspace" && user) {
    return (
      <Workspace
        user={user}
        onLogout={() => {
          clearToken();
          setUser(null);
          setScreen("landing");
        }}
      />
    );
  }

  if (screen === "auth") {
    return (
      <Auth
        register={signup}
        onBack={() => setScreen("landing")}
        onSuccess={(data) => {
          setUser(data);
          setScreen("workspace");
        }}
      />
    );
  }

  return (
    <Landing
      onStart={(register) => {
        setSignup(register);
        setScreen("auth");
      }}
    />
  );
}