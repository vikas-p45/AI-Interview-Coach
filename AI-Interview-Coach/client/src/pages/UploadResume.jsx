import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, FileText, CheckCircle2 } from "lucide-react";
import api from "../services/api.js";

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setError("Please choose a PDF resume first.");
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("resume", file);
      const { data } = await api.post("/resume/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-semibold mb-2">Upload your resume</h1>
      <p className="text-slate-400 mb-8">We'll extract your skills so questions are tailored to your background.</p>

      {!result ? (
        <form onSubmit={handleUpload} className="card p-8">
          <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-white/10 rounded-2xl py-14 cursor-pointer hover:border-accent/50 transition-colors">
            <UploadCloud size={32} className="text-accent" />
            <span className="text-slate-300 text-sm">{file ? file.name : "Click to choose a PDF file"}</span>
            <input type="file" accept="application/pdf" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
          </label>

          {error && <p className="text-rose-400 text-sm mt-4">{error}</p>}

          <button type="submit" disabled={uploading} className="btn-primary w-full mt-6">
            {uploading ? "Parsing resume with AI..." : "Upload & parse resume"}
          </button>
          <button type="button" onClick={() => navigate("/start-interview")} className="btn-secondary w-full mt-3">
            Skip for now
          </button>
        </form>
      ) : (
        <div className="card p-8">
          <div className="flex items-center gap-3 mb-4 text-accent2">
            <CheckCircle2 size={22} />
            <span className="font-medium">Resume parsed successfully</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300 mb-4">
            <FileText size={16} />
            <span className="text-sm">{result.fileName}</span>
          </div>
          {result.summary && <p className="text-slate-400 text-sm mb-4">{result.summary}</p>}
          <div className="flex flex-wrap gap-2 mb-6">
            {result.skills.map((s) => (
              <span key={s} className="text-xs bg-accent/15 text-accent px-3 py-1 rounded-full">{s}</span>
            ))}
          </div>
          <button onClick={() => navigate("/start-interview")} className="btn-primary w-full">
            Continue to interview setup
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadResume;
