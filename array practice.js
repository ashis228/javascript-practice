//array practice//
/*let fruits = ["apple", "banana", "mango"];

console.log(fruits);
console.log(fruits[0]);*/

// let number = [1, 2, 3]
// number.push(4)
// console.log(number);

// let numbers = [1, 2, 3, 4];
// numbers.pop();
// console.log(numbers);

// let fruits = ["apple", "mango", "cherry"];
// fruits.unshift("banana");
// console.log(fruits);

// let color = ["red", "blue", "green", "red"];
// color.shift();
// console.log(color);
// console.log(color.length);

//homework

// let set = [1, 2, 3, 4, 5];
// set.push(6);
// console.log(set);

// let set = [1, 2, 3, 4];
// console.log(set);
// console.log(set[0]);
// console.log(set.length);

// let set = [1, 2, 3, 4, 5];
// set.pop();
// console.log(set);

// let set = [1, 2, 3, 4, 5];
// set.shift();
// console.log(set);

// let set = [1, 2, 3, 4, 5];
// set.unshift(1);
// console.log(set);

// class practice//

// sub:- includes
// let names = ["ashis", "bipul", "sandeep", "soumya"]//include method
// console.log(names.includes("bipul"));//true bcoz bipul in there array
// console.log(names.includes("pintu"));//false bcoz pintu not in the array

// let cities = ["bhubaneswar", "cuttack", "Rourkela"];//index of method
// console.log(cities.indexOf("cuttack"));

// let word = ["my", "name", "is", "ashis"];//join method
// let sentence = word.join("");
// console.log(sentence);

// let numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];//slice method
// let part = numbers.slice(2, 5);
// console.log(part);

// let number = [10, 20, 30, 40];
// number.splice(1, 1, 99, 100);
// console.log(number);

// let numbers1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];//splice method
// numbers1.splice(5, 4, 60);
// console.log(numbers1);

// let a = [1, 2, 3];//concatination method
// let b = [4, 5, 6];
// let result = (a.concat(b));
// console.log(result);

// let array = [1, 2, 3];//revers method
// array.reverse();
// console.log(array);

// let fruits = ["banana", "apple", "cherry"];//sort method
// fruits.sort();
// document.writeln(fruits);

//home work//

// let carsCompany = ["suzuki", "audi", "bmw"];
// carsCompany.includes("volk swagan");
// console.log(carsCompany);

// let studentsName = ["ashis", "bipul", "sandeep"];
// // studentsName.indexOf("sandeep");
// // console.log(studentsName);

// // let withoutspace = ["ashis", "mallick",];//join means array elements to make single string//
// // let sentence = withoutspace.join("");
// // console.log(sentence);

// let studentsAge = [12, 15, 18, 16, 19];
// let part = studentsAge.slice(2, 4);//element retrive//
// console.log(part);

// let mark = [30, 35, 45, 60, 70, 80];
// mark.splice(3, 1, 80, 90);
// console.log(mark);

/*let a = [1, 2, 3];//concatinate means two array converts in a single array//
let b = [4, 5, 6];
result = (a.concat(b));
console.log(result);*/
/*
let age = [18, 20, 25, 30];
age.reverse();
console.log(age);

let animalname = ["tiger", "dog", "cow"];
animalname.sort();
console.log(animalname);*/

/*
let num = [2, 5, 8, 3, 1, 4];
num.sort();
console.log(num);*/

//class practice//
/*
let fruits = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
let result = fruits.slice(2, 4);
console.log(result);*/
/*
let fruits = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
let result = fruits.splice(2, 4, "a", "b");
console.log(fruits);*/


/*let fruits1 = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
let fruits2 = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
let result = fruits1.join(fruits2); let fruits = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
console.log(result);*/

/*let fruits1 = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
let fruits2 = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
let result = fruits1.concat(fruits2);
console.log(result);

let fruits = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
fruits.sort();
console.log(fruits);

let fruits = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];
fruits.indexOf(3);
console.log(fruits);
*/
/*
let fruits = ["orange", "grapes", "kiwi", "papaya", "banana", "mango", "apple", "cherrry"];

console.log(fruits.includes("lemon"));

*/
//class practice//
/*let numbers = [1, 2, 3, 4, 5] //map method//
let doubled = numbers.map(function (numbers) {
    return numbers * 2;

})
console.log("orignal array:", numbers);
console.log("alter map():", doubled);
*/
/*let marks = [85, 95, 60, 45, 32, 96]//filter method//
let result = marks.filter(function (score) {
    return score >= 50;
})

console.log("original marks:", marks);
console.log("alter.filter():", result);
*/
/*
let numbers = [2, 3, 1, 35]
let result = numbers.reduce(function (acc, curr) {
    return acc + curr;
}, 1);
console.log("original value:", numbers);
console.log("alter reduce():", result);/*

//HOME WORK//
/*let Numbers = [10, 20, 30, 40, 50]; //h.w-1//
let doubled = Numbers.map(function (Numbers) {
    return Numbers * 2;
})
console.log("original array:", Numbers);
console.log("alter.map():", doubled);*/

/*let names = ["ashish", "bikash", "raja", "biki"];
let result = names.map(function (names) {
    return names.toUpperCase(); //h.w-2//
});
console.log("original array:", names);
console.log("alter.map():", result);*/


/*
let _num = [1, 2, 3, 4, 5, 6, 7, 8, 9] //h.w-3//
let result = _num.filter(function (_num) {
    return _num % 2 == 1;
})
console.log("original array:", _num);
console.log("alter.map():", result);
*/
//h.w-4//
/*
let Student_scored = [30, 35, 50, 55, 66, 25, 51, 77]
let result = Student_scored.filter(function (Student_scored) {
   return Student_scored >= 50;
});
console.log(Student_scored);
console.log(result);*/

//h.w-5//
/*
let numb = [10, 22, 33, 6, 5]
let result = numb.reduce(function (acc, curr) {
    return acc + curr;
}, 3)
console.log("first array:", numb);
console.log("sum of total number:", result);
*/
//h.w-6//
/*let numbe = [11, 23, 45, 66, 77, 5]
let result = numbe.reduce(function (acc, curr) {

    if (acc > curr) {
        return acc;
    } else {
        return curr;
    }
});

console.log(result);*/

//h.w-7// OBJECT//

// let students = [
//     { name: "Amit", marks: 75 },
//     { name: "Bina", marks: 45 },
//     { name: "Chetan", marks: 85 },
//     { name: "Divya", marks: 92 },
// ];

// let passed = students.filter(s => s.marks >= 50);
// let names = passed.map(s => s.name);
// let totalMarks = passed.reduce((acc, s) => acc + s.marks, 5);


// console.log("Passed Students:", names);
// console.log("Total Marks of Passed Students:", totalMarks);

//for test greatest value//
/*let a = 15, b = 22, c = 10;

if (a > b && a > c) {
    console.log("A is largest");
} else if (b > a && b > c) {
    console.log("B is largest");
} else {
    console.log("C is largest");
}*/

// function outerFunction() { //closure function//
//     let counter = 3;

//     function innerFunction() {
//         counter++;
//         console.log("Counter:", counter);
//     }

//     return innerFunction;
// }

// let count = outerFunction();
// count();
// count();
// count();
// count();
// count();

// greet();// Hoisting function//

// function greet() {
//     console.log("Hello, Everyone");
// }

// const employee = {// using bracket notation//
//     name: "abhisekh",
//     adress: "bhubaneswar",
//     id: 2122,
//     salary: 25000

// }
// console.log(employee["salary"]);


/*let employee = { //using variable//
    name: "abhisekh",
    adress: "bhubaneswar",
    id: 2122,
    salary: 25000
}
console.log(employee["id"]);
let key = "adress"
console.log(employee[key]);*/

/*let book = { // using dot notation//
    bookname: "katha",
    page: 100,
    language: "hindi",
    writer: "bansal",
}
console.log(book.bookname);*/

//CLASS PRACTICE//

// let student = {
//     name: "ashis",
//     age: 24,
//     adress: "bbsr"
// }
// let jsonstr = JSON.stringify(student);
// console.log(jsonstr);// object to convert string


// let objBack = JSON.parse(jsonstr)
// console.log(objBack);// string to convert object//



const array1 = [1, 2, 3]
const array2 = [4, 5, 6]

const combineArray = [...array1, ...array2];
console.log(combineArray);

// let number = [10, 20, 30, 40, 50,]
// let [first, second, third, ...rest] = number
// console.log(first);
// console.log(second);
// console.log(third);
// console.log(rest);

