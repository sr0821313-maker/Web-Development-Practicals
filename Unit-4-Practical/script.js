const form = document.getElementById("marksForm");
const message = document.getElementById("message");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  message.textContent = "";
  result.hidden = true;

  const name = document.getElementById("studentName").value.trim();
  const markInputs = [...document.querySelectorAll(".mark")];

  if (!name) {
    message.textContent = "Please enter the student's name.";
    return;
  }

  const marks = markInputs.map(input => input.value.trim());
  if (marks.some(value => value === "")) {
    message.textContent = "Please enter marks in all five subjects.";
    return;
  }

  const numericMarks = marks.map(Number);
  if (numericMarks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100)) {
    message.textContent = "Marks must be numbers between 0 and 100.";
    return;
  }

  const total = numericMarks.reduce((sum, mark) => sum + mark, 0);
  const percentage = total / 5;
  let grade;

  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else if (percentage >= 40) grade = "D";
  else grade = "F";

  document.getElementById("resultName").textContent = `Student: ${name}`;
  document.getElementById("total").textContent = `Total: ${total} / 500`;
  document.getElementById("percentage").textContent = `Percentage: ${percentage.toFixed(2)}%`;
  document.getElementById("grade").textContent = `Grade: ${grade}`;
  result.hidden = false;
});