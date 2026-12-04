
const form = document.getElementById("enrollmentForm");

const courseInputs = document.querySelectorAll(
    'input[name="course"]'
);

const courseCount = document.getElementById("courseCount");
const creditTotal = document.getElementById("creditTotal");
const creditBar = document.getElementById("creditBar");
const creditHint = document.getElementById("creditHint");
const courseError = document.getElementById("courseError");
const successPanel = document.getElementById("successPanel");

// CALCULATE TOTAL CREDIT HOURS

function updateSummary() {

    let count = 0;
    let totalCredits = 0;

    courseInputs.forEach(course => {

        if (course.checked) {

            count++;

            totalCredits += Number(course.dataset.credits);

        }

    });

    courseCount.textContent = count;
    creditTotal.textContent = totalCredits;

    let percentage = (totalCredits / 18) * 100;

    creditBar.style.width = Math.min(percentage, 100) + "%";

    if (totalCredits === 0) {

        creditHint.textContent =
            "Choose a course to get started.";

    } else if (totalCredits < 12) {

        creditHint.textContent =
            (12 - totalCredits) +
            " more credits to reach the usual range.";

    } else if (totalCredits <= 18) {

        creditHint.textContent =
            "You're within the usual credit range.";

    } else {

        creditHint.textContent =
            "You've gone above the suggested 18-credit limit.";

    }

    courseError.textContent = "";

}

// UPDATE WHEN A COURSE IS SELECTED

courseInputs.forEach(course => {

    course.addEventListener("change", updateSummary);

});

// FORM VALIDATION AND SUBMISSION

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const selectedCourses = [];

    courseInputs.forEach(course => {

        if (course.checked) {

            selectedCourses.push(course);

        }

    });

    if (!form.reportValidity()) {
        return;
    }

    if (selectedCourses.length === 0) {

        courseError.textContent =
            "Please select at least one course.";

        return;
    }

    const name = document.getElementById("studentName").value.trim();

    const schedule = document.getElementById("schedule").value;

    const mode = document.getElementById("learningMode").value;

    let totalCredits = 0;

    selectedCourses.forEach(course => {

        totalCredits += Number(course.dataset.credits);

    });

    const courseNames = selectedCourses.map(
        course => course.value
    ).join(", ");

    document.getElementById("confirmedName").textContent =
        name.split(" ")[0];

    document.getElementById("confirmationText").textContent =
        "Your registration includes " +
        selectedCourses.length +
        " courses with " +
        totalCredits +
        " credit hours. Schedule: " +
        schedule +
        ". Learning mode: " +
        mode +
        ". Selected courses: " +
        courseNames + ".";

    successPanel.hidden = false;

    successPanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


document.getElementById("editButton").addEventListener(
    "click", function() {

        successPanel.hidden = true;

        form.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }
);

updateSummary();
