const form = document.getElementById('bmiForm')
const result = document.getElementById('resultBox')

form.addEventListener("submit", (e) => {
    e.preventDefault()

    //get form values
    const age = parseInt(document.getElementById('age').value);
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);


    if (!age || !gender || !height || !weight) {
        showResult("⚠️ Please fill in all fields.", "danger");
        return;
    }

    if (height <= 0 || weight <= 0 || age <= 0) {
        showResult("❌ Invalid input values.", "danger");
        return;
    }

    //bmi calculation
    const heightInMeters = height / 100
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1)

    let category = ""
    let style = ""

    if (bmi < 18.5) {
        category = "Underweight"
        style = "danger"
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight"
        style = "success"
    } else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
        style = "warning";
    } else {
        category = "Obese";
        style = "danger";
    }

    showResult(`📊 Your BMI is <strong>${bmi}</strong> (${category})`, style)
})
form.addEventListener("reset", () => {
    result.style.display = "none";
    result.className = "result";
    result.innerHTML = "";
});

// Function to update result box
function showResult(message, style) {
    result.style.display = "block";
    result.className = `result ${style}`;
    result.innerHTML = message;
}
