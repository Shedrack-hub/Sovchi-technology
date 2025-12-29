// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Form Validation for Feedback Form
document.getElementById('feedbackForm').addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent form submission

  // Get form fields
  const name = document.getElementById('user-name');
  const email = document.getElementById('user-email');
  const feedback = document.getElementById('user-feedback');

  // Get error elements
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const feedbackError = document.getElementById('feedback-error');
  const successMessage = document.getElementById('success-message');

  // Validation flags
  let isValid = true;

  // Validate Name
 if (name.value.trim() === '') {
  nameError.classList.remove('hidden');
  name.classList.add('border-red-500'); // Add red border
  isValid = false;
} else {
  nameError.classList.add('hidden');
  name.classList.remove('border-red-500'); // Remove red border
}

  // Validate Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    emailError.classList.remove('hidden');
    isValid = false;
  } else {
    emailError.classList.add('hidden');
  }

  // Validate Feedback
  if (feedback.value.trim() === '') {
    feedbackError.classList.remove('hidden');
    isValid = false;
  } else {
    feedbackError.classList.add('hidden');
  }

  // If all fields are valid, display success message and send data to the backend
  if (isValid) {
    successMessage.classList.remove('hidden');
    setTimeout(() => {
      successMessage.classList.add('hidden');
      // Optionally clear the form
      name.value = '';
      email.value = '';
      feedback.value = '';
    }, 3000);

    // Send data to the backend
    fetch('/submit-feedback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name.value.trim(),
        email: email.value.trim(),
        feedback: feedback.value.trim(),
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Feedback submitted:', data);
      
      })
    .catch((error) => {
      console.error('Error submitting feedback:', error);
      alert('Failed to submit feedback. Please try again later.');
    });
  }
});

// Smooth Scroll for Navigation Links
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach((link) => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    targetElement.scrollIntoView({ behavior: 'smooth' });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const inquiryType = document.getElementById("inquiry-type");
  const serviceSelection = document.getElementById("service-selection");

  inquiryType.addEventListener("change", () => {
    if (inquiryType.value === "quote") {
      serviceSelection.classList.remove("hidden");
    } else {
      serviceSelection.classList.add("hidden");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const inquiryType = document.getElementById("inquiry-type");
  const serviceSelection = document.getElementById("service-selection");

  if (inquiryType && serviceSelection) {
    inquiryType.addEventListener("change", () => {
      if (inquiryType.value === "quote") {
        serviceSelection.classList.remove("hidden");
      } else {
        serviceSelection.classList.add("hidden");
      }
    });
  }
});

// FAQ Toggle Functionality
function toggleFaq(id) {
  const answer = document.getElementById(`faq-answer-${id}`);
  const icon = document.getElementById(`faq-icon-${id}`);

  if (answer.classList.contains('hidden')) {
    answer.classList.remove('hidden'); // Show the answer
    icon.textContent = '▲'; // Change the icon to caret up
  } else {
    answer.classList.add('hidden'); // Hide the answer
    icon.textContent = '▼'; // Change the icon to caret down
  }
  
}