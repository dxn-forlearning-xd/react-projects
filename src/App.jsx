import { Routes, Route, BrowserRouter } from 'react-router';

import Contents from './pages/Contents';
import TipCalculator from './components/TipCalculator';
import Accordion from './components/Accordion';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Contents />} />
          <Route path="01" element={<TipCalculator />} />
          <Route path="02" element={<Accordion />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
