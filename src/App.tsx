import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Entry } from './pages/Entry';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/entry/:id" element={<Entry />} />
      </Routes>
    </Router>
  );
}

export default App;
