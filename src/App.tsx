import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { EntryDetail } from './pages/EntryDetail';
import { EntryEdit } from './pages/EntryEdit';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/entry/:id" element={<EntryDetail />} />
        <Route path="/entry/:id/edit" element={<EntryEdit />} />
        <Route path="/entry/new" element={<EntryEdit />} />
      </Routes>
    </Router>
  );
}

export default App;
