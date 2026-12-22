# Practical 4 – Interactive Student Marks Calculator

## How to run
Open `index.html` in a modern browser. Keep `style.css` and `script.js` in the same folder. No installation is required.

## Grade rules used
A+ = 90–100%, A = 80–89.99%, B = 70–79.99%, C = 60–69.99%, D = 40–59.99%, F = below 40%. These are sample rules; use the grading scale specified by your teacher if different.

## Manual test cases
| ID | Input / Action | Expected result |
|---|---|---|
| P4-TC01 | Open page | Form with student name and five subject inputs appears |
| P4-TC02 | Enter name `Aman`; marks 90, 80, 70, 60, 100 | Total 400/500, percentage 80.00%, grade A |
| P4-TC03 | Enter all five marks as 100 | Total 500/500, percentage 100.00%, grade A+ |
| P4-TC04 | Leave name blank and submit | Validation message asks for student name |
| P4-TC05 | Leave one subject blank | Validation message asks for all five marks |
| P4-TC06 | Enter -1 in a subject | Validation message says marks must be 0–100 |
| P4-TC07 | Enter 101 in a subject | Validation message says marks must be 0–100 |
| P4-TC08 | Enter non-numeric text | Browser number field prevents it or validation rejects invalid value |
| P4-TC09 | Enter five zero marks | Total 0/500, percentage 0.00%, grade F |
| P4-TC10 | Correct invalid input and submit again | Error clears and result is displayed |

## JavaScript concepts demonstrated
`addEventListener()`, form submission, arrays, `map()`, `some()`, `reduce()`, conditional statements, input validation, and DOM manipulation.
