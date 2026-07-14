import { Link, useNavigate } from "react-router-dom";
import { Moon, Sun, Mic, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-40 backdrop-blur bg-ink/70 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg">
          <span className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
            <Mic size={16} className="text-accent" />
          </span>
          Interview<span className="text-accent">Coach</span>
        </Link>

        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-white/5 transition-colors" aria-label="Toggle dark mode">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <>
              <Link to="/dashboard" className="hidden sm:block text-sm text-slate-300 hover:text-white transition-colors">Dashboard</Link>
              <Link to="/profile" className="w-9 h-9 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-semibold">
                {user.avatarInitials || "U"}
              </Link>
              <button
                onClick={() => { logout(); navigate("/"); }}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors text-slate-300"
                aria-label="Log out"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-slate-300 hover:text-white transition-colors px-3 py-2">Log in</Link>
              <Link to="/signup" className="btn-primary text-sm">Get started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
