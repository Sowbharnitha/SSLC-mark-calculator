function calculate() {
    let name = document.getElementById("name").value;

    let tamil = Number(document.getElementById("tamil").value);
    let english = Number(document.getElementById("english").value);
    let maths = Number(document.getElementById("maths").value);
    let science = Number(document.getElementById("science").value);
    let social = Number(document.getElementById("social").value);

    // Validation
    if ([tamil, english, maths, science, social].some(mark => mark < 0 || mark > 100)) {
        document.getElementById("result").innerHTML =
            "<span style='color:red'>❌ Marks must be between 0 and 100.</span>";
        return;
    }

    let total = tamil + english + maths + science + social;
    if (total > 500) total = 500;

    let average = total / 5;
    let percentage = (total / 500) * 100;

    let grade, comment;

    if (percentage >= 90) {
        grade = "O";
        comment = "Outstanding performance! Keep it up.";
    } else if (percentage >= 70) {
        grade = "A";
        comment = "Very good work. Aim for excellence.";
    } else if (percentage >= 55) {
        grade = "B";
        comment = "Good effort. Focus more on weak areas.";
    } else if (percentage >= 35) {
        grade = "C";
        comment = "Needs improvement. Study harder.";
    } else {
        grade = "F";
        comment = "Fail. You must work consistently to improve.";
    }

    let pass = [tamil, english, maths, science, social].every(mark => mark >= 35);
    let resultStatus = pass ? "Pass ✅" : "Fail ❌";

    let resultDiv = document.getElementById("result");
    resultDiv.className = "result-card " + (pass ? "result-pass" : "result-fail");

    resultDiv.innerHTML =
        "<b>Name:</b> " + name + "<br>" +
        "<b>Total:</b> " + total + " / 500<br>" +
        "<b>Average:</b> " + average.toFixed(2) + "<br>" +
        "<b>Percentage:</b> " + percentage.toFixed(2) + "%<br>" +
        "<b>Grade:</b> " + grade + "<br>" +
        "<b>Performance:</b> " + comment + "<br>" +
        "<b>Result:</b> " + resultStatus;
}
