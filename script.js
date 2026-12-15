
// PASSWORD
const correctPassword = "12082026";

const lockScreen = document.getElementById("lockScreen");
const mainContent = document.getElementById("mainContent");
const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const errorMessage = document.getElementById("errorMessage");

function unlockWebsite() {
  if (passwordInput.value === correctPassword) {
    lockScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    window.scrollTo(0, 0);
  } else {
    errorMessage.textContent = "That's not the right password. Try again ♡";
    passwordInput.value = "";
  }
}

unlockButton.addEventListener("click", unlockWebsite);

passwordInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    unlockWebsite();
  }
});


// PHOTO MESSAGES
const photoMessages = [
  {
    title: "A little reminder",
    message: "I hope you never forget that you deserve genuine care, patience, and kindness. You deserve to be appreciated for who you are."
  },
  {
    title: "Something genuine",
    message: "I don't need everything to happen all at once. I'm happy to take the time to understand you and appreciate the person you are."
  },
  {
    title: "Just because",
    message: "This little page is one way of showing that I care. I hope it reminds you that my intentions are sincere."
  }
];

const photoCards = document.querySelectorAll(".photo-card");
const photoModal = document.getElementById("photoModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const closeModal = document.getElementById("closeModal");

photoCards.forEach(function(card) {
  card.addEventListener("click", function() {
    const index = Number(card.dataset.photo);
    modalTitle.textContent = photoMessages[index].title;
    modalMessage.textContent = photoMessages[index].message;
    photoModal.classList.remove("hidden");
  });
});

closeModal.addEventListener("click", function() {
  photoModal.classList.add("hidden");
});

photoModal.addEventListener("click", function(event) {
  if (event.target === photoModal) {
    photoModal.classList.add("hidden");
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    photoModal.classList.add("hidden");
  }
});


// COUNTER SINCE DECEMBER 8, 2026
const startDate = new Date(2026, 11, 8, 0, 0, 0);

function updateCounter() {
  const now = new Date();
  const difference = Math.max(0, now - startDate);

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);


// 365 DIFFERENT REASONS
const qualities = [
  "your kindness",
  "your sincerity",
  "your thoughtful nature",
  "your gentle way of speaking",
  "your individuality",
  "your honesty",
  "your perspective",
  "your determination",
  "your patience",
  "your curiosity",
  "your little details",
  "your sense of humor",
  "your courage",
  "your authenticity",
  "your compassion",
  "your openness",
  "your strength",
  "your creativity",
  "your intelligence",
  "your warmth",
  "your personality",
  "your willingness to grow",
  "your dreams",
  "your unique point of view",
  "your ability to inspire",
  "your thoughtful words",
  "your independence",
  "your resilience",
  "your calm presence",
  "your genuine heart",
  "your effort",
  "your ambition",
  "your values",
  "your honesty with yourself",
  "your beautiful way of thinking",
  "your appreciation for little things",
  "your willingness to understand",
  "your sense of wonder",
  "your quiet confidence",
  "your perseverance",
  "your good intentions",
  "your thoughtful questions",
  "your passion",
  "your individuality",
  "your ability to listen",
  "your sincerity in conversations",
  "your emotional depth",
  "your kindness to others",
  "your willingness to learn",
  "your personal growth",
  "your sense of purpose",
  "your gentle heart",
  "your thoughtful decisions",
  "your curiosity about life",
  "your honesty in expressing yourself",
  "your unique interests",
  "your dedication",
  "your perspective on things",
  "your ability to be yourself",
  "your little accomplishments",
  "your dreams for the future",
  "your thoughtful nature",
  "your authenticity",
  "your inner strength",
  "your soft side",
  "your sense of responsibility",
  "your willingness to communicate",
  "your appreciation for others",
  "your personality beyond first impressions",
  "your potential",
  "your growth as a person",
  "simply being yourself",
  "the person you're becoming"
];

const reasonTemplates = [
  quality => `I appreciate ${quality}.`,
  quality => `${quality} is something worth appreciating.`,
  quality => `There's something special about ${quality}.`,
  quality => `${quality} makes you uniquely you.`,
  quality => `One more reason to admire you is ${quality}.`
];

const reasons = [];

qualities.forEach(function(quality) {
  reasonTemplates.forEach(function(template) {
    reasons.push(template(quality));
  });
});

const reasonNumber = document.getElementById("reasonNumber");
const reasonText = document.getElementById("reasonText");
const nextReason = document.getElementById("nextReason");

let currentReason = 0;

function showReason() {
  reasonNumber.textContent =
    "REASON " + String(currentReason + 1).padStart(3, "0") + " OF 365";

  reasonText.textContent = reasons[currentReason];
}

nextReason.addEventListener("click", function() {
  currentReason = (currentReason + 1) % reasons.length;
  showReason();
});

showReason();
