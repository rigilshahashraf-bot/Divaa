import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, LogIn, Key, Mail, ShieldAlert } from "lucide-react";

function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registerAsAdmin, setRegisterAsAdmin] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
    const payload = isLogin
      ? { email, password }
      : { name, email, password, role: registerAsAdmin ? "admin" : "user" };

    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Authentication protocol failed.");
      }

      localStorage.setItem("divaa_token", data.token);
      localStorage.setItem("divaa_user", JSON.stringify(data.user));

      onLoginSuccess(data.user);
      
      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full pt-32 px-6 pb-24 max-w-md mx-auto relative flex flex-col justify-center min-h-[90vh] bg-brand-bg rounded-none text-left">
      <div className="border border-brand-burgundy/10 p-8 bg-brand-bg rounded-none shadow-sm relative z-10 text-left">
        <div className="text-center mb-8 rounded-none">
          <span className="text-[10px] font-sans text-brand-burgundy tracking-widest bg-brand-beige px-3 py-1.5 uppercase font-bold border border-brand-burgundy/10 rounded-none shadow-sm">
            // AUTHORIZATION TERMINAL
          </span>
          <h2 className="text-3xl font-serif text-brand-burgundy mt-6 tracking-wide rounded-none">
            {isLogin ? "INITIALIZE ACCESS" : "CREATE NEW PROFILE"}
          </h2>
          <p className="text-brand-charcoal/60 text-xs uppercase tracking-wider font-light mt-1.5 rounded-none">
            {isLogin ? "Decrypt user profile authorization" : "Establish unique security parameters"}
          </p>
        </div>

        {errorMsg && (
          <div className="border border-red-500/50 bg-red-500/10 text-red-600 p-3.5 text-[10px] font-mono rounded-none mb-5 text-left">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left rounded-none">
          {/* Name - only for signup */}
          {!isLogin && (
            <div className="flex flex-col gap-1.5 rounded-none">
              <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// USER_NAME</label>
              <input
                type="text"
                placeholder="EX: COUTURE_PILGRIM"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                required
              />
            </div>
          )}

          {/* Email */}
          <div className="flex flex-col gap-1.5 rounded-none">
            <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// EMAIL ADDRESS</label>
            <div className="relative rounded-none">
              <input
                type="email"
                placeholder="EX: CLIENT@DIVAA.COM"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 pr-10 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                required
              />
              <Mail className="absolute right-3.5 top-3.5 w-4 h-4 text-brand-burgundy/40" />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5 rounded-none">
            <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// PASSWORD SECURITY</label>
            <div className="relative rounded-none">
              <input
                type="password"
                placeholder="••••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 pr-10 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                required
              />
              <Key className="absolute right-3.5 top-3.5 w-4 h-4 text-brand-burgundy/40" />
            </div>
          </div>

          {/* Toggle for Admin (Signup only) */}
          {!isLogin && (
            <div className="flex items-center gap-2 mt-1 border border-brand-burgundy/10 bg-brand-beige p-3 rounded-none">
              <input
                type="checkbox"
                id="admin-check"
                checked={registerAsAdmin}
                onChange={(e) => setRegisterAsAdmin(e.target.checked)}
                className="w-4 h-4 text-brand-burgundy bg-brand-bg border-brand-burgundy/20 focus:ring-brand-burgundy cursor-pointer rounded-none"
              />
              <label htmlFor="admin-check" className="font-sans text-[9px] text-brand-burgundy font-bold tracking-wider cursor-pointer uppercase flex items-center gap-1.5 select-none rounded-none">
                <ShieldAlert className="w-3.5 h-3.5" />
                Register as Admin (For Dashboard Testing)
              </label>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-widest bg-brand-burgundy text-brand-bg hover:opacity-90 py-3.5 px-6 rounded-none disabled:opacity-50 mt-4 transition-all duration-300 font-semibold"
          >
            {loading ? (
              "PROCESSING AUTH..."
            ) : isLogin ? (
              <>
                <LogIn className="w-4 h-4" />
                Authenticate Profile
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                Deploy Profile Spec
              </>
            )}
          </button>
        </form>

        {/* Toggle */}
        <div className="mt-6 pt-4 border-t border-brand-burgundy/10 text-center rounded-none">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setErrorMsg("");
            }}
            className="font-sans text-[10px] text-brand-burgundy hover:opacity-75 tracking-widest uppercase transition-all font-semibold rounded-none"
          >
            {isLogin ? "// SIGNUP PROTOCOL? DEPLOY HERE" : "// EXISTING PROTOCOL? RUN LOGS"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth;
