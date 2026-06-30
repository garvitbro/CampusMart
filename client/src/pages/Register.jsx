import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    batch_year: '',
    branch: '',
    hostel: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await register(form);
      success('Account created successfully!');
      navigate('/');
    } catch (err) {
      error(err.response?.data?.error || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-2xl w-full bg-white p-8 sm:p-10 rounded-3xl shadow-card animate-scale-in">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
          <p className="mt-2 text-sm text-gray-600">Join your campus marketplace</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm input-ring"
                placeholder="John Doe"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">College Email *</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm input-ring"
                placeholder="you@iiitd.ac.in"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
              <input
                type="password"
                name="password"
                required
                minLength="6"
                value={form.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm input-ring"
                placeholder="Min. 6 characters"
              />
            </div>

            {/* Batch Year */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Batch Year *</label>
              <select
                name="batch_year"
                required
                value={form.batch_year}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm input-ring bg-white"
              >
                <option value="">Select Year</option>
                {[...Array(6)].map((_, i) => {
                  const year = new Date().getFullYear() + i - 4; // Previous 4 to next 1
                  return <option key={year} value={year}>{year}</option>;
                })}
              </select>
            </div>

            {/* Branch */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Branch *</label>
              <input
                type="text"
                name="branch"
                required
                value={form.branch}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm input-ring"
                placeholder="e.g. Computer Science"
              />
            </div>

            {/* Hostel */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hostel (Optional)</label>
              <input
                type="text"
                name="hostel"
                value={form.hostel}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm input-ring"
                placeholder="e.g. Block A"
              />
            </div>

            {/* Phone */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (Optional)</label>
              <input
                type="tel"
                name="phone"
                pattern="[0-9]{10}"
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm input-ring"
                placeholder="10-digit number"
              />
              <p className="text-xs text-gray-500 mt-1">
                Only shared with buyers who express interest in your items.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`
              w-full py-3.5 rounded-xl text-sm font-semibold transition-all mt-4
              ${isSubmitting 
                ? 'bg-primary-400 text-white cursor-not-allowed' 
                : 'bg-primary-900 text-white hover:bg-primary-800 shadow-md hover:shadow-lg active:scale-[0.98]'
              }
            `}
          >
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-800 transition-colors">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
