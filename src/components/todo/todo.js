// import { useState } from 'react'
// import Div from '../div/div';



// export default function Todo() {
//     const {value , isvalue} = useState("");
//     const handleClick = () => {
//         console.log('Button was clicked!');
//     };
//      const handleChange = (e) => {
//     setInputValue(e.target.value);
//   };
//     return (
//         <div>todo
//             <input type='text' onChange={handleChange} />
//             <button onClick={handleClick }>
//                 Click Me
//             </button>
//             <Div />
//         </div>

//     )
// }







import React, { useState } from 'react';
import Div from '../div/div';

function Todo() {
  const [inputValue, setInputValue] = useState('');
  const [divs, setDivs] = useState([]);

  const addDiv = () => {
    // Generate a unique ID (e.g., using a timestamp) for the new div
    const newDivId = Date.now();
    // Update the state with the new list of divs
    setDivs(prevDivs => [...prevDivs, newDivId]);
    console.log('div value:', inputValue);

  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = () => {
    console.log('Input value submitted:', inputValue);
    
    // You can use the 'inputValue' state here for other actions (e.g., API calls)
  };

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Type something..."
      />
      <button onClick={handleSubmit }>Get Value</button>
      <button onClick={addDiv}>Add div</button>

     <div className="div-container">
        {/* Map over the divs state to render each div */}
        {divs.map((divId, index) => {
          return (
            <div key={divId} className="dynamic-div" style={{ border: '1px solid black', padding: '10px', margin: '5px' }}>
              {/* Displaying index and ID for demonstration */}
              {/* {set} */}
            </div>
          );
        })}
      </div>
        {/* <Div value={"danish"}</Div> */}
    </div>
  );
}

export default Todo;











// import React, { useState } from 'react';

function DynamicDivComponent() {
  // Initialize state with an empty array to store the IDs of the divs
  const [divs, setDivs] = useState([]);

  // Function to add a new div to the state
  const addDiv = () => {
    // Generate a unique ID (e.g., using a timestamp) for the new div
    const newDivId = Date.now();
    // Update the state with the new list of divs
    setDivs(prevDivs => [...prevDivs, newDivId]);
  };

  return (
    <div>
      {/* Button to trigger the addDiv function */}
      <button onClick={addDiv}>
        Add New Div
      </button>

      {/* Container for the dynamically added divs */}
      <div className="div-container">
        {/* Map over the divs state to render each div */}
        {divs.map((divId, index) => (
          <div key={divId} className="dynamic-div" style={{ border: '1px solid black', padding: '10px', margin: '5px' }}>
            {/* Displaying index and ID for demonstration */}
            Div #{index + 1} (ID: {divId})
          </div>
        ))}
      </div>
    </div>
  );
}

// export default DynamicDivComponent;
