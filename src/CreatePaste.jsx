import { useState } from "react";

export default function CreatePaste() {
  const [content, setContent] = useState("");
  const [link, setLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function submit() {
    if (!content.trim()) {
      setError("Paste content cannot be empty");
      return;
    }

    setError("");
    setLoading(true);
    setCopied(false);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/pastes`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setLink(data.url);
      setContent("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function copyLink() {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-3xl font-bold text-slate-800">
            Pastebin <span className="text-indigo-600">Lite</span>
          </h1>
          <p className="text-sm text-slate-500">
            Share text instantly. No sign-up.
          </p>
        </div>

        {/* Editor */}
        <div className="relative">
          <textarea
            className="w-full h-[420px] resize-none rounded-xl border border-slate-300 bg-slate-50
                       p-4 font-mono text-sm leading-relaxed
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            placeholder="Paste your text here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <span className="absolute bottom-3 right-4 text-xs text-slate-400">
            {content.length} characters
          </span>
        </div>

        {/* Primary action */}
        <div className="flex justify-center">
          <button
            onClick={submit}
            disabled={loading}
            className="px-10 py-3 bg-indigo-600 hover:bg-indigo-700
                       text-white rounded-xl font-semibold shadow-md
                       transition active:scale-[0.98] disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Paste"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 text-center font-medium">{error}</p>
        )}

        {/* Result */}
        {link && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 space-y-3 text-center">
            <p className="text-slate-700 font-medium">Your paste is ready</p>

            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="block text-indigo-700 break-all font-semibold hover:underline"
            >
              {link}
            </a>

            <button
              onClick={copyLink}
              className="px-4 py-2 rounded-lg border border-indigo-300
                         hover:bg-indigo-100 transition font-medium"
            >
              {copied ? "Copied ✓" : "Copy Link"}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
