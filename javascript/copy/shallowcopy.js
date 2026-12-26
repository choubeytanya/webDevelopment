//shallow copy is when you copy an object or array, but only the first level is copied. If the object or array contains nested objects or arrays, those nested objects or arrays are still referenced, not copied. This means that changes made to the nested objects or arrays in the copied version will also affect the original version.
let originalObject = {
    name: "John",
    age: 30,
    address: {
        street: "123 Main St",
        city: "New York",
        country: "USA"
    }
};

let shallowCopyObject = originalObject; // This creates a shallow copy of the original object
console.log(shallowCopyObject,originalObject);

shallowCopyObject.name = "Jane"; // This will change the name property of the original object as well
console.log(shallowCopyObject,originalObject);