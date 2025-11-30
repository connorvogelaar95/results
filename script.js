function enterResults() {

    let results = [];
    let numSubjects = prompt("How many subjects do you take?");
    numSubjects = Number(numSubjects);

    // Ask user to enter each result
    for (let i = 0; i < numSubjects; i++) {
        results[i] = Number(prompt("Enter result for subject " + (i + 1)));
    }

    // Calculate average
    let total = 0;
    for (let i = 0; i < results.length; i++) {
        total += results[i];
    }
    let average = total / results.length;

    // Build output text
    let text = "<strong>Results Entered:</strong><br>";

    for (let i = 0; i < results.length; i++) {
        text += "Subject " + (i + 1) + ": " + results[i] +
                " — Grade: " + grade(results[i]) + "<br>";
    }

    text += "<br><strong>Overall Average: </strong>" + average.toFixed(2);

    // Print to page
    document.getElementById("output").innerHTML = text;
}

// Function to calculate grade
function grade(score) {
    if (score >= 70) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    if (score >= 40) return "D";
    return "Fail";
}