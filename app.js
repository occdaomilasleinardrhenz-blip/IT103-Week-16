// STUDENT RECORDS
// Purpose: Store student information.
// Input: Eight student objects.
// Output: Original student array.

const students = [
    { name: "Ana Reyes", course: "BSIT", grade: 92 },
    { name: "Ben Cruz", course: "BSIT", grade: 68 },
    { name: "Carla Lim", course: "BSED", grade: 88 },
    { name: "Dino Batucan", course: "BSIT", grade: 79 },
    { name: "Ella Santos", course: "BSED", grade: 90 },
    { name: "Frank Gomez", course: "BSIT", grade: 85 },
    { name: "Grace Tan", course: "BSBA", grade: 73 },
    { name: "Henry Cruz", course: "BSIT", grade: 95 }
];

// FILTER STAGE
// Purpose: Select BSIT students.
// Input: Original student array.
// Output: Array containing BSIT students.

const bsitStudents = students.filter(student => student.course === "BSIT");

const dropped = students.length - bsitStudents.length;

document.getElementById("dropped").textContent =
    `Records dropped: ${dropped}`;

// MAP STAGE
// Purpose: Add a passing or failing remark.
// Input: Filtered BSIT student array.
// Output: New array with a remark field.

const processedStudents = bsitStudents.map(student => ({
    ...student,
    remark: student.grade >= 75 ? "Passed" : "Failed"
}));

// FOREACH STAGE
// Purpose: Display each processed student.
// Input: Processed student array.
// Output: Student records displayed on the webpage.

const studentList = document.getElementById("studentList");

processedStudents.forEach(student => {
    const item = document.createElement("li");

    item.textContent =
        `${student.name} | ${student.course} | Grade: ${student.grade} | ${student.remark}`;

    studentList.appendChild(item);
});

// REDUCE STAGE
// Purpose: Calculate total, count, and average grade.
// Input: Processed student array.
// Output: Summary of student grades.

const total = processedStudents.reduce(
    (sum, student) => sum + student.grade, 0
);

const count = processedStudents.reduce(
    (number, student) => number + 1, 0
);

const average = count > 0 ? (total / count).toFixed(2) : 0;

// DISPLAY SUMMARY
// Purpose: Show the calculated results.
// Input: Total, count, and average.
// Output: Summary displayed on the webpage.

document.getElementById("summary").innerHTML = `
    <p><strong>Total Grades:</strong> ${total}</p>
    <p><strong>Number of Students:</strong> ${count}</p>
    <p><strong>Average Grade:</strong> ${average}</p>
`;