import React, { useState } from "react";
import { GoogleLogin } from '@react-oauth/google'
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from '../../services/api.js'



const AuthPage = () => {

  const INPUT_CLASS = `
  w-full bg-transparent
  border border-border-light rounded-xl
  px-4 py-2.5 text-text-dark text-sm
  placeholder:text-text-label
  outline-none transition-colors duration-200
  focus:border-primary
`;

  const AuthLink = ({ onClick, children }) => (
    <span
      onClick={onClick}
      className="text-text-dark font-semibold cursor-pointer hover:text-text-muted transition-colors duration-200 ml-1"
    >
      {children}
    </span>
  );


  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // login | signup
  const [message, setMessage] = useState("");

  // LOGIN INPUTS
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });


  // SIGNUP INPUTS
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (mode === "login") {
      setLoginData({ ...loginData, [name]: value })
      // console.log(loginData, 'login data');
    }

    setSignupData({ ...signupData, [name]: value })
    // console.log(signupData, 'signup data');
  }


  // =============== Both Auth HANDLER ==================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // signup calling
    if (mode === "signup") {
      try {
        const response = await api.post('api/auth/signup', signupData);
        if (response.data.success === true) {
          navigate('/')
          setMessage(response.data.msg)
        }
        console.log(response.data);
        setMessage(response.data.msg);
      }
      catch (error) {
        console.log(error.message);
        setMessage(response.data.msg)
      }
    }

    else {
      // login calling...
      try {
        const res = await api.post('api/auth/login', loginData);
        // console.log(res);
        if (res.status === 200) {
          navigate('/')
          setMessage(res.data.msg)
        }
      }

      catch (error) {
        console.log(error.message);
        setMessage('something went wrong')
      }
    }
  };


  const handleGoogleAuth = async (response) => {
    const googleToken = response.credential;

    // uses your existing mode state — no extra prop needed
    const endpoint = mode === 'login'
      ? '/api/auth/google/login'
      : '/api/auth/google/signup';

    try {
      const res = await api.post(endpoint, { googleToken });
      setMessage(res.data.msg);
      navigate('/');

    } catch (error) {
      const data = error.response?.data;

      // backend sends action:'signup' or action:'login' to guide the user
      if (data?.action === 'signup') {
        setMessage(data.msg);          // "No account found, please signup"
        setMode('signup');             // flip the card to signup form
        return;
      }
      if (data?.action === 'login') {
        setMessage(data.msg);          // "Already registered, please login"
        setMode('login');              // flip the card to login form
        return;
      }

      setMessage(data?.msg || 'Google authentication failed.');
    }
  };

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-sm">

        {/* ── Brand header — above the card ── */}
        {/* <div className="flex flex-col items-center gap-1 mb-6">
          
          <div className="
          w-10 h-10 rounded-xl
          bg-primary
          flex items-center justify-center
          mb-1
        ">
            <span className="text-text-primary font-bold text-base tracking-tight">SSIB</span>
          </div>
          <p className="text-text-dark font-bold text-lg tracking-tight">Admin panel</p>
          <p className="text-text-label text-xs">Restricted access — authorized personnel only</p>
        </div> */}


        {/* ── Auth card ── */}
        <div className="
        bg-secondary border border-border-light
        rounded-2xl shadow-sm
        px-6 py-6
      ">

          {/* Card heading */}
          <h1 className="text-text-dark font-bold text-lg tracking-tight text-center mb-0.5">
            {mode === "login" ? "Sign in to your account" : "Create admin account"}
          </h1>
          <p className="text-text-label text-xs text-center mb-5">
            {mode === "login"
              ? "Enter your credentials to access the dashboard."
              : "Fill in your details to register as admin."}
          </p>

          {/* Form */}
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">

              {/* ── LOGIN ── */}
              {mode === "login" && (
                <>
                  <div className="flex flex-col gap-1">
                    <label className="text-text-label text-[11px] font-medium uppercase tracking-wider">
                      Admin Email
                    </label>
                    <input
                      type="email"
                      placeholder="admin@kenzo.com"
                      name="email"
                      onChange={handleChange}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <label className="text-text-label text-[11px] font-medium uppercase tracking-wider">
                        Password
                      </label>
                      {/* <span
                        onClick={() => { setMessage(""); navigate('/forgot-password'); }}
                        className="text-text-label text-[11px] cursor-pointer hover:text-text-dark transition-colors"
                      >
                        Forgot password?
                      </span> */}
                    </div>
                    <input
                      type="password"
                      placeholder="••••••••"
                      name="password"
                      onChange={handleChange}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="h-px bg-border-light my-0.5" />

                  <button
                    type="submit"
                    className="
                    w-full bg-primary text-text-primary
                    font-semibold text-sm
                    py-2.5 rounded-full
                    transition-all duration-300
                    hover:bg-accent-dark cursor-pointer
                  "
                  >
                    Sign In to Dashboard
                  </button>

                  <p className="text-text-label text-xs text-center">
                    Need an admin account?
                    <AuthLink onClick={() => { setMessage(""); setMode("signup"); }}>
                      Request Access
                    </AuthLink>
                  </p>
                </>
              )}

              {/* ── SIGNUP ── */}
              {mode === "signup" && (
                <>
                  <div className="flex flex-col gap-1">
                    <label className="text-text-label text-[11px] font-medium uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ahmad Khan"
                      name="fullName"
                      onChange={handleChange}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-text-label text-[11px] font-medium uppercase tracking-wider">
                      Admin Email
                    </label>
                    <input
                      type="email"
                      placeholder="admin@ssib.com"
                      name="email"
                      onChange={handleChange}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-text-label text-[11px] font-medium uppercase tracking-wider">
                      Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      name="password"
                      onChange={handleChange}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="h-px bg-border-light my-0.5" />

                  <button
                    type="submit"
                    className="
                    w-full bg-primary text-text-primary
                    font-semibold text-sm
                    py-2.5 rounded-full
                    transition-all duration-300
                    hover:bg-accent-dark cursor-pointer
                  "
                  >
                    Create Admin Account
                  </button>

                  <p className="text-text-label text-xs text-center">
                    Already registered?
                    <AuthLink onClick={() => { setMessage(""); setMode("login"); }}>
                      Sign In
                    </AuthLink>
                  </p>
                </>
              )}

            </form>

            {/* Google login */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="mt-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex-1 h-px bg-border-light" />
                <span className="text-text-label text-[10px] uppercase tracking-widest">or</span>
                <div className="flex-1 h-px bg-border-light" />
              </div>

              <GoogleLogin
                onSuccess={handleGoogleAuth}
                onError={() => console.log('login failed')}
              />
            </motion.div>

          </motion.div>
        </div>

        {/* ── Footer note ── */}
        <p className="text-text-label text-[11px] text-center mt-4">
          Protected by SSIB Security · Admin use only
        </p>

      </div>

      {/* Message popup */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="
          fixed bottom-6 left-1/2 -translate-x-1/2 z-50
          bg-primary border border-border-dark
          text-text-primary text-sm font-medium
          px-6 py-2.5 rounded-full shadow-xl
          whitespace-nowrap
        "
        >
          {message}
        </motion.div>
      )}

    </div>
  );


};

export default AuthPage;
