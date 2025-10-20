const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggle.textContent = document.body.classList.contains("light-mode") ? "🌞" : "🌙";
});


// Smooth Scroll Navigation
document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    const offsetTop = target.offsetTop - 70;
    window.scrollTo({ top: offsetTop, behavior: "smooth" });
  });
});

// Reveal Animation on Scroll
const fadeEls = document.querySelectorAll(".fade-in");
function reveal() {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add("show");
  });
}
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const closeBtn = document.getElementsByClassName("close")[0];

  document.querySelectorAll(".clickable-img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "block";
      modalImg.src = img.src;
    });
  });

  closeBtn.onclick = () => {
    modal.style.display = "none";
  };

  // Close when clicking outside the image
  window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
  };
document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("image-popup");
  const popupImg = document.getElementById("popup-img");
  const closeBtn = popup.querySelector(".close");

  if (!popup || !popupImg || !closeBtn) {
    console.warn("Popup elements not found — check IDs/classes.");
    return;
  }

  // open popup when any .activity-img is clicked (delegation safe)
  document.body.addEventListener("click", (e) => {
    const img = e.target.closest && e.target.closest(".activity-img");
    if (!img) return;
    // set image src and show popup
    popupImg.src = img.src;
    popup.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // prevent background scroll
  });

  // close helpers
  function closePopup() {
    popup.setAttribute("aria-hidden", "true");
    popupImg.src = "";
    document.body.style.overflow = ""; // restore scroll
  }

  closeBtn.addEventListener("click", closePopup);
  // click outside image closes popup
  popup.addEventListener("click", (e) => {
    if (e.target === popup) closePopup();
  });

  // ESC key closes popup
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popup.getAttribute("aria-hidden") === "false") {
      closePopup();
    }
  });
});
// Fade-in on scroll
const faders = document.querySelectorAll(".fade-in");
const appearOnScroll = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.2 }
);
faders.forEach(fade => appearOnScroll.observe(fade));
// Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Simulate sending message
  alert("Thank you for your message! I'll get back to you soon.");

  contactForm.reset();
});

const themeBtn = document.getElementById("theme-toggle");
let themeState = 0; // 0 = dark, 1 = light, 2 = pixel

themeBtn.addEventListener("click", () => {
  document.body.classList.remove("light-mode", "pixel-mode");

  if (themeState === 0) {
    document.body.classList.add("light-mode");
    themeBtn.textContent = "☀️";
    themeState = 1;
  } else if (themeState === 1) {
    document.body.classList.add("pixel-mode");
    themeBtn.textContent = "🎮";
    themeState = 2;
  } else {
    themeBtn.textContent = "🌙";
    themeState = 0;
  }
});
// Floating Mascot Random Movement
const mascot = document.querySelector(".floating-mascot");
const mascotBody = document.querySelector(".mascot-body");
const bubble = document.getElementById("mascot-bubble");
const devName = document.getElementById("devName");

function randomFloat() {
  const margin = 100;
  const x = Math.random() * (window.innerWidth - 100 - margin);
  const y = Math.random() * (window.innerHeight - 100 - margin);
  mascot.style.transform = `translate(${x}px, ${y}px)`;
}
setInterval(randomFloat, 6000);
function showBubble(text) {
  bubble.textContent = text;
  const rect = mascot.getBoundingClientRect();

  let x = rect.left + rect.width / 2;
  let y = rect.top - 40;

  // Keep bubble visible inside viewport
  x = Math.max(10, Math.min(x, window.innerWidth - 150));
  y = Math.max(10, Math.min(y, window.innerHeight - 40));

  bubble.style.left = `${x}px`;
  bubble.style.top = `${y}px`;

  bubble.classList.add("show");
  setTimeout(() => bubble.classList.remove("show"), 2500);
}


function setEmotion(emotion, duration = 2000) {
  mascotBody.classList.remove("happy", "sad", "angry");
  mascotBody.classList.add(emotion);
  setTimeout(() => mascotBody.classList.remove(emotion), duration);
}

const greetings = ["Hello!", "Hi there!", "Nice to see you!", "How are you?", "Beep boop!"];
setInterval(() => {
  const random = greetings[Math.floor(Math.random() * greetings.length)];
  setEmotion("happy", 2000);
  showBubble(random);
}, 10000);

// === Developer Name Protection (Only react on real clicks) === //


if (devName) {
  devName.addEventListener("click", (event) => {
    event.stopPropagation(); // make sure no other event triggers this
    setEmotion("angry", 2500);
    showBubble("Don't touch my developer!");
  });

  devName.addEventListener("touchstart", (event) => {
    event.stopPropagation();
    setEmotion("angry", 2500);
    showBubble("Don't touch my developer!");
  
});
const mascotMessages = [
  "Hello there!",
  "Hi friend!",
  "Nice to see you!",
  "Beep boop!",
  "How’s your day going?",
  "You look great today!",
  "Ready to code?",
  "Stay awesome!",
  "Hey hey!",
  "I’m your floating buddy!",
  "Need some help?"
];

mascotBody.addEventListener("click", () => {
  setEmotion("happy", 2000);
  const randomMsg = mascotMessages[Math.floor(Math.random() * mascotMessages.length)];
  showBubble(randomMsg);
});
mascotBody.addEventListener("touchstart", () => {
  setEmotion("happy", 2000);
  const randomMsg = mascotMessages[Math.floor(Math.random() * mascotMessages.length)];
  showBubble(randomMsg);

});
function devReact() {
  console.log("Developer name tapped!"); // Debug check
  setEmotion("angry", 2500);
  showBubble("Don't touch my developer!");
}

devName.addEventListener("click", devReact);
devName.addEventListener("touchstart", devReact);
const mascotHome = document.getElementById("mascot-home");

// Remember the mascot’s home position (relative to screen)
let homeX = 40;
let homeY = window.innerHeight - 120; // just above the home circle

function returnToHome() {
  // Stop current floating
  mascot.style.transition = "transform 1.5s ease-in-out";
  mascot.style.transform = `translate(${homeX}px, ${homeY - 80}px)`;

  setEmotion("happy", 3000);
  showBubble("Charging... ⚡");

  setTimeout(() => {
    showBubble("Fully charged!");
  }, 2000);
}

// Tap or click the respawn pad
mascotHome.addEventListener("click", returnToHome);
mascotHome.addEventListener("touchstart", returnToHome);
// ---- Section Tracker ---- //
const sections = document.querySelectorAll("section");
let currentSection = "";

function checkSection() {
  let foundSection = "";
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    // Check if section is near the middle of the screen
    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
      foundSection = section.id;
    }
  });

  // If we enter a new section, respond
  if (foundSection && foundSection !== currentSection) {
    currentSection = foundSection;
    let message = "";

    switch (currentSection) {
      case "home":
        message = "We’re back home! 🏠";
        break;
      case "resume":
        message = "We’re in my Resume section! 📜";
        break;
      case "education":
        message = "Here’s my Education section! 🎓";
        break;
      case "experience":
        message = "We’re now in Experience! 💼";
        break;
      case "projects":
        message = "Check out my Projects! 🚀";
        break;
      case "activities":
        message = "Here are my Activities! 🎯";
        break;
      case "contact":
        message = "We’re at the Contact section! 📬";
        break;
      default:
        message = `We’re now in ${currentSection}!`;
    }

    // Mascot reacts
    setEmotion("happy", 2000);
    showBubble(message);
  }
}

// Listen for scroll
window.addEventListener("scroll", checkSection);
// === Calvien Voice Assistant (Auto Start, No Activation Message) === //
try {
  window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!window.SpeechRecognition) {
    console.warn("Speech recognition not supported in this browser.");
  } else {
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    const synth = window.speechSynthesis;
    let isListening = false;

    // === Theme Setup ===
    const themeBtn = document.getElementById("theme-toggle");
    let themeState = 0; // 0 = dark, 1 = light, 2 = pixel

    function switchTheme() {
      document.body.classList.remove("light-mode", "pixel-mode");

      if (themeState === 0) {
        document.body.classList.add("light-mode");
        themeBtn.textContent = "☀️";
        themeState = 1;
        speak("Theme changed to light mode.");
      } else if (themeState === 1) {
        document.body.classList.add("pixel-mode");
        themeBtn.textContent = "🎮";
        themeState = 2;
        speak("Theme changed to pixel mode.");
      } else {
        themeBtn.textContent = "🌙";
        themeState = 0;
        speak("Theme changed to dark mode.");
      }
      setEmotion("happy", 2000);
    }

    function speak(text) {
      if (synth.speaking) synth.cancel(); // prevent overlap
      const utter = new SpeechSynthesisUtterance(text);
      utter.pitch = 1;
      utter.rate = 1;
      utter.volume = 1;

      const voices = synth.getVoices();
      utter.voice =
        voices.find(v => v.lang.includes("en-PH") || v.name.toLowerCase().includes("filipino")) ||
        voices.find(v => v.lang.includes("en")) ||
        null;

      synth.speak(utter);
      showBubble(text);
      console.log("🎙️ Speaking:", text);
    }

    recognition.onstart = () => {
      isListening = true;
      console.log("🎤 Calvien is now listening...");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      console.log("🧠 Heard:", transcript);

      // === Wake word ===
      if (transcript.includes("hey calvien")) {
        speak("Hello! How can I help you?");
        setEmotion("happy", 2000);
        return;
      }

      // === Funny / Friendly Responses ===
      if (
        transcript.includes("am i handsome") ||
        transcript.includes("am i good looking") ||
        transcript.includes("do i look good")
      ) {
        speak("Yes po, opo!");
        setEmotion("happy", 2000);
        return;
      }

      if (transcript.includes("you're ugly") || transcript.includes("you are ugly")) {
        speak("No you! Just kidding 😄");
        setEmotion("happy", 2000);
        return;
      }
       if (transcript.includes("is cortez handsome?") || transcript.includes("s cortez handsome?")) {
        speak("Yess very much");
        setEmotion("happy", 2000);
        return;
       }

      if (transcript.includes("port")) {
        speak("Pip pip!");
        setEmotion("happy", 2000);
        return;
      }

      // === Change Theme by Voice ===
      if (transcript.includes("change theme")) {
        switchTheme();
        return;
      }

      // === Navigation Commands ===
      const sections = {
        home: "home",
        resume: "resume",
        education: "education",
        experience: "experience",
        projects: "projects",
        activities: "activities",
        contact: "contact"
      };

      for (const [key, id] of Object.entries(sections)) {
        if (
          transcript.includes(`go to ${key}`) ||
          transcript.includes(`open ${key}`) ||
          transcript === key
        ) {
          const section = document.getElementById(id);
          if (section) {
            speak(`Going to ${key}, we’re here!`);
            setEmotion("happy", 2500);
            section.scrollIntoView({ behavior: "smooth" });
          } else {
            speak(`Sorry, I can't find the ${key} section.`);
          }
          return;
        }
      }

      // === Stop Listening ===
      if (transcript.includes("stop listening")) {
        speak("Okay, I’ll stop listening for now.");
        isListening = false;
        recognition.stop();
        return;
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === "not-allowed") {
        alert("Microphone access denied. Please allow mic permissions.");
      }
    };

    recognition.onend = () => {
      console.log("Recognition ended.");
      if (isListening) {
        console.log("Restarting Calvien listener...");
        setTimeout(() => recognition.start(), 1200);
      }
    };

    // === Automatically Start Listening After Page Load ===
    window.addEventListener("load", () => {
      try {
        recognition.start();
        console.log("🎧 Calvien started listening automatically.");
      } catch (err) {
        console.warn("Autostart blocked until user interaction (browser policy).");
      }
    });
  }
} catch (err) {
  console.error("Voice assistant failed to initialize:", err);
}
}
// Smooth Mobile Navbar Toggle
const menuToggle = document.getElementById("menu-toggle");
const navbarNav = document.querySelector("header.navbar nav");

menuToggle.addEventListener("click", () => {
  navbarNav.classList.toggle("active");
  menuToggle.textContent = navbarNav.classList.contains("active") ? "✖" : "☰";
});

document.body.classList.add("loading");

const loader = document.getElementById("page-loader");
const bar = document.getElementById("loaderBar");
const text = document.getElementById("loaderText");
const mascot2 = document.getElementById("loaderMascot");

let progress = 0;
const duration = 11000; // total 11 seconds
const steps = 500;      // 0–500%
const stepTime = duration / steps;

const interval = setInterval(() => {
  if (progress < 500) {
    progress++;
    const percent = (progress / 5).toFixed(0); // show as 0–100%
    bar.style.width = percent + "%";
    text.textContent = percent + "%";
    
    // Move mascot along bar (500px wide)
    const moveX = (progress / 500) * 500 - 25; // center mascot
    mascot.style.transform = `translateX(${moveX}px)`;
  } else {
    clearInterval(interval);
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.classList.remove("loading");
    }, 1000);
  }
}, stepTime);


