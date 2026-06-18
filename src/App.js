import './App.css';
import logo from './assets/react-logo.png';
import { Button } from './components/Button';
import { Screen } from './components/Screen';
import ClearButton from './components/ClearButton';
import { useState } from 'react';
import { evaluate } from 'mathjs';

function App() {
  
  const hasOp = (str) => /[+\-*/]/.test(str);

  const [input, setInput] = useState('');

  const addInput = val => {
    setInput(input + val);
  };

  const addFloat = val => {
    if(input === ''){
      alert('Invalid input... cannot be resolved');
      setInput('');
    } else if((hasOp(input.toString().at(-1)) || input.toString().at(-1) === '.') && val === '.'){
      alert('Invalid input... cannot be resolved');
      setInput('');
    } else {
      addInput(val);
    }
  }

  const splitInput = val => {
    if((input === '') && hasOp(val)) {
      alert('Invalid input... cannot be resolved.');
      setInput('');
    } else if(hasOp(input.toString().at(-1)) || val === '.') {
      alert('Invalid input... cannot be resolved');
      setInput('');
    } else {
      addInput(val);
    }
  }

  const calcResult = () => {
    if(!input) {
      alert('Invalid input... cannot be resolved.');
      setInput('');
    } else {
      setInput(evaluate(input));
    }
  };

  const clearInput = () => {
    setInput('');
  };

  return (
    <div className="App">
      <div className="logo-container">
        <img 
          src={logo} 
          alt="React Logo" 
          className="react-logo" />
      </div>
      <div className="calc-container">
        <Screen input={input} />
        <div className="fila">
          <Button handleClick={addInput}>1</Button>
          <Button handleClick={addInput}>2</Button>
          <Button handleClick={addInput}>3</Button>
          <Button handleClick={splitInput}>+</Button>
        </div>
        <div className="fila">
          <Button handleClick={addInput}>4</Button>
          <Button handleClick={addInput}>5</Button>
          <Button handleClick={addInput}>6</Button>
          <Button handleClick={splitInput}>-</Button>
        </div>
        <div className="fila">
          <Button handleClick={addInput}>7</Button>
          <Button handleClick={addInput}>8</Button>
          <Button handleClick={addInput}>9</Button>
          <Button handleClick={splitInput}>*</Button>
        </div>
        <div className="fila">
          <Button handleClick={calcResult}>=</Button>
          <Button handleClick={addInput}>0</Button>
          <Button handleClick={addFloat}>.</Button>
          <Button handleClick={splitInput}>/</Button>
        </div>
        <div className="fila">
          <ClearButton handleClick={clearInput}>Clear</ClearButton>
        </div>
      </div>
      
    </div>
  );
}

export default App;
