import { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Home,
  BarChart2,
  Compass,
  Library,
  Play,
  Pause,
  Square,
  Flame,
  Clock,
  BookMarked,
  ChevronLeft,
  Minus,
  Plus,
  Search,
  Sparkles,
  Star,
  User,
  Eye,
  EyeOff,
  Camera,
  Wifi,
  WifiOff,
  Bell,
  Moon,
  Shield,
  LogOut,
  X,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";

// ─── Data ────────────────────────────────────────────────────────────────────

const BOOKS = [
  {
    id: 1,
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    total: 662,
    current: 412,
    status: "reading",
    color: "#3B2A1A",
    spine: "#C9A96E",
  },
  {
    id: 2,
    title: "Piranesi",
    author: "Susanna Clarke",
    total: 272,
    current: 272,
    status: "finished",
    color: "#1A2A3B",
    spine: "#7EAEC9",
  },
  {
    id: 3,
    title: "Babel",
    author: "R. F. Kuang",
    total: 544,
    current: 0,
    status: "toread",
    color: "#1A1A2A",
    spine: "#9E7EC9",
  },
  {
    id: 4,
    title: "Jonathan Strange & Mr Norrell",
    author: "Susanna Clarke",
    total: 782,
    current: 150,
    status: "reading",
    color: "#1A2A1A",
    spine: "#7EC99E",
  },
  {
    id: 5,
    title: "The Secret History",
    author: "Donna Tartt",
    total: 524,
    current: 524,
    status: "finished",
    color: "#2A1A1A",
    spine: "#C97E7E",
  },
  {
    id: 6,
    title: "A Gentleman in Moscow",
    author: "Amor Towles",
    total: 462,
    current: 0,
    status: "toread",
    color: "#2A2A1A",
    spine: "#C9C97E",
  },
];

const WEEK_DATA = [
  { day: "Mon", minutes: 45 },
  { day: "Tue", minutes: 72 },
  { day: "Wed", minutes: 28 },
  { day: "Thu", minutes: 90 },
  { day: "Fri", minutes: 55 },
  { day: "Sat", minutes: 120 },
  { day: "Sun", minutes: 38 },
];

const TROPES = [
  "Dark Academia",
  "Fantasy",
  "Literary Fiction",
  "Mystery",
  "Historical",
  "Sci-Fi",
  "Magical Realism",
  "Thriller",
];

const AI_RECOMMENDATION = {
  title: "If We Were Villains",
  author: "M. L. Rio",
  year: 2017,
  pages: 354,
  rating: 4.4,
  why: "Based on your love of Donna Tartt's psychological depth and Susanna Clarke's lush prose, this dark academia novel set in a theatre conservatory shares the same obsessive, claustrophobic atmosphere you gravitate toward — with a murder mystery threaded through Shakespeare.",
};

// ─── Design tokens ────────────────────────────────────────────────────────────

const C = {
  bg: "#0C0B09",
  card: "#181612",
  card2: "#1E1C18",
  secondary: "#232018",
  muted: "#2A2620",
  gold: "#C9A96E",
  goldDim: "rgba(201,169,110,0.15)",
  goldBorder: "rgba(201,169,110,0.25)",
  fg: "#F0EBE0",
  fgSub: "#B8B0A0",
  fgMuted: "#8A7F6E",
  border: "rgba(240,235,224,0.07)",
  borderFocus: "rgba(201,169,110,0.35)",
} as const;

const F = {
  serif: "'Playfair Display', serif",
  sans: "'DM Sans', sans-serif",
  mono: "'DM Mono', monospace",
} as const;

// ─── Shared components ────────────────────────────────────────────────────────

function BookCover({
  book,
  size = "md",
}: {
  book: (typeof BOOKS)[0];
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "w-10 h-14", md: "w-14 h-20", lg: "w-28 h-40" };
  const textSizes = { sm: "text-[7px]", md: "text-[8px]", lg: "text-xs" };
  return (
    <div
      className={`${sizes[size]} rounded-sm flex-shrink-0 relative overflow-hidden`}
      style={{ backgroundColor: book.color }}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ backgroundColor: book.spine }}
      />
      <div className="absolute inset-0 flex flex-col justify-end p-1.5">
        <span
          className={`${textSizes[size]} font-medium leading-tight`}
          style={{ color: book.spine, fontFamily: F.mono }}
        >
          {book.title
            .split(" ")
            .slice(0, 3)
            .map((w) => w[0])
            .join("")}
        </span>
      </div>
    </div>
  );
}

function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="relative h-1 rounded-full overflow-hidden" style={{ backgroundColor: C.muted }}>
      <div
        className="absolute left-0 top-0 bottom-0 rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, backgroundColor: C.gold }}
      />
    </div>
  );
}

function CircularProgress({
  value,
  max,
  size = 120,
}: {
  value: number;
  max: number;
  size?: number;
}) {
  const pct = max > 0 ? value / max : 0;
  const r = (size - 16) / 2;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.muted} strokeWidth={7} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={C.gold}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        style={{ transition: "stroke-dasharray 0.6s ease" }}
      />
    </svg>
  );
}

function Toggle({
  on,
  onToggle,
}: {
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="relative flex-shrink-0 transition-all duration-300"
      style={{
        width: 44,
        height: 24,
        borderRadius: 12,
        backgroundColor: on ? C.gold : C.muted,
      }}
    >
      <div
        className="absolute top-1 transition-all duration-300"
        style={{
          width: 16,
          height: 16,
          borderRadius: 8,
          backgroundColor: on ? C.bg : C.fgMuted,
          left: on ? 24 : 4,
        }}
      />
    </button>
  );
}

function TextInput({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  suffix,
}: {
  label?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  suffix?: React.ReactNode;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      {label && (
        <p
          className="text-xs mb-1.5"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          {label}
        </p>
      )}
      <div
        className="flex items-center rounded-xl px-4 transition-all duration-200"
        style={{
          backgroundColor: C.secondary,
          border: `1px solid ${focused ? C.borderFocus : C.border}`,
          height: 48,
        }}
      >
        <input
          className="flex-1 bg-transparent outline-none text-sm"
          style={{ color: C.fg, fontFamily: F.sans }}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          type={type}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {suffix}
      </div>
    </div>
  );
}

// ─── Screen: Login ────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [tab, setTab] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="flex flex-col h-full px-6 py-8">
      {/* Logo mark */}
      <div className="flex items-center gap-2 mb-12">
        <div
          className="w-8 h-8 rounded flex items-center justify-center"
          style={{ backgroundColor: C.goldDim, border: `1px solid ${C.goldBorder}` }}
        >
          <BookOpen size={16} style={{ color: C.gold }} />
        </div>
        <span
          className="text-sm tracking-widest uppercase"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Folio
        </span>
      </div>

      {/* Heading */}
      <div className="mb-8">
        <h1
          className="text-3xl font-medium mb-2"
          style={{ fontFamily: F.serif, color: C.fg }}
        >
          {tab === "in" ? "Welcome Back" : "Begin Your\nChapter"}
        </h1>
        <p className="text-sm" style={{ color: C.fgMuted }}>
          {tab === "in"
            ? "Your library is waiting for you."
            : "Create a private reading space — no tracking, ever."}
        </p>
      </div>

      {/* Tab switcher */}
      <div
        className="flex rounded-xl p-1 mb-7"
        style={{ backgroundColor: C.secondary }}
      >
        {(["in", "up"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="flex-1 py-2 rounded-lg text-xs font-medium transition-all duration-200"
            style={{
              backgroundColor: tab === t ? C.card : "transparent",
              color: tab === t ? C.fg : C.fgMuted,
              fontFamily: F.mono,
            }}
          >
            {t === "in" ? "Sign In" : "Create Account"}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className="flex flex-col gap-4 mb-6">
        <TextInput
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
          type="email"
        />
        <div>
          <p
            className="text-xs mb-1.5"
            style={{ color: C.fgMuted, fontFamily: F.mono }}
          >
            Password
          </p>
          <div
            className="flex items-center rounded-xl px-4 transition-all duration-200"
            style={{
              backgroundColor: C.secondary,
              border: `1px solid ${C.border}`,
              height: 48,
            }}
          >
            <input
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: C.fg, fontFamily: F.sans }}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPw ? "text" : "password"}
            />
            <button
              onClick={() => setShowPw((v) => !v)}
              style={{ color: C.fgMuted }}
            >
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>
      </div>

      {/* Primary CTA */}
      <button
        onClick={onLogin}
        className="w-full py-4 rounded-xl text-sm font-medium mb-4 transition-all duration-200 active:scale-95"
        style={{ backgroundColor: C.gold, color: C.bg, fontFamily: F.sans }}
      >
        {tab === "in" ? "Sign In" : "Create Account"}
      </button>

      {/* Secondary link */}
      <div className="text-center mb-auto">
        <button
          className="text-sm transition-all"
          style={{ color: C.gold }}
          onClick={() => setTab(tab === "in" ? "up" : "in")}
        >
          {tab === "in" ? "Create an account" : "Already have an account? Sign in"}
        </button>
      </div>

      {/* Privacy footnote */}
      <div
        className="flex items-start gap-2 rounded-xl p-4 mt-6"
        style={{
          backgroundColor: C.goldDim,
          border: `1px solid ${C.goldBorder}`,
        }}
      >
        <Shield size={13} style={{ color: C.gold, flexShrink: 0, marginTop: 1 }} />
        <p className="text-xs leading-relaxed" style={{ color: C.fgSub }}>
          All reading data stays on your device. No analytics, no ad targeting,
          no third-party data sharing — ever. Your library is yours alone.
        </p>
      </div>
    </div>
  );
}

// ─── Screen: Profile ─────────────────────────────────────────────────────────

function ProfileScreen() {
  const [settings, setSettings] = useState({
    offline: true,
    notifications: false,
    darkMode: true,
    privateStats: true,
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings((s) => ({ ...s, [key]: !s[key] }));

  const SETTING_ROWS = [
    {
      key: "offline" as const,
      icon: WifiOff,
      label: "Offline / Local Data Mode",
      sub: "Never syncs to any server",
      highlight: true,
    },
    {
      key: "privateStats" as const,
      icon: Shield,
      label: "Private Statistics",
      sub: "Stats stay on-device only",
      highlight: false,
    },
    {
      key: "notifications" as const,
      icon: Bell,
      label: "Reading Reminders",
      sub: "Daily nudge to open a book",
      highlight: false,
    },
    {
      key: "darkMode" as const,
      icon: Moon,
      label: "Dark Mode",
      sub: "Always on — easy on the eyes",
      highlight: false,
    },
  ];

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{ scrollbarWidth: "none" }}
    >
      {/* Header */}
      <div className="px-5 pt-6 pb-5 text-center">
        {/* Avatar */}
        <div
          className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4 relative"
          style={{
            backgroundColor: C.goldDim,
            border: `2px solid ${C.goldBorder}`,
          }}
        >
          <span
            className="text-3xl font-medium"
            style={{ fontFamily: F.serif, color: C.gold }}
          >
            A.
          </span>
          <div
            className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center"
            style={{ backgroundColor: C.secondary, border: `1px solid ${C.border}` }}
          >
            <Camera size={11} style={{ color: C.fgMuted }} />
          </div>
        </div>

        <h2
          className="text-xl font-medium mb-0.5"
          style={{ fontFamily: F.serif, color: C.fg }}
        >
          A. Reader
        </h2>
        <p className="text-xs" style={{ color: C.fgMuted, fontFamily: F.mono }}>
          Member since January 2024
        </p>
      </div>

      {/* Lifetime stats */}
      <div className="px-5 mb-6">
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Lifetime Stats
        </p>
        <div
          className="rounded-xl overflow-hidden"
          style={{ backgroundColor: C.card }}
        >
          <div className="grid grid-cols-3 divide-x" style={{ borderColor: C.border }}>
            {[
              { label: "Books", value: "24" },
              { label: "Pages", value: "7,841" },
              { label: "Hours", value: "196" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col items-center py-5">
                <span
                  className="text-xl font-medium"
                  style={{ color: C.fg, fontFamily: F.mono }}
                >
                  {value}
                </span>
                <span
                  className="text-xs mt-0.5"
                  style={{ color: C.fgMuted }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="px-5 mb-6">
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Preferences
        </p>
        <div
          className="rounded-xl overflow-hidden flex flex-col divide-y"
          style={{
            backgroundColor: C.card,
            borderColor: C.border,
          }}
        >
          {SETTING_ROWS.map(({ key, icon: Icon, label, sub, highlight }) => (
            <div
              key={key}
              className="flex items-center gap-3 px-4 py-3.5"
              style={
                highlight
                  ? { backgroundColor: "rgba(201,169,110,0.06)" }
                  : {}
              }
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: highlight ? C.goldDim : C.secondary,
                }}
              >
                <Icon
                  size={15}
                  style={{ color: highlight ? C.gold : C.fgMuted }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-medium"
                  style={{ color: highlight ? C.gold : C.fg }}
                >
                  {label}
                </p>
                <p className="text-xs" style={{ color: C.fgMuted }}>
                  {sub}
                </p>
              </div>
              <Toggle on={settings[key]} onToggle={() => toggle(key)} />
            </div>
          ))}
        </div>
      </div>

      {/* Reading goal */}
      <div className="px-5 mb-6">
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          2024 Reading Goal
        </p>
        <div
          className="rounded-xl p-4"
          style={{ backgroundColor: C.card }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm" style={{ color: C.fg }}>
              8 of 24 books
            </span>
            <span
              className="text-sm"
              style={{ color: C.gold, fontFamily: F.mono }}
            >
              33%
            </span>
          </div>
          <ProgressBar value={8} max={24} />
        </div>
      </div>

      {/* Log out */}
      <div className="px-5 pb-6">
        <button
          className="w-full py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all"
          style={{
            backgroundColor: C.secondary,
            color: C.fgMuted,
            border: `1px solid ${C.border}`,
          }}
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </div>
  );
}

// ─── Screen: Add Book ─────────────────────────────────────────────────────────

function AddBookScreen({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pages, setPages] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const SEARCH_RESULTS = searchQuery.length > 1
    ? [
        { title: "The Midnight Library", author: "Matt Haig", pages: 304 },
        { title: "Midnight in the Garden of Good and Evil", author: "John Berendt", pages: 388 },
      ]
    : [];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-3 flex-shrink-0">
        <button
          onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-full transition-all"
          style={{ backgroundColor: C.secondary, color: C.fg }}
        >
          <ChevronLeft size={18} />
        </button>
        <div>
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: C.fgMuted, fontFamily: F.mono }}
          >
            Collection
          </p>
          <h1
            className="text-xl font-medium"
            style={{ fontFamily: F.serif, color: C.fg }}
          >
            Add a Book
          </h1>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto px-5 pb-6"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Search */}
        <div className="mb-6">
          <p
            className="text-xs tracking-widest uppercase mb-3"
            style={{ color: C.fgMuted, fontFamily: F.mono }}
          >
            Search Catalogue
          </p>
          <div
            className="flex items-center rounded-xl px-4 gap-3 transition-all duration-200"
            style={{
              backgroundColor: C.secondary,
              border: `1px solid ${searchFocused ? C.borderFocus : C.border}`,
              height: 52,
            }}
          >
            <Search size={16} style={{ color: C.fgMuted, flexShrink: 0 }} />
            <input
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: C.fg, fontFamily: F.sans }}
              placeholder="Search by title, author, or ISBN…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
            {searchQuery.length > 0 && (
              <button onClick={() => setSearchQuery("")} style={{ color: C.fgMuted }}>
                <X size={14} />
              </button>
            )}
          </div>

          {/* Search results dropdown */}
          {SEARCH_RESULTS.length > 0 && (
            <div
              className="mt-1 rounded-xl overflow-hidden flex flex-col divide-y"
              style={{ backgroundColor: C.card2, borderColor: C.border }}
            >
              {SEARCH_RESULTS.map((r) => (
                <button
                  key={r.title}
                  onClick={() => {
                    setTitle(r.title);
                    setAuthor(r.author);
                    setPages(String(r.pages));
                    setSearchQuery("");
                  }}
                  className="flex items-center gap-3 px-4 py-3 w-full text-left"
                >
                  <div
                    className="w-8 h-11 rounded flex-shrink-0"
                    style={{ backgroundColor: C.muted }}
                  />
                  <div>
                    <p className="text-sm" style={{ color: C.fg }}>
                      {r.title}
                    </p>
                    <p className="text-xs" style={{ color: C.fgMuted }}>
                      {r.author} · {r.pages} pp
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
          <span
            className="text-xs"
            style={{ color: C.fgMuted, fontFamily: F.mono }}
          >
            or enter manually
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
        </div>

        {/* Manual entry */}
        <div className="flex flex-col gap-4 mb-5">
          <TextInput
            label="Book Title"
            placeholder="e.g. The Name of the Wind"
            value={title}
            onChange={setTitle}
          />
          <TextInput
            label="Author"
            placeholder="e.g. Patrick Rothfuss"
            value={author}
            onChange={setAuthor}
          />
          <TextInput
            label="Total Page Count"
            placeholder="e.g. 662"
            value={pages}
            onChange={setPages}
            type="number"
          />
        </div>

        {/* ISBN ghost button */}
        <button
          className="w-full py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all duration-200 mb-6"
          style={{
            backgroundColor: "transparent",
            border: `1px solid ${C.goldBorder}`,
            color: C.gold,
            fontFamily: F.sans,
          }}
        >
          <Camera size={15} />
          Scan ISBN Barcode
        </button>

        {/* Reading status */}
        <div className="mb-6">
          <p
            className="text-xs tracking-widest uppercase mb-3"
            style={{ color: C.fgMuted, fontFamily: F.mono }}
          >
            Reading Status
          </p>
          <div className="flex gap-2">
            {[
              { key: "reading", label: "Currently Reading" },
              { key: "toread", label: "To Read" },
              { key: "finished", label: "Finished" },
            ].map(({ key, label }) => (
              <button
                key={key}
                className="flex-1 py-2 rounded-lg text-xs font-medium transition-all"
                style={{
                  backgroundColor: key === "toread" ? C.gold : C.secondary,
                  color: key === "toread" ? C.bg : C.fgMuted,
                  fontFamily: F.mono,
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Save button */}
        <button
          className="w-full py-4 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95"
          style={{
            backgroundColor:
              title && author && pages ? C.gold : C.muted,
            color: title && author && pages ? C.bg : C.fgMuted,
          }}
        >
          Add to Library
        </button>
      </div>
    </div>
  );
}

// ─── Screen: Book Detail (Expanded) ──────────────────────────────────────────

function BookDetailScreen({
  bookId,
  onBack,
  onDiscover,
}: {
  bookId: number;
  onBack: () => void;
  onDiscover: () => void;
}) {
  const bookData = BOOKS.find((b) => b.id === bookId)!;
  const [currentPage, setCurrentPage] = useState(bookData.current);
  const pct = Math.round((currentPage / bookData.total) * 100);

  const nudge = (delta: number) =>
    setCurrentPage((p) => Math.min(bookData.total, Math.max(0, p + delta)));

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: C.bg }}>
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-3 flex-shrink-0">
        <button
          onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-full"
          style={{ backgroundColor: C.secondary, color: C.fg }}
        >
          <ChevronLeft size={18} />
        </button>
        <p
          className="text-xs tracking-widest uppercase"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Book Details
        </p>
      </div>

      <div
        className="flex-1 overflow-y-auto px-5 pb-6"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Large cover */}
        <div className="flex justify-center mb-6">
          <div
            className="rounded-xl overflow-hidden relative"
            style={{
              width: 140,
              height: 200,
              backgroundColor: bookData.color,
              boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)`,
            }}
          >
            <div
              className="absolute left-0 top-0 bottom-0 w-3"
              style={{ backgroundColor: bookData.spine }}
            />
            <div className="absolute inset-0 flex items-end p-4">
              <div>
                <p
                  className="text-sm font-medium leading-snug mb-1"
                  style={{ color: bookData.spine, fontFamily: F.serif }}
                >
                  {bookData.title.split(" ").slice(0, 4).join(" ")}
                </p>
                <p
                  className="text-xs opacity-70"
                  style={{ color: bookData.spine, fontFamily: F.mono }}
                >
                  {bookData.author.split(" ").slice(-1)[0].toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Title + Author */}
        <div className="text-center mb-7">
          <h2
            className="text-2xl font-medium leading-snug mb-1"
            style={{ fontFamily: F.serif, color: C.fg }}
          >
            {bookData.title}
          </h2>
          <p className="text-sm" style={{ color: C.fgMuted }}>
            {bookData.author}
          </p>
        </div>

        {/* Circular Progress */}
        <div className="flex flex-col items-center mb-7">
          <div className="relative" style={{ width: 140, height: 140 }}>
            <CircularProgress value={currentPage} max={bookData.total} size={140} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-3xl font-medium leading-none"
                style={{ color: C.gold, fontFamily: F.mono }}
              >
                {pct}%
              </span>
              <span className="text-xs mt-1" style={{ color: C.fgMuted }}>
                complete
              </span>
            </div>
          </div>
          <p
            className="text-xs mt-3"
            style={{ color: C.fgMuted, fontFamily: F.mono }}
          >
            {currentPage} of {bookData.total} pages
          </p>
        </div>

        {/* Quick log controls */}
        <div
          className="rounded-xl p-5 mb-4"
          style={{
            backgroundColor: C.card,
            border: `1px solid ${C.border}`,
          }}
        >
          <p
            className="text-xs tracking-widest uppercase mb-4 text-center"
            style={{ color: C.fgMuted, fontFamily: F.mono }}
          >
            Log Reading Progress
          </p>

          {/* Large tap targets */}
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => nudge(-10)}
              className="flex items-center justify-center rounded-xl transition-all active:scale-95"
              style={{
                width: 56,
                height: 56,
                backgroundColor: C.secondary,
                color: C.fg,
                flexShrink: 0,
              }}
            >
              <Minus size={22} />
            </button>
            <input
              type="number"
              value={currentPage}
              onChange={(e) => {
                const v = parseInt(e.target.value) || 0;
                setCurrentPage(Math.min(bookData.total, Math.max(0, v)));
              }}
              className="flex-1 text-center py-3 rounded-xl text-2xl font-medium outline-none"
              style={{
                backgroundColor: C.secondary,
                color: C.fg,
                fontFamily: F.mono,
                border: `1px solid ${C.goldBorder}`,
                height: 56,
              }}
            />
            <button
              onClick={() => nudge(10)}
              className="flex items-center justify-center rounded-xl transition-all active:scale-95"
              style={{
                width: 56,
                height: 56,
                backgroundColor: C.gold,
                color: C.bg,
                flexShrink: 0,
              }}
            >
              <Plus size={22} />
            </button>
          </div>

          {/* Quick jump buttons */}
          <div className="flex gap-2">
            {[1, 5, 10, 25].map((n) => (
              <button
                key={n}
                onClick={() => nudge(n)}
                className="flex-1 py-2 rounded-lg text-xs transition-all"
                style={{
                  backgroundColor: C.secondary,
                  color: C.fgMuted,
                  fontFamily: F.mono,
                }}
              >
                +{n}
              </button>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            {
              label: "Pages Left",
              value: String(bookData.total - currentPage),
            },
            {
              label: "Est. Hours",
              value: String(Math.ceil((bookData.total - currentPage) / 40)),
            },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl p-4"
              style={{ backgroundColor: C.card }}
            >
              <div
                className="text-xl font-medium mb-0.5"
                style={{ color: C.fg, fontFamily: F.mono }}
              >
                {value}
              </div>
              <div className="text-xs" style={{ color: C.fgMuted }}>
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Start reading session */}
        <button
          className="w-full py-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 mb-4"
          style={{ backgroundColor: C.gold, color: C.bg }}
        >
          <Play size={15} />
          Start Reading Session
        </button>

        {/* AI recommendations link */}
        <button
          onClick={onDiscover}
          className="w-full py-3 flex items-center justify-center gap-2 text-sm transition-all"
          style={{ color: C.gold }}
        >
          <Sparkles size={13} />
          Get AI recommendations based on this book
        </button>
      </div>
    </div>
  );
}

// ─── Screen: Home Dashboard ───────────────────────────────────────────────────

function HomeScreen({ onBookPress }: { onBookPress: (id: number) => void }) {
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (timerRunning) {
      intervalRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [timerRunning]);

  const fmt = (s: number) =>
    `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(
      Math.floor((s % 3600) / 60)
    ).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const activeBook = BOOKS.find((b) => b.status === "reading");

  return (
    <div className="flex flex-col gap-6 px-5 py-6">
      <div>
        <p
          className="text-xs tracking-widest uppercase mb-1"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Tuesday, 1 July
        </p>
        <h1
          className="text-2xl font-medium"
          style={{ fontFamily: F.serif, color: C.fg }}
        >
          Good evening, A.
        </h1>
      </div>

      {/* Timer card */}
      <div
        className="rounded-xl p-5 flex flex-col gap-4"
        style={{
          backgroundColor: C.card,
          border: `1px solid rgba(201,169,110,0.15)`,
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p
              className="text-xs tracking-widest uppercase"
              style={{ color: C.fgMuted, fontFamily: F.mono }}
            >
              Reading Session
            </p>
            {activeBook && (
              <p className="text-sm mt-0.5" style={{ color: C.gold }}>
                {activeBook.title}
              </p>
            )}
          </div>
          {timerRunning && (
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: C.gold }}
            />
          )}
        </div>

        <div
          className="text-5xl tracking-tight text-center py-2"
          style={{
            fontFamily: F.mono,
            color: timerRunning ? C.gold : C.fg,
          }}
        >
          {fmt(elapsed)}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setTimerRunning((r) => !r)}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all duration-200"
            style={{
              backgroundColor: timerRunning ? C.secondary : C.gold,
              color: timerRunning ? C.gold : C.bg,
              border: timerRunning ? `1px solid ${C.goldBorder}` : "none",
            }}
          >
            {timerRunning ? (
              <><Pause size={14} />Pause</>
            ) : (
              <><Play size={14} />Start Reading</>
            )}
          </button>
          {elapsed > 0 && (
            <button
              onClick={() => { setTimerRunning(false); setElapsed(0); }}
              className="flex items-center justify-center w-12 rounded-lg"
              style={{ backgroundColor: C.secondary, color: C.fgMuted }}
            >
              <Square size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Daily stats */}
      <div>
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Today
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Pages Read", value: "47", icon: BookOpen },
            { label: "Minutes Read", value: "68", icon: Clock },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-xl p-4 flex flex-col gap-2"
              style={{ backgroundColor: C.card }}
            >
              <Icon size={16} style={{ color: C.fgMuted }} />
              <div>
                <div
                  className="text-2xl font-medium"
                  style={{ color: C.fg, fontFamily: F.mono }}
                >
                  {value}
                </div>
                <div className="text-xs mt-0.5" style={{ color: C.fgMuted }}>
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Streak */}
      <div
        className="rounded-xl p-4 flex items-center gap-4"
        style={{ backgroundColor: C.card }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: C.goldDim }}
        >
          <Flame size={18} style={{ color: C.gold }} />
        </div>
        <div>
          <div
            className="text-xl font-medium"
            style={{ color: C.fg, fontFamily: F.mono }}
          >
            14 day streak
          </div>
          <div className="text-xs" style={{ color: C.fgMuted }}>
            Keep it going — read today to continue
          </div>
        </div>
      </div>

      {/* Currently reading */}
      <div>
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Currently Reading
        </p>
        <div className="flex flex-col gap-2">
          {BOOKS.filter((b) => b.status === "reading").map((book) => (
            <button
              key={book.id}
              onClick={() => onBookPress(book.id)}
              className="flex items-center gap-3 rounded-xl p-3 w-full text-left"
              style={{ backgroundColor: C.card }}
            >
              <BookCover book={book} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate" style={{ color: C.fg }}>
                  {book.title}
                </div>
                <div className="text-xs mb-2" style={{ color: C.fgMuted }}>
                  {book.author}
                </div>
                <ProgressBar value={book.current} max={book.total} />
                <div
                  className="text-xs mt-1"
                  style={{ color: C.fgMuted, fontFamily: F.mono }}
                >
                  p. {book.current} / {book.total}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Screen: Library ──────────────────────────────────────────────────────────

function LibraryScreen({
  onBookPress,
  onAddBook,
}: {
  onBookPress: (id: number) => void;
  onAddBook: () => void;
}) {
  const [filter, setFilter] = useState<"reading" | "toread" | "finished">("reading");
  const tabs = [
    { key: "reading" as const, label: "Currently Reading" },
    { key: "toread" as const, label: "To Read" },
    { key: "finished" as const, label: "Finished" },
  ];
  const filtered = BOOKS.filter((b) => b.status === filter);

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-6 pb-4 flex items-start justify-between flex-shrink-0">
        <div>
          <p
            className="text-xs tracking-widest uppercase mb-1"
            style={{ color: C.fgMuted, fontFamily: F.mono }}
          >
            Your Collection
          </p>
          <h1
            className="text-2xl font-medium"
            style={{ fontFamily: F.serif, color: C.fg }}
          >
            Library
          </h1>
        </div>
        <button
          onClick={onAddBook}
          className="w-9 h-9 flex items-center justify-center rounded-full mt-1"
          style={{ backgroundColor: C.gold, color: C.bg }}
        >
          <Plus size={18} />
        </button>
      </div>

      <div
        className="px-5 flex gap-1 pb-4 flex-shrink-0 overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {tabs.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200"
            style={{
              backgroundColor: filter === key ? C.gold : C.secondary,
              color: filter === key ? C.bg : C.fgMuted,
              fontFamily: F.mono,
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        className="flex-1 overflow-y-auto px-5 pb-4 flex flex-col gap-3"
        style={{ scrollbarWidth: "none" }}
      >
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20 gap-3"
            style={{ color: C.fgMuted }}
          >
            <BookMarked size={32} />
            <p className="text-sm">No books here yet</p>
            <button
              onClick={onAddBook}
              className="text-sm px-4 py-2 rounded-lg mt-1"
              style={{ backgroundColor: C.secondary, color: C.gold }}
            >
              + Add a book
            </button>
          </div>
        ) : (
          filtered.map((book) => (
            <button
              key={book.id}
              onClick={() => onBookPress(book.id)}
              className="flex items-center gap-4 rounded-xl p-4 w-full text-left"
              style={{ backgroundColor: C.card }}
            >
              <BookCover book={book} size="md" />
              <div className="flex-1 min-w-0">
                <div
                  className="text-sm font-medium leading-snug mb-0.5"
                  style={{ color: C.fg, fontFamily: F.serif }}
                >
                  {book.title}
                </div>
                <div className="text-xs mb-3" style={{ color: C.fgMuted }}>
                  {book.author}
                </div>
                <ProgressBar value={book.current} max={book.total} />
                <div
                  className="flex items-center justify-between mt-1.5"
                  style={{ fontFamily: F.mono }}
                >
                  <span className="text-xs" style={{ color: C.fgMuted }}>
                    {book.total > 0
                      ? `${Math.round((book.current / book.total) * 100)}%`
                      : "0%"}
                  </span>
                  <span className="text-xs" style={{ color: C.fgMuted }}>
                    {book.total} pp
                  </span>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Screen: Statistics ───────────────────────────────────────────────────────

function StatsScreen() {
  const maxMinutes = Math.max(...WEEK_DATA.map((d) => d.minutes));
  return (
    <div
      className="flex flex-col h-full overflow-y-auto px-5 py-6"
      style={{ scrollbarWidth: "none" }}
    >
      <p
        className="text-xs tracking-widest uppercase mb-1"
        style={{ color: C.fgMuted, fontFamily: F.mono }}
      >
        Your Numbers
      </p>
      <h1
        className="text-2xl font-medium mb-6"
        style={{ fontFamily: F.serif, color: C.fg }}
      >
        Statistics
      </h1>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Books", value: "24" },
          { label: "Pages", value: "7,841" },
          { label: "Hours", value: "196" },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="rounded-xl p-4 text-center"
            style={{ backgroundColor: C.card }}
          >
            <div
              className="text-lg font-medium leading-tight mb-0.5"
              style={{ color: C.fg, fontFamily: F.mono }}
            >
              {value}
            </div>
            <div className="text-xs" style={{ color: C.fgMuted }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      <div
        className="rounded-xl p-5 mb-5"
        style={{ backgroundColor: C.card }}
      >
        <p
          className="text-xs tracking-widest uppercase mb-5"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Reading Time — Last 7 Days
        </p>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={WEEK_DATA}
              barCategoryGap="30%"
              margin={{ top: 0, right: 0, bottom: 0, left: -20 }}
            >
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: C.fgMuted, fontSize: 11, fontFamily: F.mono }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: C.fgMuted, fontSize: 10, fontFamily: F.mono }}
                tickFormatter={(v) => `${v}m`}
              />
              <Bar dataKey="minutes" radius={[4, 4, 0, 0]}>
                {WEEK_DATA.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      entry.minutes === maxMinutes
                        ? C.gold
                        : "rgba(201,169,110,0.25)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs mt-2" style={{ color: C.fgMuted }}>
          Peak day: Saturday · 120 min
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {[
          { label: "Average reading pace", value: "38 pages / hr" },
          { label: "Longest streak", value: "21 days" },
          { label: "Books this year", value: "8 of 24 goal" },
          { label: "Favourite genre", value: "Dark Academia" },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="flex items-center justify-between py-3 px-4 rounded-xl"
            style={{ backgroundColor: C.card }}
          >
            <span className="text-sm" style={{ color: C.fgMuted }}>
              {label}
            </span>
            <span
              className="text-sm font-medium"
              style={{ color: C.fg, fontFamily: F.mono }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Screen: Discover ─────────────────────────────────────────────────────────

function DiscoverScreen() {
  const [query, setQuery] = useState("");
  const [selectedTropes, setSelectedTropes] = useState<string[]>(["Dark Academia"]);

  const toggleTrope = (t: string) =>
    setSelectedTropes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );

  return (
    <div
      className="flex flex-col h-full overflow-y-auto px-5 py-6"
      style={{ scrollbarWidth: "none" }}
    >
      <p
        className="text-xs tracking-widest uppercase mb-1"
        style={{ color: C.fgMuted, fontFamily: F.mono }}
      >
        On-Device AI
      </p>
      <h1
        className="text-2xl font-medium mb-2"
        style={{ fontFamily: F.serif, color: C.fg }}
      >
        Discover
      </h1>
      <p className="text-sm mb-6" style={{ color: C.fgMuted }}>
        Private recommendations based only on your library.
      </p>

      <div
        className="flex items-center gap-3 rounded-xl px-4 py-3 mb-5"
        style={{
          backgroundColor: C.card,
          border: `1px solid ${C.border}`,
        }}
      >
        <Search size={16} style={{ color: C.fgMuted, flexShrink: 0 }} />
        <input
          className="flex-1 bg-transparent outline-none text-sm"
          style={{ color: C.fg }}
          placeholder="What do you want to read?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div>
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: C.fgMuted, fontFamily: F.mono }}
        >
          Tropes & Moods
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {TROPES.map((trope) => {
            const active = selectedTropes.includes(trope);
            return (
              <button
                key={trope}
                onClick={() => toggleTrope(trope)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  backgroundColor: active ? C.goldDim : C.secondary,
                  color: active ? C.gold : C.fgMuted,
                  border: `1px solid ${active ? C.goldBorder : "transparent"}`,
                }}
              >
                {trope}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={14} style={{ color: C.gold }} />
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: C.gold, fontFamily: F.mono }}
          >
            Recommended for you
          </p>
        </div>

        <div
          className="rounded-xl overflow-hidden"
          style={{
            backgroundColor: C.card,
            border: `1px solid ${C.goldBorder}`,
          }}
        >
          <div className="p-5 flex gap-4">
            <div
              className="w-20 h-28 rounded-md flex-shrink-0 relative overflow-hidden"
              style={{ backgroundColor: "#1A2A3B" }}
            >
              <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: "#7EAEC9" }} />
              <div className="absolute inset-0 flex items-end p-2">
                <span
                  className="text-[9px] font-medium leading-tight"
                  style={{ color: "#7EAEC9", fontFamily: F.serif }}
                >
                  If We Were Villains
                </span>
              </div>
            </div>
            <div className="flex-1">
              <h3
                className="text-base font-medium leading-snug mb-0.5"
                style={{ fontFamily: F.serif, color: C.fg }}
              >
                {AI_RECOMMENDATION.title}
              </h3>
              <p className="text-xs mb-3" style={{ color: C.fgMuted }}>
                {AI_RECOMMENDATION.author}
              </p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Star size={11} style={{ color: C.gold }} fill={C.gold} />
                  <span className="text-xs" style={{ color: C.gold, fontFamily: F.mono }}>
                    {AI_RECOMMENDATION.rating}
                  </span>
                </div>
                <span className="text-xs" style={{ color: C.fgMuted, fontFamily: F.mono }}>
                  {AI_RECOMMENDATION.pages} pp
                </span>
                <span className="text-xs" style={{ color: C.fgMuted, fontFamily: F.mono }}>
                  {AI_RECOMMENDATION.year}
                </span>
              </div>
            </div>
          </div>

          <div
            className="mx-5 mb-5 rounded-lg p-4"
            style={{
              backgroundColor: "rgba(201,169,110,0.07)",
              borderLeft: `2px solid ${C.goldBorder}`,
            }}
          >
            <p
              className="text-xs mb-1.5 tracking-widest uppercase"
              style={{ color: C.gold, fontFamily: F.mono }}
            >
              Why recommended
            </p>
            <p className="text-sm leading-relaxed" style={{ color: C.fgSub }}>
              {AI_RECOMMENDATION.why}
            </p>
          </div>

          <div className="px-5 pb-5 flex gap-3">
            <button
              className="flex-1 py-3 rounded-lg text-sm font-medium"
              style={{ backgroundColor: C.gold, color: C.bg }}
            >
              Add to Library
            </button>
            <button
              className="px-4 py-3 rounded-lg text-sm font-medium"
              style={{ backgroundColor: C.secondary, color: C.fgMuted }}
            >
              Skip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { key: "home", icon: Home, label: "Home" },
  { key: "library", icon: Library, label: "Library" },
  { key: "stats", icon: BarChart2, label: "Stats" },
  { key: "discover", icon: Compass, label: "Discover" },
  { key: "profile", icon: User, label: "Profile" },
] as const;

type NavKey = (typeof NAV_ITEMS)[number]["key"];
type Screen = NavKey | "detail" | "addbook" | "login";

// ─── App Root ─────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [activeNav, setActiveNav] = useState<NavKey>("home");
  const [detailBookId, setDetailBookId] = useState<number | null>(null);

  const handleBookPress = (id: number) => {
    setDetailBookId(id);
    setScreen("detail");
  };

  const handleBack = () => setScreen(activeNav);

  const handleNav = (key: NavKey) => {
    setActiveNav(key);
    setScreen(key);
  };

  const handleLogin = () => {
    setScreen("home");
    setActiveNav("home");
  };

  const isDetail = screen === "detail" || screen === "addbook";
  const isLogin = screen === "login";
  const showNav = !isDetail && !isLogin;

  return (
    <div
      className="size-full flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #0A0908 0%, #0D0C0A 100%)",
        fontFamily: F.sans,
      }}
    >
      {/* Phone shell */}
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          width: "min(390px, 100vw)",
          height: "min(844px, 100vh)",
          backgroundColor: C.bg,
          borderRadius: "clamp(0px, 3vw, 44px)",
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.04), 0 40px 80px rgba(0,0,0,0.8)",
        }}
      >
        {/* Status bar */}
        <div
          className="flex-shrink-0 flex items-center justify-between px-6 pt-3 pb-1"
          style={{ color: C.fg }}
        >
          <span className="text-xs font-medium" style={{ fontFamily: F.mono }}>
            9:41
          </span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5 items-end h-3">
              {[3, 4, 5, 4].map((h, i) => (
                <div
                  key={i}
                  className="w-1 rounded-sm"
                  style={{
                    height: `${h * 3}px`,
                    backgroundColor:
                      i < 3 ? C.fg : "rgba(240,235,224,0.3)",
                  }}
                />
              ))}
            </div>
            <Wifi size={12} style={{ color: C.fg }} />
            <div className="text-xs" style={{ fontFamily: F.mono }}>
              ▮▮▮
            </div>
          </div>
        </div>

        {/* Screen content */}
        <div className="flex-1 overflow-hidden relative">
          {screen === "login" && (
            <div className="absolute inset-0 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              <LoginScreen onLogin={handleLogin} />
            </div>
          )}
          {screen === "home" && (
            <div className="absolute inset-0 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              <HomeScreen onBookPress={handleBookPress} />
            </div>
          )}
          {screen === "library" && (
            <div className="absolute inset-0 flex flex-col">
              <LibraryScreen
                onBookPress={handleBookPress}
                onAddBook={() => setScreen("addbook")}
              />
            </div>
          )}
          {screen === "stats" && (
            <div className="absolute inset-0 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              <StatsScreen />
            </div>
          )}
          {screen === "discover" && (
            <div className="absolute inset-0 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              <DiscoverScreen />
            </div>
          )}
          {screen === "profile" && (
            <div className="absolute inset-0 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              <ProfileScreen />
            </div>
          )}
          {screen === "addbook" && (
            <div className="absolute inset-0 flex flex-col" style={{ backgroundColor: C.bg }}>
              <AddBookScreen onBack={handleBack} />
            </div>
          )}
          {screen === "detail" && detailBookId !== null && (
            <div className="absolute inset-0 flex flex-col" style={{ backgroundColor: C.bg }}>
              <BookDetailScreen
                bookId={detailBookId}
                onBack={handleBack}
                onDiscover={() => { setActiveNav("discover"); setScreen("discover"); }}
              />
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        {showNav && (
          <div
            className="flex-shrink-0 flex items-center justify-around px-1 pb-5 pt-2"
            style={{
              backgroundColor: C.bg,
              borderTop: `1px solid ${C.border}`,
            }}
          >
            {NAV_ITEMS.map(({ key, icon: Icon, label }) => {
              const active = activeNav === key;
              return (
                <button
                  key={key}
                  onClick={() => handleNav(key)}
                  className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all duration-200"
                >
                  <Icon
                    size={20}
                    strokeWidth={active ? 2 : 1.5}
                    style={{ color: active ? C.gold : C.fgMuted }}
                  />
                  <span
                    className="text-[10px] font-medium"
                    style={{
                      color: active ? C.gold : C.fgMuted,
                      fontFamily: F.mono,
                    }}
                  >
                    {label}
                  </span>
                  {active && (
                    <div
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: C.gold }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
