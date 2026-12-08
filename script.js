const form= document.getElementById('bmiForm');
const result= document.getElementById('result');

form.addEventListener('submit', function(e){
    e.preventDefault();
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value) / 100; // Convert cm to m

    if(weight > 0 && height > 0){
        const bmi = weight / (height * height).toFixed(2);
        let category = '';

        if (bmi < 18.5) {
            category = 'Underweight';
        } else if (bmi < 25) {
            category = 'Normal weight';
        } else if (bmi < 30) {
            category = 'Overweight';
        } else {
            category = 'Obesity';
        }

        result.textContent = `Your BMI is: ${bmi} (${category})`;
    } else {
        result.textContent = "Please enter valid values for weight and height.";
    }
});
