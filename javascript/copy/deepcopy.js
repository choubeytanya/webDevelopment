//Deep copy is when you copy an object or array, and all levels of nested objects or arrays are also copied. This means that changes made to the nested objects or arrays in the copied version will not affect the original version.

let originalObject = {
  name: "John",
  age: 30,
  address: {
    street: "123 Main St",
    city: "New York",
    country: "USA",
  },
};

//best way of deep copy is using JSON.parse() and JSON.stringify() methods. This method converts the object into a JSON string and then parses it back into a new object, effectively creating a deep copy.
let deepCopyObject = JSON.parse(JSON.stringify(originalObject)); // This creates a deep copy of the original object
console.log(deepCopyObject, originalObject);

deepCopyObject.name = "Jane"; // This will not change the name property of the original object
console.log(deepCopyObject, originalObject);


//another way of deep copy is using a spread operator. This method creates a new object and copies all properties from the original object into the new object, effectively creating a deep copy. but it fails to copy nested objects or arrays, so it is not a true deep copy.

let newObject = {
    name:"tanya",
    age: 25,
    address: {
        street: "456 Main St",
        city: "Los Angeles",
        country: "USA"
    }
};

let deepCopyObject2 = {...newObject}; // This creates a shallow copy of the original object

console.log(deepCopyObject2, newObject);

deepCopyObject2.name = "Ananya"; // This will change the name property of the original object
console.log(deepCopyObject2, newObject);

deepCopyObject2.address.street = "789 Main St"; // This will change the street property in both the copied and original object, as the address property is still a reference to the same object in memory.
console.log(deepCopyObject2, newObject);