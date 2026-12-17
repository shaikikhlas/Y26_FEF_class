let students = [
    { id: 101, name: "Sahil", grade: 85 },
    { id: 102, name: "Harshith", grade: 92 },
    { id: 103, name: "ikhlas", grade: 78 },
    { id: 104, name: "lokeswar", grade: 88 }
];

// Display every student.
students.forEach((student) => {
    console.log(student.id, student.name, student.grade);
});

// Filter students who passed.
let passedStudents = students.filter((student) => student.grade >= 70);
console.log("Passed Students:", passedStudents);

// Find a student by ID.
let student = students.find((item) => item.id === 102);
console.log("Student with ID 102:", student);

// Calculate the total grade.
let totalGrade = students.reduce((total, student) => total + student.grade, 0);
console.log("Total Grade:", totalGrade);