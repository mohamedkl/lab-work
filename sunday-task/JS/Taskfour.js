let students = [];

// Validate grade input
function getValidGrade(subjectNumber) {
  let grade;

  while (true) {
    grade = prompt(`Enter grade for subject ${subjectNumber} (0 - 100):`);

    // Check if number
    if (isNaN(grade) || grade.trim() === "") {
      alert("Error: Please enter a valid number.");
      continue;
    }

    grade = Number(grade);

    // Check range
    if (grade < 0 || grade > 100) {
      alert("Error: Grade must be between 0 and 100.");
      continue;
    }

    return grade;
  }
}

// Calculate average
function calculateAverage(grades) {
  let sum = 0;
  for (let g of grades) {
    sum += g;
  }
  return sum / grades.length;
}

// Grade classification
function classifyGrade(avg) {
  if (avg < 50) return "Fail";
  if (avg < 65) return "Pass";
  if (avg < 75) return "Good";
  if (avg < 85) return "Very Good";
  return "Excellent";
}

// Add student
function addStudent() {
  let name = prompt("Enter student name:");
  let age = prompt("Enter student age:");

  let grades = [];
  let subjectCount;

  // Validate number of subjects (minimum 3)
  while (true) {
    subjectCount = prompt("How many subjects? (Minimum 3)");

    if (isNaN(subjectCount) || subjectCount.trim() === "") {
      alert(" Enter a valid number.");
      continue;
    }

    subjectCount = Number(subjectCount);

    if (subjectCount < 3) {
      alert("You must enter at least 3 grades.");
      continue;
    }

    break;
  }

  // Get grades
  for (let i = 1; i <= subjectCount; i++) {
    let grade = getValidGrade(i);
    grades.push(grade);
  }

  let average = calculateAverage(grades);

  let student = {
    name: name,
    age: age,
    grades: grades,
    average: average,
    classification: classifyGrade(average),
  };

  students.push(student);

  alert("Student added successfully!");
}

// Display full report
function displayReport() {
  console.log("========= STUDENT REPORT =========");

  students.forEach((student, index) => {
    console.log(`Student #${index + 1}`);
    console.log("Name:", student.name);
    console.log("Age:", student.age);
    console.log("Grades:", student.grades.join(", "));
    console.log("Total Grades:", student.grades.length);
    console.log("Average:", student.average.toFixed(2));
    console.log("Classification:", student.classification);
    console.log("----------------------------------");
  });

  console.log("===== Summary (Names & Averages) =====");

  students.forEach((student) => {
    console.log(`${student.name} → Average: ${student.average.toFixed(2)}`);
  });
}

// Main system loop
function startSystem() {
  let continueSystem = true;

  while (continueSystem) {
    addStudent();
    displayReport();

    let choice = prompt("Do you want to add another student? (yes/no)");

    if (choice.toLowerCase() !== "yes") {
      continueSystem = false;
      alert("👋 System Closed.");
    }
  }
}

// Start program
startSystem();
