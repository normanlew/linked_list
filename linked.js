class Node {
    value = null;
    nextNode = null;
}



class LinkedList {
    first = null;
    length = 0;

    append(value) {
        let node = new Node();
        node.value = value;
        if (this.first == null) {
            this.first = node;
        }
        else {
            let ptr = this.first;

            while (ptr.nextNode != null) {
                ptr = ptr.nextNode;
            }
            ptr.nextNode =  node;
        }
        this.length++;
    }
    
    prepend(value)  {
        let node = new Node();
        node.value = value;

        if (this.first != null)  {
            node.nextNode = this.first;
        }

        this.first = node;
        this.length++;
    }

// head() 
// tail() 
// at(index) 
// pop()
// contains(value) 
// findIndex(value) 
// insertAt(index, ...values) 
// removeAt(index)
    toString() {
        // ( value ) -> ( value ) -> ( value ) -> null
        let string_list = "";
        if (this.first != null) {
            let ptr = this.first;
            string_list = ptr.value + " -> ";

            while (ptr.nextNode != null) {
                ptr = ptr.nextNode;
                string_list += ptr.value + " -> ";
            }

            string_list += "null"
        }
        return string_list
    }

    size() {
        return this.length;
    }

    head() {
        if (this.length === 0) {
            return undefined;
        }
        else {
            return this.first.value;
        }
    }

    tail() {
        if (this.length === 0) {
            return undefined;
        }
        else {
            let ptr = this.first;
            while (ptr.nextNode != null) {
                ptr = ptr.nextNode;
            }
            return ptr.value;
        }
    }

    at(index) {
        if (index + 1 > this.length) {
            return undefined;
        }
        else {
            let ptr = this.first;
            while (index > 0) {
                ptr = ptr.nextNode;
                index--;
            }
            return ptr.value;
        }
    }

    pop() {
        if (this.first == null) {
            return undefined;
        }
        else {
            this.length--;
            let val = this.first.value;
            this.first = this.first.nextNode;
            return val;
        }
    }

    contains(value) {
        let ptr = this.first;
        while (ptr != null) {
            if (ptr.value == value) {
                return true;
            }
            ptr = ptr.nextNode;
        }
        return false;
    }

    findIndex(value) {
        let ptr = this.first;
        let counter = 0
        while (ptr != null) {
            if (ptr.value === value) {
                return counter;
            }
            counter++;
            ptr = ptr.nextNode;
        }
        return -1;
    }
// insertAt(index, ...values) 
// removeAt(index)

}

export {LinkedList};