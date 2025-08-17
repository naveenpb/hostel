import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { db } from './firebaseConfig';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';

// Import all our components
import Header from './components/Header.jsx';
import LoggedInHeader from './components/LoggedInHeader.jsx';
import Footer from './components/Footer.jsx';
import ImportantNoticeBanner from './components/ImportantNoticeBanner.jsx';
import ChatbotIcon from './components/chatbot/ChatbotIcon.jsx';
import ChatbotWindow from './components/chatbot/ChatbotWindow.jsx';

function App() {
  const { currentUser } = useAuth();
  const [importantNotice, setImportantNotice] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false); // State for chatbot

  useEffect(() => {
    // ... useEffect for the important notice is the same ...
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    const q = query(
      collection(db, "posts"),
      where("isImportant", "==", true),
      where("createdAt", ">=", threeDaysAgo),
      orderBy("createdAt", "desc"),
      limit(1)
    );
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      if (!querySnapshot.empty) {
        setImportantNotice(querySnapshot.docs[0].data());
        setShowBanner(true);
      } else {
        setImportantNotice(null);
        setShowBanner(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const mainContentStyles = {
    paddingTop: importantNotice && showBanner ? '140px' : '80px',
  };

  return (
    <div>
      {currentUser ? <LoggedInHeader /> : <Header />}
      
      {importantNotice && showBanner && (
        <ImportantNoticeBanner notice={importantNotice} onClose={() => setShowBanner(false)} />
      )}
      
      <main style={mainContentStyles}>
        <Outlet />
      </main>
      
      <Footer />

      {/* --- ADDED CHATBOT COMPONENTS --- */}
      {/* Only show the chatbot to logged-in users */}
      {currentUser && (
        <>
          <ChatbotIcon onClick={() => setIsChatOpen(true)} />
          <ChatbotWindow isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </>
      )}
    </div>
  );
}

export default App;