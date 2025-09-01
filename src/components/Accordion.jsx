import { useState } from 'react';
import data from '../assets/AccordionData';

const Accordion = () => {
  const [selected, setSelected] = useState(null);
  const [enableMulti, setEnableMulti] = useState(false);
  const [multi, setMulti] = useState([]);

  function handleSingleSelection(getCurrentId) {
    console.log(getCurrentId);
    setSelected(getCurrentId === selected ? null : getCurrentId);
  }

  function handleMultiSelection(getCurrentId) {
    let copyMulti = [...multi];
    const currentIndex = copyMulti.indexOf(getCurrentId);
    if (currentIndex === -1) {
      copyMulti.push(getCurrentId);
    } else {
      copyMulti.splice(currentIndex, 1);
    }
    setMulti(copyMulti);
    console.log(copyMulti);
  }

  return (
    <div>
      <button
        onClick={() => {
          setEnableMulti(!enableMulti);
          setSelected(null);
          setMulti([]);
        }}
      >
        multi / single
      </button>
      {data && data.length > 0 ? (
        data.map((dataItem) => (
          <div>
            <div
              style={{
                cursor: 'pointer',
                display: 'inline-block',
              }}
              onClick={() => {
                enableMulti
                  ? handleMultiSelection(dataItem.id)
                  : handleSingleSelection(dataItem.id);
              }}
            >
              <h3>{dataItem.question}</h3>
              <span>+</span>
            </div>
            {(selected === dataItem.id ||
              (enableMulti &&
                Array.isArray(multi) &&
                multi.includes(dataItem.id))) && <div>{dataItem.answer}</div>}
          </div>
        ))
      ) : (
        <h2>No data found</h2>
      )}
    </div>
  );
};

export default Accordion;
