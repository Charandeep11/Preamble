/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './store';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { LeaderProfile } from './pages/LeaderProfile';
import { Login } from './pages/Login';
import { Posts } from './pages/Posts';
import { News } from './pages/News';
import { Profile } from './pages/Profile';
import { LeaderPosts } from './pages/LeaderPosts';
import { useEffect } from 'react';

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    document.body.classList.remove('theme-gold', 'theme-blue', 'theme-green', 'theme-red');
    
    if (path.startsWith('/posts')) {
      document.body.classList.add('theme-blue');
    } else if (path.startsWith('/news')) {
      document.body.classList.add('theme-green');
    } else if (path.startsWith('/leader-posts')) {
      document.body.classList.add('theme-red');
    } else {
      document.body.classList.add('theme-gold');
    }
  }, [location.pathname]);

  return <>{children}</>;
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ThemeWrapper>
          <div className="min-h-screen font-sans text-zinc-100 selection:bg-white/20 selection:text-white transition-colors duration-500" style={{ backgroundColor: 'var(--bg-color)' }}>
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/posts" element={<Posts />} />
                <Route path="/news" element={<News />} />
                <Route path="/leader-posts" element={<LeaderPosts />} />
                <Route path="/login" element={<Login />} />
                <Route path="/leader/:id" element={<LeaderProfile />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </main>
          </div>
        </ThemeWrapper>
      </Router>
    </AppProvider>
  );
}



