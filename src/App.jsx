import { Routes, Route, BrowserRouter } from 'react-router';

import Contents from './pages/Contents';
import TipCalculator from './components/TipCalculator';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Contents />} />
          <Route path="01" element={<TipCalculator />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
