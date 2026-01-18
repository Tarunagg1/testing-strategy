export function greet(name) {
    return `Hello, ${name}!`;
}




export function farewell(name) {
    return `Goodbye, ${name}!`;
}



export function processOrder(amount, dependencies) {

    const paymentInfo = dependencies.processPayment(amount)
    return paymentInfo;
}


function processPayment(amount) {
    console.log('i am original');
    return { id: 123, amount }
}