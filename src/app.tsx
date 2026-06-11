import { useState } from 'preact/hooks';
import { Search, Star, GitFork, AlertCircle, Eye, Activity, GitBranch, Loader2, BookOpen } from 'lucide-preact';

interface RepoData {
  name: string;
  full_name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  subscribers_count: number;
  language: string;
  html_url: string;
  owner: {
    avatar_url: string;
    login: string;
  };
}

export function App() {
  const [query, setQuery] = useState('preactjs/preact');
  const [data, setData] = useState<RepoData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRepo = async (e?: Event) => {
    if (e) e.preventDefault();
    if (!query) return;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      // Basic validation for "owner/repo" format
      if (!query.includes('/')) {
        throw new Error('Please enter repository in "owner/repo" format');
      }

      const response = await fetch(`https://api.github.com/repos/${query}`);
      if (!response.ok) {
        if (response.status === 404) throw new Error('Repository not found');
        if (response.status === 403) throw new Error('API rate limit exceeded. Please try again later.');
        throw new Error('Failed to fetch repository data');
      }

      const result = await response.json();
      setData(result);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-slate-700" />
            <h1 className="font-bold text-lg hidden sm:block">Preact Repo Analyzer</h1>
          </div>
          <form onSubmit={fetchRepo} className="flex-1 max-w-md ml-4 sm:ml-8 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onInput={(e) => setQuery(e.currentTarget.value)}
              placeholder="e.g., preactjs/preact"
              className="w-full pl-10 pr-24 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg transition-all outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50"
            >
              Analyze
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin mb-4" />
            <p>Analyzing repository...</p>
          </div>
        )}

        {data && !loading && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 sm:p-8 border-b border-slate-100">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4">
                    <img 
                      src={data.owner.avatar_url} 
                      alt={data.owner.login} 
                      className="w-16 h-16 rounded-xl border border-slate-200 shadow-sm"
                    />
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 break-all">
                        <a href={data.html_url} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">
                          {data.full_name}
                        </a>
                      </h2>
                      <p className="text-slate-500 mt-1 max-w-2xl">{data.description || 'No description provided.'}</p>
                    </div>
                  </div>
                  {data.language && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium border border-blue-100">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      {data.language}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-100 bg-slate-50/50">
                <StatCard icon={<Star className="w-5 h-5 text-amber-500" />} label="Stars" value={data.stargazers_count.toLocaleString()} />
                <StatCard icon={<GitFork className="w-5 h-5 text-blue-500" />} label="Forks" value={data.forks_count.toLocaleString()} />
                <StatCard icon={<AlertCircle className="w-5 h-5 text-red-500" />} label="Open Issues" value={data.open_issues_count.toLocaleString()} />
                <StatCard icon={<Eye className="w-5 h-5 text-emerald-500" />} label="Watchers" value={data.subscribers_count.toLocaleString()} />
              </div>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-6">
               <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                 <div className="flex items-center gap-2 mb-4 text-slate-700 font-semibold">
                   <Activity className="w-5 h-5" />
                   <h3>Quick Actions</h3>
                 </div>
                 <div className="space-y-3">
                    <a href={`${data.html_url}/issues`} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                      <span className="text-slate-700 group-hover:text-blue-700">View Issues</span>
                      <AlertCircle className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                    </a>
                    <a href={`${data.html_url}/pulls`} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                      <span className="text-slate-700 group-hover:text-blue-700">View Pull Requests</span>
                      <GitFork className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                    </a>
                 </div>
               </div>

               <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700 shadow-sm p-6 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10">
                   <GitBranch className="w-32 h-32" />
                 </div>
                 <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4 font-semibold text-slate-200">
                      <BookOpen className="w-5 h-5" />
                      <h3>Clone Repository</h3>
                    </div>
                    <div className="bg-slate-950/50 p-3 rounded-lg font-mono text-sm border border-slate-700/50 text-slate-300 break-all select-all">
                      git clone https://github.com/{data.full_name}.git
                    </div>
                    <p className="mt-4 text-sm text-slate-400">
                      Use the command above to clone this repository locally to your machine.
                    </p>
                 </div>
               </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: any, label: string, value: string | number }) {
  return (
    <div className="p-6 flex flex-col items-center justify-center text-center">
      <div className="bg-white p-3 rounded-full shadow-sm mb-3 border border-slate-100">
        {icon}
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-sm font-medium text-slate-500">{label}</p>
    </div>
  );
}
