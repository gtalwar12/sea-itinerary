import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home, Day, Itinerary, Info, Memories } from './pages';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/day/:date" element={<Day />} />
          <Route path="/itinerary" element={<Itinerary />} />
          <Route path="/info" element={<Info />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/memories/:date" element={<Memories />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
