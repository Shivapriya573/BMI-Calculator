# BMI Calculator

## 📌 Project Overview
The BMI (Body Mass Index) Calculator is a simple and interactive web application that calculates a person's BMI based on their weight and height.

It helps users understand their weight category, such as Underweight, Normal Weight, Overweight, or Obesity.

## 🎯 Problem Statement
People often need a simple way to calculate their Body Mass Index (BMI) to understand their weight category. This project provides an easy-to-use interface that calculates BMI instantly based on user input.

## ✨ Features
- Enter weight in kilograms (kg).
- Enter height in centimeters (cm).
- Calculate BMI instantly.
- Display BMI value and corresponding weight category.
- Input validation to prevent invalid values.
- Simple and user-friendly interface.
- Responsive design for different screen sizes.

## 🛠️ Technologies Used
- **HTML5** – Structure of the web page.
- **CSS3** – Styling and responsive design.
- **JavaScript** – BMI calculation, form handling, and input validation.

## 🧮 BMI Calculation Formula

BMI is calculated using the following formula:

`BMI = Weight (kg) / Height (m)²`

Example:

- Weight = 60 kg
- Height = 165 cm = 1.65 m

`BMI = 60 / (1.65 × 1.65)`

`BMI = 22.04`

## 📊 BMI Categories

| BMI Range | Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 – 24.9 | Normal Weight |
| 25 – 29.9 | Overweight |
| 30 and above | Obesity |

## ⚙️ How It Works
1. The user enters their weight and height.
2. JavaScript captures the input values using `getElementById()`.
3. The form submission event is handled using `addEventListener()`.
4. `preventDefault()` prevents the page from refreshing.
5. The BMI is calculated using the standard formula.
6. Conditional statements determine the BMI category.
7. The result is displayed dynamically using `textContent`.

## 🚀 How to Run the Project
1. Clone this repository:
   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```
2. Open the project folder.
3. Open `index.html` in your browser.
4. Enter your weight and height.
5. Click the Calculate button to view your BMI result.

## 📚 Concepts Learned
- DOM Manipulation
- JavaScript Event Handling
- Form Handling
- `parseFloat()` for converting input values
- Conditional Statements (`if`, `else if`, `else`)
- Mathematical Operations
- Input Validation
- Dynamic Content Updates

## 🔮 Future Improvements
- Add BMI category-based color indicators.
- Improve mobile responsiveness.
- Add BMI health information.
- Display a visual BMI category chart.

## 👩‍💻 Author
**Shivapriya**

GitHub: https://github.com/Shivapriya573
