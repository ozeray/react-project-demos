// This calculator impl. belongs to me, very different from Huxn Webdev.
import { useReducer } from 'react';
import { initialState, reducer } from './calcReducer';
import './style.css';

const Calculator = () => {
    const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className='container'>
        <div className='box display display1'>{state.display}</div>
        <div className='box display display2'>{state.result}</div>
        <div className='box clear' onClick={() => dispatch({type: "clear"})}>C</div>
        <div className='box' onClick={e => dispatch({type: "operator", value: e.target.innerText})}>/</div>
        <div className='box multiply' onClick={e => dispatch({type: "operator", value: e.target.innerText})}>*</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>7</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>8</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>9</div>
        <div className='box' onClick={e => dispatch({type: "operator", value: e.target.innerText})}>-</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>4</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>5</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>6</div>
        <div className='box add' onClick={e => dispatch({type: "operator", value: e.target.innerText})}>+</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>1</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>2</div>
        <div className='box' onClick={e => dispatch({type: "number", value: e.target.innerText})}>3</div>
        <div className='box zero' onClick={e => dispatch({type: "number", value: e.target.innerText})}>0</div>
        <div className='box' onClick={e => dispatch({type: "double-zero", value: e.target.innerText})}>00</div>
        <div className='box point' onClick={e => dispatch({type: "point", value: e.target.innerText})}>.</div>
        <div className='box equals' onClick={() => dispatch({type: "equals"})}>=</div>
    </div>
  )
}

export default Calculator