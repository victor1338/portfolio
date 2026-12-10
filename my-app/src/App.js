import './App.css';

import Navbar from './Navbar/Navbar_';
import Footer from './components/Footer';
import AnimateRoutes from './components/AnimateRoutes';
import { BrowserRouter as Router } from 'react-router-dom';

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Navbar />
      <main>
        <AnimateRoutes />
      </main>
      <Footer />
    </Router>
  );
}

export default App;
