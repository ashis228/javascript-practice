let mark = 66;
let grade;

switch (true) {
    case (mark >= 90):
        grade = "Grade A";
        break;
    case (mark >= 70):
        grade = "Grade B";
        break;
    case (mark >= 50):
        grade = "Grade C";
        break;
    default:
        grade = "Fail";
}

console.log(grade);