import React, { useState } from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { UserIcon } from './icons/UserIcon';
import { EmailIcon } from './icons/EmailIcon';
import { LockIcon } from './icons/LockIcon';


interface AuthPageProps {
  onLogin: (username: string, password_raw: string) => Promise<void>;
  onRegister: (username: string, email: string, password_raw: string) => Promise<void>;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onRegister }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      if (isLogin) {
        await onLogin(username, password);
      } else {
        await onRegister(username, email, password);
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const FormHeader = () => (
    <div className="text-center mb-8">
      <SparklesIcon className="w-16 h-16 text-indigo-500 mx-auto" />
      <h1 className="mt-4 text-5xl font-bold tracking-tighter text-slate-800 dark:text-slate-200">
        InnerEcho
      </h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        Your personal space for reflection and discovery.
      </p>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-100 dark:from-slate-900 dark:to-indigo-900 p-4">
      <div className="w-full max-w-md mx-auto">
        <FormHeader />

        <div className="bg-white dark:bg-slate-800/50 rounded-xl shadow-2xl p-8 backdrop-blur-lg">
          <div className="mb-6 border-b border-slate-300 dark:border-slate-700">
              <nav className="-mb-px flex space-x-6">
                <button onClick={() => { setIsLogin(true); setError(null); }} className={`${isLogin ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}>
                  Sign In
                </button>
                <button onClick={() => { setIsLogin(false); setError(null); }} className={`${!isLogin ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}>
                  Sign Up
                </button>
              </nav>
          </div>
        
          <h2 className="text-2xl font-bold mb-6 text-center text-slate-700 dark:text-slate-300">
            {isLogin ? 'Welcome Back' : 'Create an Account'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="username" className="sr-only">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                </div>
                <input
                  id="username" name="username" type="text" autoComplete="username" required
                  value={username} onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-indigo-500 focus:ring-indigo-500 rounded-lg transition-colors duration-300"
                  placeholder="Username"
                />
              </div>
            </div>

            {isLogin && (
                <div>
                    <label htmlFor="password-login" className="sr-only">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <LockIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                        </div>
                        <input
                        id="password-login" name="password" type="password" required
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-indigo-500 focus:ring-indigo-500 rounded-lg transition-colors duration-300"
                        placeholder="Password"
                        />
                    </div>
                </div>
            )}

            {!isLogin && (
              <>
                 <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <EmailIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                        </div>
                        <input
                        id="email" name="email" type="email" autoComplete="email" required
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-indigo-500 focus:ring-indigo-500 rounded-lg transition-colors duration-300"
                        placeholder="Email Address"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="password-signup" className="sr-only">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <LockIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                        </div>
                        <input
                        id="password-signup" name="password" type="password" required
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-indigo-500 focus:ring-indigo-500 rounded-lg transition-colors duration-300"
                        placeholder="Create a password"
                        />
                    </div>
                </div>
              </>
            )}

            {error && <p className="text-sm text-red-500 text-center">{error}</p>}

            <div className="pt-2">
                <button
                type="submit"
                disabled={isLoading || !username.trim() || !password.trim()}
                className="w-full flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 dark:disabled:bg-indigo-800 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                    </>
                ) : (isLogin ? 'Sign In' : 'Create Account')}
                </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;