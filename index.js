// Make sure the script runs after HTML loads
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent page reload

  // Get form values
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  // Create a submission object
  let submission = {
    name: name,
    email: email,
    message: message,
    date: new Date().toLocaleString(),
  };

  // Get previous submissions or empty array
  let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

  // Add new submission
  submissions.push(submission);

  // Save back to localStorage
  localStorage.setItem("submissions", JSON.stringify(submissions));

  // Show confirmation message
  let formMessage = document.getElementById("formMessage");
  if (formMessage) {
    formMessage.style.display = "block";
    formMessage.innerText = `Thanks, ${name}! Your message has been saved.`;
  }

  // Clear the form
  form.reset();
});

//js for toggle effect

// Select all cards
const navlinks = document.querySelectorAll("nav a");
const cards = document.querySelectorAll(".card");

navlinks.forEach((link) => {
  link.addEventListener("click", () => {
    // Remove active class from all cards
    cards.forEach((card) => card.classList.remove("active"));

    // Get the target ID from href (like #softskills)
    const targetId = link.getAttribute("href");
    const targetCard = document.querySelector(targetId);

    // Add active class if it's a card
    if (targetCard && targetCard.classList.contains("card")) {
      targetCard.classList.add("active");
    }
  });
});
