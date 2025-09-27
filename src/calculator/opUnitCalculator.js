import { ADD, DIVIDE, MULTIPLY, SUBTRACT } from "./opType";

const calculateUnitOperation = (first, opType, second) => {
    const f = Number.parseFloat(first);
    const s = Number.parseFloat(second);
    switch (opType) {
        case ADD:
            return f + s; 
        case SUBTRACT:
            return f - s;
        case MULTIPLY:
            return f * s;
        case DIVIDE:
            return f / s;
        default:
            console.log(f, opType, s);
            
            throw new Error("Unknown operation!");
    }
}

export { calculateUnitOperation };