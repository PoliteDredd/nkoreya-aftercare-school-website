import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, ArrowRight, FileText } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { searchIndex } from "@/data/searchIndex";

const CATEGORY_COLORS: Record<string, string> = {
  Page:              "bg-primary/10 text-primary",
  Feature:           "bg-sky-light text-sky",
  Event:             "bg-coral-light text-coral",
  Subject:           "bg-grass-light text-grass",
  Approach:          "bg-lavender-light text-lavender",
  Program:           "bg-sunshine-light text-sunshine",
  About:             "bg-primary/10 text-primary",
  Milestone:         "bg-secondary/20 text-secondary-foreground",
  Admissions:        "bg-grass-light text-grass",
  "Admissions Step": "bg-grass-light text-grass",
  Gallery:           "bg-coral-light text-coral",
  Contact:           "bg-sky-light text-sky",
  Team:              "bg-lavender-light text-lavender",
};

function highlight(text: string, query: string) {
  if (!query.trim()) return <>{text}</>;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-secondary/40 text-foreground rounded px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [input, setInput] = useState(initialQuery);

  const query = searchParams.get("q") ?? "";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.page.toLowerCase().includes(q)
    );
  }, [query]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSearchParams({ q: input.trim() });
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="py-14 bg-gradient-to-br from-sky-light via-background to-lavender-light">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-3">
                Search
              </span>
              <h1 className="text-3xl md:text-4xl font-display text-foreground mb-6">
                Search the <span className="text-gradient">Website</span>
              </h1>

              {/* Search bar */}
              <form onSubmit={handleSubmit} className="flex items-center bg-card border border-border rounded-xl shadow-soft overflow-hidden">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Search for subjects, admissions, team, events…"
                  className="flex-1 px-5 py-3.5 text-sm bg-transparent text-foreground placeholder:text-muted-foreground outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-5 py-3.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 max-w-3xl">

            {/* Summary line */}
            {query && (
              <p className="text-sm text-muted-foreground mb-6">
                {results.length > 0
                  ? <>{results.length} result{results.length !== 1 ? "s" : ""} for <span className="font-semibold text-foreground">"{query}"</span></>
                  : <>No results for <span className="font-semibold text-foreground">"{query}"</span></>}
              </p>
            )}

            {/* Result cards */}
            {results.length > 0 && (
              <div className="space-y-3">
                {results.map((entry, i) => (
                  <Link
                    key={i}
                    to={entry.href}
                    className="group flex items-start gap-4 bg-card border border-border rounded-xl p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-display text-base text-foreground group-hover:text-primary transition-colors">
                          {highlight(entry.title, query)}
                        </h3>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${CATEGORY_COLORS[entry.category] ?? "bg-muted text-muted-foreground"}`}>
                          {entry.category}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {highlight(entry.description, query)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1.5">
                        {entry.page} page
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                  </Link>
                ))}
              </div>
            )}

            {/* Empty state */}
            {query && results.length === 0 && (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-muted flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-2">Nothing found</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Try a different keyword — subjects, team names, events, or page names work well.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Mathematics", "Admissions", "Contact", "Gallery", "Career Day", "Hours"].map((s) => (
                    <button
                      key={s}
                      onClick={() => { setInput(s); setSearchParams({ q: s }); }}
                      className="px-3 py-1.5 rounded-full bg-muted text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Idle state */}
            {!query && (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-muted flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-2">What are you looking for?</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Search across all pages — subjects, team, admissions, events, contact info, and more.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Mathematics", "Admissions", "Contact", "Gallery", "Career Day", "Hours", "Nkosinathi", "Sports Day"].map((s) => (
                    <button
                      key={s}
                      onClick={() => { setInput(s); setSearchParams({ q: s }); }}
                      className="px-3 py-1.5 rounded-full bg-muted text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
