import { Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import Header from './components/Header.jsx';
import LoggedInHeader from './components/LoggedInHeader.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const { currentUser } = useAuth();

  // This style pushes the page content down so it doesn't hide under the fixed header
  const mainContentStyles = {
    paddingTop: '80px', 
  };

  return (
    <div>
      {/* Conditionally render the correct header */}
      {currentUser ? <LoggedInHeader /> : <Header />}
      
      <main style={mainContentStyles}>
        <Outlet /> {/* Child pages will be rendered here */}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;