let animals=[]; // part 1
animals.push(
    {
        name: "Leo",
        breed: "Lion",
        age: 5,
        id: 2
    }, 
    {
        name: "Mia",
        breed: "Meerkat",
        age: 3,
        id: 1
    }
);

console.log(animals[0].name); // part 2
console.log(animals[1].name); 

animals[0].age=6;
console.log(animals[0].age); // part 3

animals[0].gender="Male";
animals[1].gender="Female";

// part 4
animals.filter(animal => animal.gender=="Male").forEach(animal => console.log(animal.name));

console.log(animals.find(animal => animal.name=="Mia"));