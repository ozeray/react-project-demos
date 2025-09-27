// This calculator impl. belongs to me, very different from Huxn Webdev.
import OpStack from "./opStack";
import { inputIsMathOperator } from "./opStackHelper";
import { SUBTRACT } from "./opType";

const initialState = {
    display: '',
    result: '',
    stackItem: '',
    calculated: false,
    opStack: new OpStack()
};

const reducer = (state, action) => {
    switch (action.type) {
        case "number":
            if (state.stackItem === '0') {
                state.stackItem = '';
                state.result = state.result.length > 0 ? state.result.substring(0, state.result.length - 1) : '';
            } else if (inputIsMathOperator(state.stackItem)) {
                if (!state.calculated) {
                    state.opStack.push(state.stackItem);                    
                }
                state.stackItem = '';
            }
            state.stackItem += action.value;
            state.result += action.value;
            break;
        case "point":
            if (state.stackItem && state.stackItem.length > 0 && !inputIsMathOperator(state.stackItem) &&
                state.stackItem.charAt(state.stackItem.length - 1) !== '.' &&
                state.stackItem.indexOf('.') === -1) {
                state.stackItem += action.value;
                state.result += action.value;
            }
            break;
        case "operator":
            if (!state.stackItem && action.value === SUBTRACT) {
                state.stackItem = action.value;
                state.result += action.value;
            } else if (state.stackItem && !inputIsMathOperator(state.stackItem)) {
                if (!state.calculated) {
                    state.opStack.push(state.stackItem);                    
                }
                state.stackItem = action.value;
                state.result += action.value;
            }
            break;
        case "equals":
            if (!state.calculated && state.stackItem) {
                if (inputIsMathOperator(state.stackItem)) {
                    state.stackItem = '';
                } else {
                    state.opStack.push(state.stackItem);
                }
                
                state.display = state.opStack.print();
                state.result = state.opStack.calculate();            
                state.stackItem = state.result;
                state.calculated = true;
            }
            break;
        case "clear":
            initialState.opStack.clear();
            return {display: '', result: '', stackItem: '', calculated: false, 
                    opStack: initialState.opStack};
        case "double-zero":
            if (state.stackItem && state.stackItem !== "0" && !inputIsMathOperator(state.stackItem)) {
                state.stackItem += action.value;
                state.result += action.value;
            }
            break;
        default:
    }
    if (state.calculated && action.type !== "equals") {
        state.calculated = false;
        state.display = '';
    }
    console.log(state);
    return {display: state.display, result: state.result, stackItem: state.stackItem,
            calculated: state.calculated, opStack: state.opStack};
}

export { reducer, initialState };