//callstack follows the LIFO principle (Last In First Out).

function a() {
    console.log("Function A before b call");
    b();
    console.log("Function A after b call");
};

function b() {
    console.log("Function B before c call");
    c();
    console.log("Function B after c call");
}

function c() {
    console.log("Function C executing");
}

a();