import { ADD, DIVIDE, MULTIPLY, SUBTRACT } from "./opType";

const nodeIsMathOperator = (node) => [ADD, SUBTRACT, MULTIPLY, DIVIDE].indexOf(node.value) > -1;

const inputIsMathOperator = (input) => [ADD, SUBTRACT, MULTIPLY, DIVIDE].indexOf(input) > -1;

const nodeIsMultiplyOrDivide = (node) => [MULTIPLY, DIVIDE].indexOf(node.value) > -1;

const nodeIsAddOrSubtract = (node) => [ADD, SUBTRACT].indexOf(node.value) > -1;

const nodeIsSubtract = (node) => node.value === SUBTRACT;

const nodeIsAddMultiplyDivide = (node) => [ADD, MULTIPLY, DIVIDE].indexOf(node.value) > -1;

export { nodeIsMathOperator, nodeIsAddOrSubtract, nodeIsMultiplyOrDivide,
         nodeIsSubtract, nodeIsAddMultiplyDivide, inputIsMathOperator };