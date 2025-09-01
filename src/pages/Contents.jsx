import { useNavigate } from 'react-router';

const Contents = () => {
  const navigate = useNavigate();
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div>
        <h1>Contents</h1>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <button onClick={() => navigate('/01')}>01. Tip Calculator</button>
          <button
            onClick={() => {
              navigate('./02');
            }}
          >
            02. Accordion
          </button>
        </div>
      </div>
    </div>
  );
};
export default Contents;
