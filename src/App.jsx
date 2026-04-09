import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SectionHeader from './components/SectionHeader';
import PostGrid from './components/PostGrid';
import DatingSection from './components/DatingSection';
import Footer from './components/Footer';
import LoginModal from './components/modals/LoginModal';
import MessagesModal from './components/modals/MessagesModal';
import DatingProfileModal from './components/modals/DatingProfileModal';
import MatchModal from './components/modals/MatchModal';
import PremiumCheckoutModal from './components/modals/PremiumCheckoutModal';
import { navItems, posts, heroStats, conversations, datingProfiles } from './data/siteData';

const logo = 'DesiConnect.png';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('accommodation');
  const [showLogin, setShowLogin] = useState(false);
  const [isSignupMode, setIsSignupMode] = useState(true);
  const [showDatingProfile, setShowDatingProfile] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const [showPremiumCheckout, setShowPremiumCheckout] = useState(false);
  const [profileIndex, setProfileIndex] = useState(0);
  const [messageText, setMessageText] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [logoError, setLogoError] = useState(false);
  const [chatContext, setChatContext] = useState({ title: 'Ananya', type: 'Dating Match', user: 'Ananya' });
  const [authForm, setAuthForm] = useState({ name: '', emailOrPhone: '', password: '', confirmPassword: '' });
  const [quickPostForm, setQuickPostForm] = useState({ category: 'Accommodation', title: '', description: '', address: '', city: '', state: '', zipCode: '' });

  const totalUnread = conversations.reduce((sum, chat) => sum + chat.unread, 0);
  const activeConversation = useMemo(
    () => conversations.find((chat) => chat.name === chatContext.title) || conversations[0],
    [chatContext]
  );

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.title = 'DesiConnect USA';
    let favicon = document.querySelector("link[rel='icon']");
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.rel = 'icon';
      document.head.appendChild(favicon);
    }
    favicon.href = logo;
  }, []);

  const requireAuth = (callback, mode = 'login') => {
    if (currentUser) {
      callback();
      return;
    }
    setIsSignupMode(mode === 'signup');
    setShowLogin(true);
  };

  const handleAuthSubmit = () => {
    if (!authForm.emailOrPhone || !authForm.password) return;
    if (isSignupMode && authForm.password !== authForm.confirmPassword) return;
    setCurrentUser({
      name: authForm.name || 'Community Member',
      emailOrPhone: authForm.emailOrPhone,
    });
    setShowLogin(false);
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setMessageText('');
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-box">
          <div className="logo-card hero">
            {!logoError ? (
              <img src={logo} alt="DesiConnect Logo" className="logo-image logo-hero" onError={() => setLogoError(true)} />
            ) : (
              <div className="logo-fallback hero">D</div>
            )}
          </div>
          <h1 className="loading-title">DesiConnect</h1>
          <p className="loading-subtitle">USA</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar
        logo={logo}
        logoError={logoError}
        onLogoError={() => setLogoError(true)}
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalUnread={totalUnread}
        currentUser={currentUser}
        onInbox={() => requireAuth(() => setShowMessages(true), 'login')}
        onLogin={() => {
          setIsSignupMode(false);
          setShowLogin(true);
        }}
        onLogout={() => {
          setCurrentUser(null);
          setShowMessages(false);
          setShowDatingProfile(false);
          setShowMatch(false);
        }}
        onCreatePost={() => {
          setIsSignupMode(true);
          setShowLogin(true);
        }}
      />

      <HeroSection
        logo={logo}
        logoError={logoError}
        onLogoError={() => setLogoError(true)}
        heroStats={heroStats}
        quickPostForm={quickPostForm}
        setQuickPostForm={setQuickPostForm}
        currentUser={currentUser}
        onCreatePost={() => {
          setIsSignupMode(true);
          setShowLogin(true);
        }}
      />

      <section className="content-section">
        <SectionHeader
          title={navItems.find((item) => item.key === activeTab)?.label || activeTab}
          isJobs={activeTab === 'jobs'}
        />

        {activeTab !== 'dating' ? (
          <PostGrid posts={posts[activeTab]} onMessage={() => requireAuth(() => setShowMessages(true), 'signup')} />
        ) : (
          <DatingSection
            profile={datingProfiles[profileIndex]}
            currentUser={currentUser}
            onDislike={() => setProfileIndex((profileIndex + 1) % datingProfiles.length)}
            onLike={() => setShowMatch(true)}
            onEditProfile={() => requireAuth(() => setShowDatingProfile(true), 'signup')}
            onUpgrade={() => setShowPremiumCheckout(true)}
          />
        )}
      </section>

      {showMessages && (
        <MessagesModal
          conversations={conversations}
          chatContext={chatContext}
          setChatContext={setChatContext}
          activeConversation={activeConversation}
          messageText={messageText}
          setMessageText={setMessageText}
          onSend={handleSendMessage}
          onClose={() => setShowMessages(false)}
        />
      )}

      {showDatingProfile && <DatingProfileModal onClose={() => setShowDatingProfile(false)} />}
      {showMatch && <MatchModal name={datingProfiles[profileIndex].name} onStartChat={() => requireAuth(() => setShowMessages(true), 'signup')} />}
      {showLogin && (
        <LoginModal
          isSignupMode={isSignupMode}
          setIsSignupMode={setIsSignupMode}
          authForm={authForm}
          setAuthForm={setAuthForm}
          onSubmit={handleAuthSubmit}
          onClose={() => setShowLogin(false)}
        />
      )}
      {showPremiumCheckout && <PremiumCheckoutModal onClose={() => setShowPremiumCheckout(false)} />}

      <Footer logo={logo} logoError={logoError} onLogoError={() => setLogoError(true)} />
    </div>
  );
}
