import { useEffect, useState } from "react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const levels = ["Fresher", "Junior", "Mid", "Senior"];

const Profile = () => {
  const { setUser } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", targetRole: "", experienceLevel: "Fresher" });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/auth/profile").then(({ data }) => {
      setForm({
        name: data.name,
        email: data.email,
        targetRole: data.targetRole || "",
        experienceLevel: data.experienceLevel || "Fresher",
      });
      setLoading(false);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const { data } = await api.put("/auth/profile", {
      name: form.name,
      targetRole: form.targetRole,
      experienceLevel: form.experienceLevel,
    });
    setUser((prev) => ({ ...prev, name: data.name, avatarInitials: data.avatarInitials }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading) return <div className="max-w-xl mx-auto px-6 py-24 text-center text-slate-400">Loading profile...</div>;

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-semibold mb-8">Your profile</h1>

      <form onSubmit={handleSave} className="card p-8 flex flex-col gap-4">
        <div>
          <label className="text-sm text-slate-300 mb-1 block">Full name</label>
          <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="text-sm text-slate-300 mb-1 block">Email</label>
          <input className="input-field opacity-60" value={form.email} disabled />
        </div>
        <div>
          <label className="text-sm text-slate-300 mb-1 block">Target role</label>
          <input className="input-field" value={form.targetRole} onChange={(e) => setForm({ ...form, targetRole: e.target.value })} placeholder="e.g. Backend Developer" />
        </div>
        <div>
          <label className="text-sm text-slate-300 mb-1 block">Experience level</label>
          <select className="input-field" value={form.experienceLevel} onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}>
            {levels.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <button type="submit" className="btn-primary mt-2">Save changes</button>
        {saved && <p className="text-accent2 text-sm text-center">Profile updated</p>}
      </form>
    </div>
  );
};

export default Profile;
