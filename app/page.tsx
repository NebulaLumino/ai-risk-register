'use client';
import { useState } from 'react';

const CATEGORIES = ['Strategic', 'Operational', 'Financial', 'Compliance/Legal', 'Technology/Cybersecurity', 'Reputational', 'Market', 'HR/People'];
const LIKELIHOODS = ['Rare', 'Unlikely', 'Possible', 'Likely', 'Almost Certain'];
const IMPACTS = ['Negligible', 'Minor', 'Moderate', 'Major', 'Catastrophic'];
const STATUSES = ['Identified', 'Active', 'Mitigating', 'Resolved', 'Escalated'];

export default function RiskRegisterPage() {
  const [orgName, setOrgName] = useState('');
  const [riskTitle, setRiskTitle] = useState('');
  const [category, setCategory] = useState('Strategic');
  const [description, setDescription] = useState('');
  const [likelihood, setLikelihood] = useState('Possible');
  const [impact, setImpact] = useState('Moderate');
  const [existingControls, setExistingControls] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const riskScore = (l: string, i: string) => {
    const lMap: Record<string, number> = { 'Rare': 1, 'Unlikely': 2, 'Possible': 3, 'Likely': 4, 'Almost Certain': 5 };
    const iMap: Record<string, number> = { 'Negligible': 1, 'Minor': 2, 'Moderate': 3, 'Major': 4, 'Catastrophic': 5 };
    return (lMap[l] || 3) * (iMap[i] || 3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName || !riskTitle) { setError('Organization name and risk title are required.'); return; }
    setError('');
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orgName, riskTitle, category, description, likelihood, impact, existingControls }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No output.');
    } catch { setError('Request failed.'); }
    finally { setLoading(false); }
  };

  const score = riskScore(likelihood, impact);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-indigo-400 text-sm font-medium">Enterprise Risk</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Risk Register & Mitigation Strategy</h1>
          <p className="text-gray-400 text-sm">Generate detailed risk register entries and mitigation plans</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <form onSubmit={handleSubmit} className="space-y-5 bg-white/5 border border-white/10 rounded-2xl p-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Organization Name *</label>
              <input value={orgName} onChange={e => setOrgName(e.target.value)} placeholder="Acme Corp" required
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Risk Title *</label>
              <input value={riskTitle} onChange={e => setRiskTitle(e.target.value)} placeholder="Key person dependency in engineering leadership" required
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Risk Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500/50">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Risk Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3}
                placeholder="Describe the risk scenario — what could happen, how, and why it matters..."
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Likelihood</label>
                <select value={likelihood} onChange={e => setLikelihood(e.target.value)}
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500/50">
                  {LIKELIHOODS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Impact</label>
                <select value={impact} onChange={e => setImpact(e.target.value)}
                  className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500/50">
                  {IMPACTS.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
            </div>
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Inherent Risk Score</span>
                <span className={`text-2xl font-bold ${score >= 20 ? 'text-red-400' : score >= 12 ? 'text-orange-400' : 'text-yellow-400'}`}>{score}</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2 mt-2">
                <div className={`h-2 rounded-full ${score >= 20 ? 'bg-red-500' : score >= 12 ? 'bg-orange-500' : 'bg-yellow-500'}`} style={{ width: `${(score / 25) * 100}%` }} />
              </div>
              <p className="text-xs text-gray-500 mt-1">Score = Likelihood × Impact (1-25 scale)</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Existing Controls / Mitigations</label>
              <textarea value={existingControls} onChange={e => setExistingControls(e.target.value)} rows={2}
                placeholder="Current risk treatments already in place..."
                className="w-full bg-gray-800/60 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 resize-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/40 text-white font-semibold py-3 rounded-xl text-sm transition-colors">
              {loading ? 'Generating...' : 'Generate Risk Register Entry'}
            </button>
          </form>

          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-sm font-medium text-gray-300 mb-3">Risk Register Entry</h3>
              {loading ? (
                <div className="flex flex-col items-center justify-center h-48 gap-3">
                  <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                  <p className="text-gray-500 text-sm">Generating risk assessment...</p>
                </div>
              ) : output ? (
                <pre className="text-xs text-gray-300 whitespace-pre-wrap font-mono bg-gray-900/60 rounded-lg p-4 max-h-96 overflow-y-auto">{output}</pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <div className="text-3xl mb-3">📊</div>
                  <p className="text-gray-500 text-sm">Your risk register entry will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
