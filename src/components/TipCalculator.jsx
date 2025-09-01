import { useState } from 'react';
import { useNavigate } from 'react-router';

const TipCalculator = () => {
  const [bill, setBill] = useState('');
  const [people, setPeople] = useState('');
  const [tip, setTip] = useState('');

  const navigate = useNavigate();

  const total = Number(bill) * (1 + Number(tip) / 100);
  const perPerson = people > 0 ? total / Number(people) : 0;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
      }}
    >
      <div>
        <p>Bill</p>
        <input
          type="number"
          value={bill}
          min={0}
          onChange={(e) => {
            setBill(e.target.value);
          }}
        />

        <p>People</p>
        <input
          type="number"
          value={people}
          min={0}
          onChange={(e) => {
            setPeople(e.target.value);
          }}
        />

        <p>Tip (%)</p>
        <input
          type="number"
          value={tip}
          min={0}
          onChange={(e) => {
            setTip(e.target.value);
          }}
        />
        <button
          onClick={() => {
            setTip('15');
          }}
          style={{ margin: '5px' }}
        >
          15%
        </button>
        <button
          onClick={() => {
            setTip('25');
          }}
        >
          25&
        </button>

        <p>BILL: {bill}</p>
        <p>TOTAL: {total}</p>
        <p>Per Person: {perPerson}</p>

        <button
          onClick={() => {
            setBill('');
            setPeople('');
            setTip('');
          }}
        >
          RESET
        </button>

        <button
          onClick={() => {
            navigate('/');
          }}
          style={{ display: 'block', marginTop: '15px' }}
        >
          CONTENTS
        </button>
      </div>
    </div>
  );
};

export default TipCalculator;
