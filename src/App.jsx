import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [a, setA] = useState('0');
  const [b, setB] = useState('');
  const [res, setRes] = useState(0);
  const [n, setN] = useState(0);
  const [oper, setOper] = useState(null);

  useEffect(() => {
    if (res==5) {
      alert('ola');
    }
  },[res])

  function operation() {
    
    let a1 = parseFloat(a);
    let b1 = parseFloat(b);

    if (oper=='+') {
      setRes(a1+b1);
    }
    else if (oper=='-') {
      setRes(a1-b1);
    }
    else if (oper=='*') {
      setRes(a1*b1);
    }
    else if (oper=='/'){
      if (b=='0') {
        setRes('Error');
      }
      else {
        setRes(a1/b1);
      }
    }

  }

  function numbers(number) {
    if (oper) {
      setB(b + number);
    }
    else {
      if (a!='0') {
        setA(a + number);
      }
      else {
        setA(number);
      }
    }
  }

  function clear() {
    setA('0');
    setB('');
    setOper(null);
    setRes(null);
  }

  return (
    <>
      <div
        style={{
          height: "450px",
          width: "250px",
          backgroundColor: "grey",
          borderRadius: '16px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            height: '20%',
            gap: '15px',
          }}
        >
          <div
            style={{
              flexGrow: 1,
              backgroundColor: "black",
              color: 'white',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {res ? res : `${a}${oper || ''}${b ?? ''}`} 
          </div>
          <button
            onClick={clear}
            style={{
              width: "50px",
              flexGrow: 0,
            }}
          >
            C
          </button>
        </div>
      <div style={{
        display: 'flex',
        flexGrow: 1,
        gap: '20px',
        flexDirection: 'column',
      }}>
        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'space-between',
          flexGrow: 1
        }}>
          <button
            onClick={() => {
              numbers('1');
            }}
          >
            1
          </button>
          <button
            onClick={() => {
              numbers('2');
            }}
          >
            2
          </button>
          <button
            onClick={() => {
              numbers('3');
            }}
          >
            3
          </button>
          <button onClick={() => {setOper('+')}}>+</button>
        </div>

        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'space-between',
          flexGrow: 1
        }}>
          <button
            onClick={() => {
              numbers('4');
            }}
          >
            4
          </button>
          <button
            onClick={() => {
              numbers('5');
            }}
          >
            5
          </button>
          <button
            onClick={() => {
              numbers('6');
            }}
          >
            6
          </button>
          <button onClick={() => {setOper('-')}}>-</button>
        </div>

        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'space-between',
          flexGrow: 1,
        }}>
          <button
            onClick={() => {
              numbers('7');
            }}
          >
            7
          </button>
          <button
            onClick={() => {
              numbers('8');
            }}
          >
            8
          </button>
          <button
            onClick={() => {
              numbers('9');
            }}
          >
            9
          </button>
          <button onClick={() => {setOper('*')}}>*</button>
        </div>

        <div style={{
          display: 'flex',
          gap: '15px',
          justifyContent: 'space-between',
          flexGrow: 1
        }}>
          <button
            onClick={() => {
              numbers('0');
            }}
          >
            0
          </button>
          <button onClick={() => {numbers('.')}}>.</button>
          <button onClick={operation}>=</button>
          <button onClick={() => {setOper('/')}}>/</button>
        </div>
      </div>
      </div>
    </>
    
  );
}

export default App;
