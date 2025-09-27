// This calculator impl. belongs to me, very different from Huxn Webdev.
import OpNode from "./opNode";
import { nodeIsAddMultiplyDivide, nodeIsMathOperator, nodeIsMultiplyOrDivide, nodeIsSubtract } from './opStackHelper';
import { calculateUnitOperation } from "./opUnitCalculator";

class OpStack {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    clear() {
        this.head = null;
        this.tail = null;
    }

    push(val) {  
        let newNode = new OpNode(val);
        if (!this.head) {
            this.head = newNode;
            this.tail = this.head;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
    
        return this;
    }

    print() {
        let currentNode = this.head;
        let result = "";
        while (currentNode) {
            result = result.concat(' ', currentNode.value);
            currentNode = currentNode.next;
        }
        return result;
    }

    calculate() {
        this.compensatOperatorsAtHeadAndTail();
        return this.initCalculation();
    }

    initCalculation() {
        let newNode;
        let firstP = this.head.next;
        let secondP = (firstP.next && firstP.next.next) || null;

        while (secondP) {
            if (nodeIsMultiplyOrDivide(secondP) && !nodeIsMultiplyOrDivide(firstP)) {
                newNode = this.calculateNodeAndGenerateNewNode(secondP);
                firstP.next = newNode;
                newNode.prev = firstP;
                newNode.next = secondP.next.next;
                if (secondP.next.next) secondP.next.next.prev = newNode;
                secondP = newNode.next;
            } else {
                newNode = this.calculateNodeAndGenerateNewNode(firstP);
                newNode.next = secondP;
                firstP = secondP;
                firstP.prev = newNode;
                secondP = secondP.next.next;
            }
        }

        let result = calculateUnitOperation(firstP.prev.value, firstP.value, firstP.next.value);
        this.head = new OpNode(result);
        this.tail = this.head;
        
        return result;
    }

    calculateNodeAndGenerateNewNode(node) {
        let subResult = calculateUnitOperation(node.prev.value, node.value, node.next.value);
        return new OpNode(subResult);
    }

    compensatOperatorsAtHeadAndTail() {
        if (nodeIsSubtract(this.head)) {
            let newNode = new OpNode(0);
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        } else if (nodeIsAddMultiplyDivide(this.head)) {
            this.head = this.head.next;
        }

        if (nodeIsMathOperator(this.tail)) {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
    }
}

export default OpStack;