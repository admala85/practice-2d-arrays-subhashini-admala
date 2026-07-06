//Challenge 1:creating a 2D array allScores  with 3 rows and 3 colums

let allScores = [
    [85, 90,95],
    [80,86,91],
    [75,81,93]
];
console.log(allScores);

//Challenge 2:building a seating grid theaterseating.

let theaterSeating = [
    ["A1", "A2", "A3", "A4"],
    ["B5", "B6", "B7", "B8"],
    ["C9", "C10", "C11", "C12"]
];
console.log(theaterSeating);

console.log(theaterSeating[0][2]);
console.log(theaterSeating[1][0]);
console.log(theaterSeating[2][1]);

//Challenge 3: Creating a multi-dimensional contact list 

let contactList = [["Harry",25,"123-234-3456"],
["Sally",21,"234-345-4567"]
];
console.log(contactList);
//Challenge 4: Adding new contacts to the contact list
contactList[2] = ["Alex",30,"345-456-5678"];
contactList[3] = ["james",27,"456-567-6789"];
console.log(contactList);