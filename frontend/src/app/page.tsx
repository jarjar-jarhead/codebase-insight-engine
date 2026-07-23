'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Search, Terminal, Cpu, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function Home() {
  const [repoOwner, setRepoOwner] = useState('');
  const [repoName, setRepoName] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoOwner || !repoName) return;

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      // Points to the public forwarded port or local FastAPI instance
      const response = await fetch(
        `https://sturdy-orbit-wrr7454xr94w2v96-8000.app.github.dev/analyze?repo_owner=${repoOwner}&repo_name=${repoName}`,
        { method: 'POST' }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to analyze repository');
      }

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <Cpu className="w-8 h-8 text-indigo-400" />
            <h1 className="text-3xl font-bold tracking-tight text-white">Codebase Insight Engine</h1>
          </div>
          <p className="text-slate-400 mt-2">
            Extract high-level architecture diagrams and tech stack breakdowns directly from GitHub repositories using Gemini AI.
          </p>
        </header>

        {/* Input Form */}
        <form onSubmit={handleAnalyze} className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2 font-medium">
                GitHub Repository Owner
              </label>
              <input
                type="text"
                placeholder="e.g., fastapi"
                value={repoOwner}
                onChange={(e) => setRepoOwner(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2 font-medium">
                Repository Name
              </label>
              <input
                type="text"
                placeholder="e.g., fastapi"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Scanning Repository & Analyzing with Gemini...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Analyze Codebase
              </>
            )}
          </button>
        </form>

        {/* Error Display */}
        {error && (
          <div className="bg-red-950/50 border border-red-800 rounded-xl p-4 text-red-300 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-red-400" />
            <div>
              <h3 className="font-semibold">Analysis Failed</h3>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Analysis Output Container */}
        {analysis && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold border-b border-slate-800 pb-3">
              <CheckCircle2 className="w-5 h-5" />
              <h2>Architecture Insight Report</h2>
            </div>
            <div className="prose prose-invert prose-slate max-w-none text-slate-300 text-sm leading-relaxed">
              <ReactMarkdown>{analysis}</ReactMarkdown>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}