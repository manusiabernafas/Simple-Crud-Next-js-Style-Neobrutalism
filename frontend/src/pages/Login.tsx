import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await login(formData.email, formData.password);
      toast.success('Login successful!');
      navigate('/');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FEF9EF] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl border-3 border-black shadow-[7px_7px_0px_#000] p-8">
          <div className="text-center mb-8">
            <span className="inline-block bg-[#FFE600] border-2 border-black px-4 py-1 font-black text-xl tracking-tight shadow-[2px_2px_0px_#000] -rotate-1 mb-3">
              NOVATHREADS
            </span>
            <h2 className="text-3xl font-black text-black uppercase">Welcome Back</h2>
            <p className="font-bold text-gray-700 mt-1">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-black uppercase text-black mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="text-black" size={18} />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-2.5 bg-[#FEF9EF] border-2 border-black rounded-xl text-black font-semibold placeholder-gray-500 focus:outline-none focus:shadow-[3px_3px_0px_#000] transition-all"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-black uppercase text-black mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="text-black" size={18} />
                </div>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-2.5 bg-[#FEF9EF] border-2 border-black rounded-xl text-black font-semibold placeholder-gray-500 focus:outline-none focus:shadow-[3px_3px_0px_#000] transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#FFE600] text-black font-black uppercase tracking-wider py-3.5 rounded-xl border-3 border-black shadow-[4px_4px_0px_#000] hover:bg-[#FFDE59] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <span>{isSubmitting ? 'Signing In...' : 'Sign In'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="font-bold text-gray-700">
              Don't have an account?{' '}
              <Link to="/register" className="text-black underline font-black hover:text-[#FF8A00]">
                Sign up here
              </Link>
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-[#38D9A9] border-2 border-black rounded-xl shadow-[3px_3px_0px_#000]">
            <p className="text-xs font-black uppercase text-black mb-1">⚡ Demo Admin Account:</p>
            <p className="text-xs font-bold text-black">
              Email: <span className="bg-white px-1 border border-black rounded">admin@novathreads.com</span>
            </p>
            <p className="text-xs font-bold text-black mt-1">
              Pass: <span className="bg-white px-1 border border-black rounded">Admin@123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
