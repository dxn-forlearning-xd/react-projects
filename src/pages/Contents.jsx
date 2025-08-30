import { useNavigate } from 'react-router';

const Contents = () => {
  const navigate = useNavigate();
  return (
    <>
      <h1>Contents</h1>
      <button onClick={() => navigate('/01')}>01. Tip Calculator</button>
    </>
  );
};
export default Contents;
