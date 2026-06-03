// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if(navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu on link click
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(5, 5, 5, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
        navbar.style.padding = '15px 50px';
    } else {
        navbar.style.background = 'rgba(5, 5, 5, 0.8)';
        navbar.style.boxShadow = 'none';
        navbar.style.padding = '20px 50px';
    }
});

// Dynamic Pricing Toggle (General vs Women)
function switchPricing(planType) {
    // Buttons
    const btnGeneral = document.getElementById('btn-general');
    const btnWomen = document.getElementById('btn-women');
    
    // Grids
    const gridGeneral = document.getElementById('pricing-general');
    const gridWomen = document.getElementById('pricing-women');

    if (planType === 'general') {
        btnGeneral.classList.add('active');
        btnWomen.classList.remove('active');
        
        gridGeneral.classList.remove('hidden-grid');
        gridGeneral.classList.add('active-grid');
        
        gridWomen.classList.remove('active-grid');
        gridWomen.classList.add('hidden-grid');
    } else if (planType === 'women') {
        btnWomen.classList.add('active');
        btnGeneral.classList.remove('active');
        
        gridWomen.classList.remove('hidden-grid');
        gridWomen.classList.add('active-grid');
        
        gridGeneral.classList.remove('active-grid');
        gridGeneral.classList.add('hidden-grid');
    }
}

// BMI Calculator Logic
function calculateBMI() {
    const weightInput = document.getElementById('weight').value;
    const heightInput = document.getElementById('height').value;
    const resultBox = document.getElementById('bmi-result');
    const valueDisplay = document.getElementById('bmi-value');
    const statusDisplay = document.getElementById('bmi-status');

    if (weightInput === '' || heightInput === '' || weightInput <= 0 || heightInput <= 0) {
        alert("Please enter valid weight and height values.");
        return;
    }

    // Convert height from cm to meters
    const heightMeters = heightInput / 100;
    
    // Calculate BMI: weight (kg) / height squared (m^2)
    const bmi = (weightInput / (heightMeters * heightMeters)).toFixed(1);
    
    valueDisplay.innerText = bmi;
    resultBox.classList.remove('hidden');

    // Determine status & color
    if (bmi < 18.5) {
        statusDisplay.innerText = "You are Underweight";
        resultBox.style.borderLeftColor = "#3498db";
        valueDisplay.style.color = "#3498db";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        statusDisplay.innerText = "You have a Normal Weight";
        resultBox.style.borderLeftColor = "#2ecc71";
        valueDisplay.style.color = "#2ecc71";
    } else if (bmi >= 25.0 && bmi <= 29.9) {
        statusDisplay.innerText = "You are Overweight";
        resultBox.style.borderLeftColor = "#f39c12";
        valueDisplay.style.color = "#f39c12";
    } else {
        statusDisplay.innerText = "You are in the Obese Category";
        resultBox.style.borderLeftColor = "#e74c3c";
        valueDisplay.style.color = "#e74c3c";
    }
}