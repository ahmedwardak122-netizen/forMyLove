/* =================================
   PASSWORD SYSTEM
================================= */

const lockScreen = document.getElementById("lockScreen");

const passwordInput = document.getElementById("passwordInput");

const unlockBtn = document.getElementById("unlockBtn");

const passwordMessage = document.getElementById("passwordMessage");

/* CHANGE PASSWORD ELEMENTS */

const passwordModal = document.getElementById("passwordModal");

const changePasswordBtn = document.getElementById("changePasswordBtn");

const closePasswordModal = document.getElementById("closePasswordModal");

const currentPassword = document.getElementById("currentPassword");

const newPassword = document.getElementById("newPassword");

const confirmPassword = document.getElementById("confirmPassword");

const savePasswordBtn = document.getElementById("savePasswordBtn");

const changePasswordMessage = document.getElementById("changePasswordMessage");

/* =================================
   CREATE FIRST PASSWORD
================================= */

let savedPassword = localStorage.getItem("loveWebsitePassword");

if (!savedPassword) {
  savedPassword = "28-06-2002";

  localStorage.setItem("loveWebsitePassword", savedPassword);
}

/* =================================
   UNLOCK WEBSITE
================================= */

function unlockWebsite() {
  const enteredPassword = passwordInput.value;

  const currentSavedPassword = localStorage.getItem("loveWebsitePassword");

  if (enteredPassword === currentSavedPassword) {
    lockScreen.style.display = "none";

    passwordInput.value = "";

    passwordMessage.textContent = "";
  } else {
    passwordMessage.textContent = "Wrong Password ❤️ Try Again.";

    passwordInput.value = "";
  }
}
unlockBtn.addEventListener("click", unlockWebsite);

/* ENTER KEY */

passwordInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    unlockWebsite();
  }
});

/* =================================
   OPEN CHANGE PASSWORD MODAL
================================= */

changePasswordBtn.addEventListener("click", function () {
  passwordModal.classList.add("show");

  currentPassword.value = "";
  newPassword.value = "";
  confirmPassword.value = "";

  changePasswordMessage.textContent = "";
});

/* =================================
   CLOSE MODAL
================================= */

closePasswordModal.addEventListener("click", function () {
  passwordModal.classList.remove("show");
});

/* CLOSE WHEN CLICKING OUTSIDE */

passwordModal.addEventListener("click", function (event) {
  if (event.target === passwordModal) {
    passwordModal.classList.remove("show");
  }
});

/* =================================
   CHANGE PASSWORD
================================= */

savePasswordBtn.addEventListener("click", function () {
  const oldPassword = currentPassword.value;

  const newPass = newPassword.value;

  const confirmPass = confirmPassword.value;

  const saved = localStorage.getItem("loveWebsitePassword");

  /* CHECK CURRENT PASSWORD */

  if (oldPassword !== saved) {
    changePasswordMessage.textContent = "Current password is incorrect.";

    changePasswordMessage.style.color = "#e91425";

    return;
  }

  /* CHECK EMPTY PASSWORD */

  if (newPass.trim() === "") {
    changePasswordMessage.textContent = "New password cannot be empty.";

    changePasswordMessage.style.color = "#e91425";

    return;
  }

  /*CHECK PASSWORD LENGTH */

  if (newPass.length < 4) {
    changePasswordMessage.textContent =
      "Password must be at least 4 characters.";

    changePasswordMessage.style.color = "#e91425";

    return;
  }

  /* CHECK CONFIRM PASSWORD */

  if (newPass !== confirmPass) {
    changePasswordMessage.textContent = "Passwords do not match.";

    changePasswordMessage.style.color = "#e91425";

    return;
  }

  /* SAVE NEW PASSWORD */

  localStorage.setItem("loveWebsitePassword", newPass);

  changePasswordMessage.textContent = "Password changed successfully ❤️";

  changePasswordMessage.style.color = "#18a558";

  currentPassword.value = "";
  newPassword.value = "";
  confirmPassword.value = "";

  /* CLOSE AFTER A SHORT DELAY */

  setTimeout(function () {
    passwordModal.classList.remove("show");
  }, 1200);
});

/* =================================
   SHOW / HIDE PASSWORD
================================= */

const passwordToggleButtons = document.querySelectorAll(".password-toggle");

passwordToggleButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const targetId = this.dataset.target;

    const targetInput = document.getElementById(targetId);

    if (targetInput.type === "password") {
      targetInput.type = "text";
      this.textContent = "Hide";
    } else {
      targetInput.type = "password";
      this.textContent = "Show";
    }
  });
});

// starting JS for website here

const pages = document.querySelectorAll(".page");

function showPage(id) {
  pages.forEach((page) => page.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add("active");
    target.querySelector(".card")?.scrollTo({ top: 0, behavior: "instant" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// ----------------Proposal----------------

const calendarPage = document.getElementById("calendarPage");
const proposalMessage = document.getElementById("proposalMessage");
const calendarBackBtn = document.getElementById("calendarBackBtn");
const lovePageBackBtn = document.getElementById("lovePageBackBtn");
const SpecialBackBtn = document.getElementById("SpecialBackBtn");
const surpriseBtn = document.getElementById("surpriseBtn");

/* ----------- calendar page ------------ */

calendarPage.addEventListener("click", () => {
  showPage("calendar");
});

calendarBackBtn.addEventListener("click", () => {
  showPage("proposalPage");
});

yesBtn.addEventListener("click", () => {
  showPage("lovePage");
});
lovePageBackBtn.addEventListener("click", () => {
  showPage("calendar");
});

// ---------------Love Page -------------------

document.getElementById("seeGiftsBtn").addEventListener("click", () => {
  showPage("giftsPage");
});

/*----------------- Gifts -------------------*/

document.getElementById("quizCard").addEventListener("click", () => {
  showPage("quizPage");
  startQuiz();
});

document.getElementById("letterCard").addEventListener("click", () => {
  showPage("letterPage");
});

document.getElementById("specialCard").addEventListener("click", () => {
  showPage("specialPage");
});

document.getElementById("bMemoriesCard").addEventListener("click", () => {
  showPage("bMemoriesPage");
});

// document.getElementById("videoBackBtn").addEventListener("click", () => {
//   showPage("videoPage");
// });

document.getElementById("SpecialBackBtn").addEventListener("click", () => {
  showPage("lovePage");
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
  showPage("galleryPage");
});

document.getElementById("surpriseBackBtn").addEventListener("click", () => {
  showPage("specialPage");
});

document.getElementById("picturesCard").addEventListener("click", () => {
  showPage("ourLovePage");
});

document.getElementById("ourLoveBackBtn").addEventListener("click", () => {
  showPage("bMemoriesPage");
});

document.getElementById("islamicBtn").addEventListener("click", () => {
  showPage("islamicPage");
});

document.getElementById("islamicBackBtn").addEventListener("click", () => {
  showPage("giftsPage");
});

document.getElementById("islamicImageCard").addEventListener("click", () => {
  showPage("islamicImagesContainer");
});

document
  .getElementById("islamicImagesBackBtn")
  .addEventListener("click", () => {
    showPage("islamicPage");
  });

document.getElementById("IslamicVideoCard").addEventListener("click", () => {
  showPage("islamicVideoContainer");
});

document.getElementById("islamicVideoBackBtn").addEventListener("click", () => {
  showPage("islamicPage");
});

// --------------- QUIZ ------------------

const quizQuestion = [
  {
    question: "What is the most beautiful thing a couple can give each other?",
    answers: [
      "Expensive gifts",
      "Love, trust, and respect",
      "A perfect life",
      "Lots of selfies",
    ],
    correct: 1,
  },

  {
    question: "What would be our dream date?",
    answers: [
      "A romantic dinner",
      "Watching movies together",
      "A sunset walk holding hands",
      "All of these",
    ],
    correct: 3,
  },

  {
    question: "What should we do after a little misunderstanding?",
    answers: [
      "Ignore each other",
      "Wait for the other person to apologize",
      "Talk honestly and understand each other",
      "Pretend nothing happened",
    ],
    correct: 2,
  },

  {
    question: "What's a perfect lazy day together?",
    answers: [
      "Watching movies and cuddling",
      "Cooking something together",
      "Talking for hours",
      "All of these",
    ],
    correct: 3,
  },

  {
    question: "What's the most important goal for our future?",
    answers: [
      "Being rich",
      "Traveling everywhere",
      "Building a happy life together with trust and respect",
      "Taking cute pictures",
    ],
    correct: 2,
  },

  {
    question: "What makes a relationship stronger?",
    answers: [
      "Trust and communication",
      "Making each other jealous",
      "Always winning arguments",
      "Never discussing problems",
    ],
    correct: 0,
  },

  {
    question: "What's our ideal future memory?",
    answers: [
      "Laughing about old memories",
      "Celebrating little achievements",
      "Supporting each other's dreams",
      "All of these",
    ],
    correct: 3,
  },

  {
    question: "What's the sweetest way to show love?",
    answers: [
      "Remembering little details",
      "Giving thoughtful surprise",
      "Being there during difficult times",
      "All of these",
    ],
    correct: 3,
  },

  {
    question: "What's the best promise we can make to each other?",
    answers: [
      "We'll never make mistakes",
      "We'll always agree",
      "We'll be honest, respect each other, and keep trying",
      "We'll never need personal space",
    ],
    correct: 2,
  },
];

const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("quizFeedback");
const progress = document.getElementById("quizProgress");

const quizBox = document.getElementById("quizBox");
const quizResult = document.getElementById("quizResult");
const scoreText = document.getElementById("scoreText");

// const galleryGrid = document.getElementById("galleryGrid");

let currentQuestion = 0;
let score = 0;

// START QUIZ

function startQuiz() {
  currentQuestion = 0;
  score = 0;

  quizBox.classList.remove("hidden");
  quizResult.classList.add("hidden");

  renderQuestion();
}

/* SHOW QUESTION */

function renderQuestion() {
  const q = quizQuestion[currentQuestion];

  progress.textContent = `Question ${currentQuestion + 1} of ${quizQuestion.length}`;

  questionText.innerHTML = q.question;

  answersBox.innerHTML = "";

  feedback.textContent = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer-btn";

    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(button, index);
    });

    answersBox.appendChild(button);
  });
}

/* CHECK ANSWERS */

function checkAnswer(selectedButton, selectedIndex) {
  const q = quizQuestion[currentQuestion];

  // WRONG ANSWER

  if (selectedIndex !== q.correct) {
    selectedButton.classList.add("wrong");

    feedback.textContent = "Wrong answer 😭 Try again";

    return;
  }

  // CORRECT ANSWER

  score++;

  selectedButton.classList.add("correct");

  feedback.textContent = "Correct! You're so smart 🥰";

  /* 
  Wait a tiny moment so the user
  can see the correct-answer effect.
  */

  setTimeout(() => {
    currentQuestion++;

    /* MORE QUESTION */

    if (currentQuestion < quizQuestion.length) {
      renderQuestion();
    } else {
      /* QUIZ FINISHED */
      showQuizResult();
    }
  }, 1200);
}

/* SHOW RESULT */

function showQuizResult() {
  quizBox.classList.add("hidden");

  quizResult.classList.remove("hidden");

  scoreText.textContent = `You got ${score} out of ${quizQuestion.length} ❤️`;
}

/* BACK BUTTON */

document.getElementById("quizBackBtn").addEventListener("click", () => {
  showPage("giftsPage");
});

/* --------------- LETTER -------------- */

const letters = [
  {
    greeting: "My Dear Love,",

    message: `
            I LOVE YOU MY LOVE. You are my calm, my happiness and my heart.
            Every smile of mine somehow leads back to you. I feel so lucky to
            have you in my life, my heart chose you and i keep choosing you
            every day. With you, forever feels safe, warm, and real. You are
            my favorite feeling.
        `,

    closing: "Forever Yours ❤️",
    date: "November 28, 2026",
  },

  {
    greeting: "From My Love❤️,",

    message: `
           I’m not very good at expressing my feelings, 
           and not even good at finding the right words 
           to do it. Since our Nikah, I’ve been thinking 
           a lot about you and all the things we’ve been 
           talking about. ☺️
           It doesn’t matter how busy I am, what I’m doing, 
           or who I’m talking to or where I am. Subconsciously, 
           you’re always there, always remember .. 🌸
           This is all new to me and maybe to us , and I’m asking 
           Allah to bring nothing but goodness and to pour His 
           blessings into this relationship.
        `,

    closing: "To Me ❤️",
    date: "August 30, 2026",
  },

  {
    greeting: "From Me❤️,",

    message: `
           I am lost here🥹
           This means a world to me. I remember you in every 
           moment. You are always on my mind😇
           I dont know if there is a moment in my life where 
           i dont remember you...
           You are my favorite part of the day.
           I dont how but you have become a very special and 
           important person in life🥰

           May Allah keep us together fi dunya wal akhira
        `,

    closing: "To My Love❤️",
    date: "August 30, 2026",
  },

  {
    greeting: "From Me❤️,",

    message: `
          I dont know where and how to start.
          I cannot find best words to describe you. You mean 
          everything to mean🤗.
          You are my four seasons. I know, it has been only 
          a month since we are together but being with you is 
          all i want.
          I may not find best words to express my feelings 
          but  being with you feels easy, and that's rare🤭
        `,

    closing: "To MyLove Najwa❤️",
    date: "August 30, 2026",
  },

  {
    greeting: "From My Love❤️,",

    message: `
          .. I already told you that wording my feeling is 
          something I need to learn. I know what I am feeling 
          toward you. It is a bit complicated but I am aware 
          of them. I was asking Allah to bring peace to my heart 
          and life and He blessed me with you. 
          You are a good person, gentle, kind and thank you 
          for all of your efforts all the time.
          May Allah keep us and this relationship safe Ameen 🌸
        `,

    closing: "To Me❤️",
    date: "August 31, 2026",
  },

  {
    greeting: "From My Love❤️,",

    message: `
         You are in my heart, and sometimes it scares me 
         when I realize how much you mean to me. Then I 
         start to pray, and that brings peace to my heart. 
         It feels like you are meant to be in my heart. 
         Every prayer calm my heart and it feels like I 
         can only love one person, and that person is YOU. 
         I told you that when I received your proposal, 
         there wasn’t any fear in my heart, and even now, 
         it’s still the same. There are things that every 
         time I see them, I remember only one person and 
         that is you and I just smile at them. 
         Thinking about you makes me smile, and I’m asking 
         Allah to always bless this relationship with 
         goodness. I am just so much grateful to have you 
         in my life. 🥰♥️
        `,

    closing: "To Me❤️",
    date: "September 04, 2026",
  },

  {
    greeting: "From Me❤️,",

    message: `
        You are always in my heart. From the very first day 
        i saw your picture, i  fell for you. And since day 
        first untill today, i never felt any regret for a 
        single second for loving you.  And as you expressed 
        your feelings, this is and will be one of the heppiest 
        days of my life.
        You are Amanah from Almighty Allah and may Allah give 
        me the strength to care of you and your feelings untill 
        my last breath. 

        May Allah protect us from jealous people and protect 
        us from evil eyes and all kinds of harms. May Allah give 
        us the strength to love each other every single day, 
        take care of each other. May all give us every happiness, 
        we ever dreamed of, pour his blessings into our relationship, 
        make our minds and hearts peaceful. 

        I LOVE You from the depth of my heart♥️
        `,

    closing: "To MyLove Najwa❤️",
    date: "September 04, 2026",
  },
];

// Current letter index
let currentLetterIndex = 0;

// HTML elements
const letterContent = document.getElementById("letterContent");
const letterCounter = document.getElementById("letterCounter");

const prevLetterBtn = document.getElementById("prevLetterBtn");
const nextLetterBtn = document.getElementById("nextLetterBtn");

// Display letter
function showLetter(index) {
  const letter = letters[index];

  letterContent.innerHTML = `
        <article class="letter-paper">

            <p>${letter.greeting}</p>

            <p>${letter.message}</p>

            <p>${letter.closing}</p>

            <p class="letter-date">${letter.date}</p>

        </article>
    `;

  // Update counter
  letterCounter.textContent = `${index + 1} / ${letters.length}`;

  // Disable buttons at beginning and end
  prevLetterBtn.disabled = index === 0;

  nextLetterBtn.disabled = index === letters.length - 1;
}

// Next letter
nextLetterBtn.addEventListener("click", () => {
  if (currentLetterIndex < letters.length - 1) {
    currentLetterIndex++;

    showLetter(currentLetterIndex);
  }
});

// Previous letter
prevLetterBtn.addEventListener("click", () => {
  if (currentLetterIndex > 0) {
    currentLetterIndex--;

    showLetter(currentLetterIndex);
  }
});

// Show first letter when page loads
showLetter(currentLetterIndex);

document.getElementById("letterBackBtn").addEventListener("click", () => {
  showPage("giftsPage");
});

/* --------------- GALLERY -------------- */

document.getElementById("galleryBackBtn").addEventListener("click", () => {
  showPage("giftsPage");
});

/* ------------- Gallery images --------- */

// ==================================
// GALLERY IMAGES AND MESSAGES
// ==================================

const specialImages = [
  {
    src: "ourPhotos/na-01.jpg",
    caption: "My JANN ❤️",
    title: "A Special Memory",
    message:
      "Every moment with you becomes a beautiful memory that I want to keep forever. ❤️",
  },
  {
    src: "ourPhotos/img.jpg",
    caption: "N❤️A",
    title: "You Make Me Happy",
    message:
      "Your presence makes even the simplest days feel special. Never forget how much you mean to me. 💗",
  },
  {
    src: "ourPhotos/na-02.jpg",
    caption: "🙂",
    title: "A",
    message: "hhhhhhh",
  },
  {
    src: "ourPhotos/img-03.jpg",
    caption: "A❤️N",
    title: "A N",
    message: "AN forever",
  },
  {
    src: "ourPhotos/img-01.jpg",
    caption: "//\\//",
    title: "Something Special",
    message:
      "Among all the beautiful things in this world, you will always be one of my favorites. 🌷",
  },
  {
    src: "ourPhotos/na-03.jpg",
    caption: "My Favorite Person",
    title: "One More Reason",
    message:
      "I don't need a special occasion to appreciate you. Every day is a reason to celebrate you. ❤️",
  },
  {
    src: "ourPhotos/na-04.jpg",
    caption: "😊",
    title: "Ahmad",
    message: "what are you looking for?",
  },
  {
    src: "ourPhotos/img-02.jpg",
    caption: "//\\",
    title: "A",
    message: "Aaaaaaaaaaaaaa",
  },
  {
    src: "ourPhotos/na-05.jpg",
    caption: "Forever Love",
    title: "My Forever ❤️",
    message:
      "Out of all the blessings Allah has given me, You are my favorite.",
  },
  {
    src: "ourPhotos/na-06.jpg",
    caption: "My Lady",
    title: "My Beautiful World 🌍",
    message:
      "You make my little world brighter just by being part of it. Everything feels a little more beautiful with you.",
  },
  {
    src: "ourPhotos/na-07.jpg",
    caption: "😎",
    title: "Ahmad",
    message: "What?",
  },
  {
    src: "ourPhotos/na-08.jpg",
    caption: "My Happiness",
    title: "My Forever Smile 😊",
    message:
      "Even on ordinary days, the thought of you gives me a reason to smile. You are one of my happiest thoughts.",
  },
  {
    src: "ourPhotos/na-09.jpg",
    caption: "Always You",
    title: "A Piece of My Heart 💗",
    message:
      "You hold a special place in my heart, a place that no one else could ever fill.",
  },
  {
    src: "ourPhotos/na-10.jpg",
    caption: "We Together",
    title: "My Sweetest Dream 🌙",
    message:
      "Sometimes the most beautiful dreams are the ones we get to experience while we are awake. You are one of mine.",
  },
  {
    src: "ourPhotos/na-11.jpg",
    caption: "One Team😎",
    title: "My Happiness 🥰",
    message:
      "You don't have to do anything extraordinary to make me happy. Your presence alone means so much.",
  },
  {
    src: "ourPhotos/na-12.jpg",
    caption: "Made for Each Other",
    title: "My Little Sunshine ☀️",
    message:
      "You bring warmth into my days and make even the simplest moments feel special.",
  },
  {
    src: "ourPhotos/na-13.jpg",
    caption: "A",
    title: "One More Reason",
    message:
      "I don't need a special occasion to appreciate you. Every day is a reason to celebrate you. ❤️",
  },
  {
    src: "ourPhotos/na-14.jpg",
    caption: "Qalbi❤️",
    title: "Every Moment With You 🌸",
    message:
      "I wish I could pause time during our happiest moments and keep those memories forever.",
  },
  {
    src: "ourPhotos/na-15.jpg",
    caption: "A",
    title: "A",
    message: "Ahmad ullah",
  },
  {
    src: "ourPhotos/na-16.jpg",
    caption: "Hayathi",
    title: "My Beautiful Chapter 📖",
    message:
      "If my life were a book, I would make sure your chapter was written with the most beautiful words.",
  },
  {
    src: "ourPhotos/na-17.jpg",
    caption: "Rouhi",
    title: "You Are Special ✨",
    message:
      "There are millions of people in this world, but there is only one you, and that makes you extraordinary to me.",
  },
  {
    src: "ourPhotos/na-18.jpg",
    caption: "Habibti",
    title: "My Sweetest Thought 💭",
    message:
      "No matter how busy my day gets, there is always a little space in my thoughts reserved for you.",
  },
  {
    src: "ourPhotos/na-19.jpg",
    caption: "A",
    title: "Just A",
    message: "Hhhhhhhhhhhhhhhh",
  },
  {
    src: "ourPhotos/na-20.jpg",
    caption: "My Peace🕊️",
    title: "My Peace 🕊️",
    message:
      "In a world full of noise and chaos, your presence brings a kind of happiness that feels peaceful and beautiful.",
  },
  {
    src: "ourPhotos/na-21.jpg",
    caption: "My Spoozhmai",
    title: "My Favorite Hello 💕",
    message:
      "Among all the conversations in the world, yours are the ones I never get tired of having.",
  },
  {
    src: "ourPhotos/na-22.jpg",
    caption: "Gorgeous",
    title: "A Thousand Memories 📸",
    message:
      "Every picture tells a story, but the memories behind these pictures mean more than words could ever explain.",
  },
  {
    src: "ourPhotos/na-23.jpg",
    caption: "A",
    title: "A",
    message: "Ahmad",
  },
  {
    src: "ourPhotos/na-24.jpg",
    caption: "SweetHeart💖",
    title: "My Precious Treasure 💎",
    message:
      "I don't need a perfect world. I just appreciate the beautiful moments and memories that make life meaningful.",
  },
  {
    src: "ourPhotos/na-25.jpg",
    caption: "Stunning",
    title: "Always in My Thoughts 💌",
    message:
      "Distance, time, and busy days cannot change how much you mean to me.",
  },
  {
    src: "ourPhotos/na-26.jpg",
    caption: "A",
    title: "A",
    message: "Aaaaaaaaaaaaaaaaaaaa",
  },
  {
    src: "ourPhotos/na-27.jpg",
    caption: "One in Billions",
    title: "My Favorite Story 🦋",
    message:
      "Every little conversation, every laugh, and every shared moment becomes another beautiful part of our story.",
  },
  {
    src: "ourPhotos/na-28.jpg",
    caption: "My Heart❤️",
    title: "My Reason to Smile 💖",
    message:
      "You have this wonderful way of turning an ordinary moment into something I want to remember forever.",
  },
  {
    src: "ourPhotos/na-29.jpg",
    caption: "A for N",
    title: "Just You and Me 🌷",
    message:
      "Sometimes the simplest moments become the most unforgettable ones when they are shared with someone special.",
  },
  {
    src: "ourPhotos/na-30.jpg",
    caption: "N for A",
    title: "A Love Without Limits ♾️",
    message:
      "Words may have limits, but the appreciation I have for you is something I could never fully put into words.",
  },
  {
    src: "ourPhotos/na-31.jpg",
    caption: "A's Favorite Person",
    title: "Always My Special One 💍",
    message:
      "If I had to describe what makes someone truly special, I wouldn't need a thousand words. I would simply think of you.",
  },
  {
    src: "ourPhotos/na-32.jpg",
    caption: "N's Favorite Person",
    title: "My Beautiful Tomorrow 🌅",
    message:
      "Thinking about all the beautiful memories still waiting to be made makes tomorrow feel a little more exciting.",
  },
];

// ==================================
// GENERATE GALLERY
// ==================================

const galleryGrid = document.getElementById("galleryGrid");

function generateGallery() {
  if (!galleryGrid) {
    console.error("Gallery container not found!");
    return;
  }

  galleryGrid.innerHTML = specialImages
    .map(
      (image, index) => `
    
    <div class="photo-card"
         tabindex="0"
         role="button"
         aria-label="${image.caption}. Click to reveal a message."
         aria-pressed="false"
         data-index="${index}">

      <div class="photo-card-inner">

        <!-- FRONT SIDE -->
        <figure class="photo-front">

          <img
            src="${image.src}"
            alt="${image.caption}"
            loading="lazy"
          >

          <figcaption>
            ${image.caption}
          </figcaption>

        </figure>


        <!-- BACK SIDE -->
        <div class="photo-back">

          <h3>${image.title}</h3>

          <p>${image.message}</p>

        </div>

      </div>

    </div>

  `,
    )
    .join("");
}

// ==================================
// FLIP IMAGE ON CLICK
// ==================================

galleryGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".photo-card");

  if (!card) return;

  card.classList.toggle("flipped");

  card.setAttribute(
    "aria-pressed",
    card.classList.contains("flipped") ? "true" : "false",
  );
});

// ==================================
// KEYBOARD SUPPORT
// ==================================

galleryGrid.addEventListener("keydown", (event) => {
  const card = event.target.closest(".photo-card");

  if (!card) return;

  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();

    card.classList.toggle("flipped");

    card.setAttribute(
      "aria-pressed",
      card.classList.contains("flipped") ? "true" : "false",
    );
  }
});

// ==================================
// INITIALIZE GALLERY
// ==================================

generateGallery();

// ==================================
// BACK BUTTON
// ==================================

document.getElementById("galleryBackBtn").addEventListener("click", () => {
  showPage("giftsPage");
});

/* --------------- VIDEO -------------- */

const videos = [
  {
    src: "ourVideos/video-01.mp4",
    date: "October 21, 2026",
  },
  {
    src: "ourVideos/August-10-2026.mp4",
    date: "August 10, 2026",
  },
  {
    src: "ourVideos/August-12-2026.mp4",
    date: "August 12, 2026",
  },
  {
    src: "ourVideos/August-15-2026.mp4",
    date: "August 15, 2026",
  },
  {
    src: "ourVideos/August-16-2026 (1).mp4",
    date: "August 16, 2026 (1)",
  },
  {
    src: "ourVideos/August-16-2026 (2).mp4",
    date: "August 16, 2026 (2)",
  },
  {
    src: "ourVideos/August-16-2026 (3).mp4",
    date: "August 16, 2026 (3)",
  },
  {
    src: "ourVideos/August-18-2026.mp4",
    date: "August 18, 2026",
  },
  {
    src: "ourVideos/August-20-2026.mp4",
    date: "August 20, 2026",
  },
  {
    src: "ourVideos/August-25-2026.mp4",
    date: "August 25, 2026",
  },
  {
    src: "ourVideos/August-26-2026.mp4",
    date: "August 26, 2026",
  },
  {
    src: "ourVideos/August-27-2026.mp4",
    date: "August 27, 2026",
  },
  {
    src: "ourVideos/August-29-2026 (1).mp4",
    date: "August 29, 2026 (1)",
  },
  {
    src: "ourVideos/August-29-2026 (2).mp4",
    date: "August 29, 2026 (2)",
  },
  {
    src: "ourVideos/August-29-2026 (3).mp4",
    date: "August 29, 2026 (3)",
  },
  {
    src: "ourVideos/August-31-2026.mp4",
    date: "August 31, 2026",
  },
  {
    src: "ourVideos/September-01-2026.mp4",
    date: "September 01, 2026",
  },
  {
    src: "ourVideos/September-04-2026.mp4",
    date: "September 04, 2026",
  },
  {
    src: "ourVideos/September-06-2026 (1).mp4",
    date: "September 06, 2026 (1)",
  },
  {
    src: "ourVideos/September-06-2026 (2).mp4",
    date: "September 06, 2026 (2)",
  },
  {
    src: "ourVideos/September-06-2026 (3).mp4",
    date: "September 06, 2026 (3)",
  },
  {
    src: "ourVideos/September-09-2026.mp4",
    date: "September 09, 2026",
  },
  {
    src: "ourVideos/September-18-2026.mp4",
    date: "September 18, 2026",
  },
  {
    src: "ourVideos/September-20-2026.mp4",
    date: "September 20, 2026",
  },
  {
    src: "ourVideos/September-29-2026.mp4",
    date: "September 29, 2026",
  },
  {
    src: "ourVideos/October-07-2026.mp4",
    date: "October 07, 2026",
  },
  {
    src: "ourVideos/October-10-2026 (1).mp4",
    date: "October 10, 2026 (1)",
  },
  {
    src: "ourVideos/October-10-2026 (2).mp4",
    date: "October 10, 2026 (2)",
  },
  {
    src: "ourVideos/October-17-2026.mp4",
    date: "October 17, 2026",
  },
  {
    src: "ourVideos/October-18-2026 (1).mp4",
    date: "October 18, 2026 (1)",
  },
  {
    src: "ourVideos/October-18-2026 (2).mp4",
    date: "October 18, 2026 (2)",
  },
  {
    src: "ourVideos/October-18-2026 (3).mp4",
    date: "October 18, 2026 (3)",
  },
  {
    src: "ourVideos/October-21-2026.mp4",
    date: "October 21, 2026",
  },
  {
    src: "ourVideos/October-23-2026.mp4",
    date: "October 23, 2026",
  },
  {
    src: "ourVideos/October-27-2026.mp4",
    date: "October 27, 2026",
  },
  {
    src: "ourVideos/October-30-2026 (1).mp4",
    date: "October 30, 2026 (1)",
  },
  {
    src: "ourVideos/October-30-2026 (2).mp4",
    date: "October 30, 2026 (2)",
  },
  {
    src: "ourVideos/October-30-2026 (3).mp4",
    date: "October 30, 2026 (3)",
  },
  {
    src: "ourVideos/October-31-2026 (1).mp4",
    date: "October 31, 2026 (1)",
  },
  {
    src: "ourVideos/October-31-2026 (2).mp4",
    date: "October 31, 2026 (2)",
  },
  {
    src: "ourVideos/November-01-2026.mp4",
    date: "November 01, 2026",
  },
  {
    src: "ourVideos/November-18-2026.mp4",
    date: "November 18, 2026",
  },
  {
    src: "ourVideos/November-22-2026.mp4",
    date: "November 22, 2026",
  },
  {
    src: "ourVideos/November-26-2026.mp4",
    date: "November 26, 2026",
  },
  {
    src: "ourVideos/November-30-2026 (1).mp4",
    date: "November 30, 2026 (1)",
  },
  {
    src: "ourVideos/November-30-2026 (2).mp4",
    date: "November 30, 2026 (2)",
  },
  {
    src: "ourVideos/December-06-2026.mp4",
    date: "December 06, 2026",
  },
  {
    src: "ourVideos/December-08-2026.mp4",
    date: "December 08, 2026",
  },

  {
    src: "ourVideos/video-02.mp4",
    date: "December 6, 2026",
  },
  {
    src: "ourVideos/video-03.mp4",
    date: "December 6, 2026",
  },
  {
    src: "ourVideos/video-04.mp4",
    date: "November 22, 2026",
  },
  {
    src: "ourVideos/video-05.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-06.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-07.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-08.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-09.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-10.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-11.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-12.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-13.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-14.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-15.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-16.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-17.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-18.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-19.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-20.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-21.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-22.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-23.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-24.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-25.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-26.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-27.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-28.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-29.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-30.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-31.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-32.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-33.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-34.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-35.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-36.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-37.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-38.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-39.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-40.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-41.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-42.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-43.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-44.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-45.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-46.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-47.mp4",
    date: "December 5, 2026",
  },
  {
    src: "ourVideos/video-48.mp4",
    date: "December 5, 2026",
  },
];

const videosContainer = document.getElementById("videosContainer");

videos.forEach((video) => {
  const videoItem = document.createElement("div");
  videoItem.className = "video-item";

  videoItem.innerHTML = `
    <video controls playsinline preload="metadata">
      <source src="${video.src}" type="video/mp4">
    </video>

    <p>${video.date}</p>
  `;

  videosContainer.appendChild(videoItem);
});

// stops the previous video when new video is played
const allVideos = videosContainer.querySelectorAll("video");

allVideos.forEach((currentVideo) => {
  currentVideo.addEventListener("play", () => {
    allVideos.forEach((otherVideo) => {
      if (otherVideo !== currentVideo) {
        otherVideo.pause();
      }
    });
  });
});

// Stop videos when leaving or exiting the page
// window.addEventListener("pagehide", () => {
//   allVideos.forEach((video) => {
//     video.pause();
//     video.currentTime = 0;
//   });
// });

const videoBackBtn = document.getElementById("videoBackBtn");
videoBackBtn.addEventListener("click", () => {
  allVideos.forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });
});

document.getElementById("videosCard").addEventListener("click", () => {
  showPage("videoPage");
});
document.getElementById("videoBackBtn").addEventListener("click", () => {
  showPage("bMemoriesPage");
});

document.getElementById("bMemoriesBackBtn").addEventListener("click", () => {
  showPage("giftsPage");
});

/* -----------------IMAGE FALLBACK --------------- */

function showPlaceholder(img, emoji) {
  const box = img.parentElement;
  img.style.display = "none";
  box.style.display = "block";
  box.innerHTML = `
  <div style="
  height: 145px;
  display: grid;
  place-items: center;
  background: #ffe5eb;
  font-size: 45px;
  "${emoji}</div>
  <figcaption>${box.querySelector("figcaption")?.textContent || "A special memory"}</figcaption>
  `;
}

/* ----------- JS for calendar ----------- */
const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

let currentDate = new Date(2026, 6, 1);

const specialDates = {
  "2026-07-31": "❤️ Our Nikkah Day",
  "2026-08-01": "❤️ The day we had our very first Salaam",
  "2026-08-10": "❤️ She sent me her First Photo",
  "2026-08-15": "❤️ We had our first voice call",
  "2026-08-20": "❤️ We had our first video call",
  "2026-09-01": "❤️ A very special Day",
  "2026-09-04": "❤️ A very special Day",
};

function displayCalendar() {
  const year = currentDate.getFullYear();

  const month = currentDate.getMonth();

  // First day of the month

  const firstDay = new Date(year, month, 1);

  const firstDayIndex = firstDay.getDay();

  // Last day of the month

  const lastDay = new Date(year, month + 1, 0);

  const numberOfDays = lastDay.getDate();

  // Month name

  const monthName = currentDate.toLocaleString("default", {
    month: "long",
  });

  monthYear.textContent = `${monthName} ${year}`;

  calendarDays.innerHTML = "";

  // Empty boxes before day 1

  for (let i = 0; i < firstDayIndex; i++) {
    const emptyDay = document.createElement("div");

    emptyDay.classList.add("empty");

    calendarDays.appendChild(emptyDay);
  }

  // Create days

  for (let day = 1; day <= numberOfDays; day++) {
    const dayElement = document.createElement("div");

    dayElement.classList.add("day");
    dayElement.textContent = day;

    const monthNumber = String(month + 1).padStart(2, "0");
    const dayNumber = String(day).padStart(2, "0");

    const dateKey = `${year}-${monthNumber}-${dayNumber}`;

    // highlighted special dates

    if (specialDates[dateKey]) {
      dayElement.classList.add("special-date");
      dayElement.title = "A little surprise awaits";
    }

    // Add click event

    dayElement.addEventListener("click", function () {
      const monthNumber = String(month + 1).padStart(2, "0");
      const dayNumber = String(day).padStart(2, "0");

      const dateKey = `${year}-${monthNumber}-${dayNumber}`;
      const message = specialDates[dateKey];

      // only open a note for special dates
      if (!message) return;

      const overlay = document.getElementById("noteOverlay");
      const noteMessage = document.getElementById("noteMessage");

      noteMessage.textContent = message;
      overlay.classList.add("show");
    });

    calendarDays.appendChild(dayElement);
  }
}

const overlay = document.getElementById("noteOverlay");
const note = document.getElementById("specialNote");

// clicking the blurred background closes the note
overlay.addEventListener("click", function () {
  overlay.classList.remove("show");
});

// clicking the note itself keeps it open

note.addEventListener("click", function (event) {
  event.stopPropagation();
});

// Previous month

prevMonth.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);

  displayCalendar();
});

// Next month

nextMonth.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);

  displayCalendar();
});

// Display calendar when page loads

displayCalendar();

/* ===================
======================

JS for IMAGES Gallery

======================
====================  */

const gallery = document.querySelector(".imgs-gallery");

// Store your images here
const galleryImageData = [
  {
    src: "herGallery/img (1).jpg",
    alt: "Beautiful Memory ❤️",
  },
  {
    src: "herGallery/img (2).jpg",
    alt: "Special Moment 💕",
  },
  {
    src: "herGallery/img (3).jpg",
    alt: "Our Memories 🥰",
  },
  {
    src: "herGallery/img (4).jpg",
    alt: "Forever Together ❤️",
  },
  {
    src: "herGallery/img (5).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (6).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (7).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (8).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (9).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (10).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (11).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (12).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (13).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (14).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (15).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (16).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (17).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (18).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (19).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (20).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (21).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (22).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (23).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (24).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (25).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (26).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (27).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (28).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (29).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (30).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (31).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (32).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (33).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (34).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (35).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (36).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (37).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (38).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (39).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (40).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (41).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (42).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (43).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (44).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (45).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (46).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (47).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (48).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (49).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (50).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (51).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (52).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (53).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (54).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (55).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (56).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (57).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (58).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (59).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (60).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (61).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (62).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (63).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (64).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (65).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (66).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (67).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (68).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (69).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (70).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (71).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (72).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (73).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (74).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (75).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (76).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (77).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (78).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (79).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (80).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (81).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (82).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (83).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (84).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (85).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (86).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (87).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (88).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (89).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (90).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (91).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (92).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (93).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (94).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (95).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (96).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (97).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (98).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (99).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (100).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (101).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (102).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (103).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (104).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (105).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (106).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (107).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (108).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (109).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (110).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (111).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (112).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (113).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (114).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (115).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (116).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (117).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (118).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (119).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (120).jpg",
    alt: "A Special Day 💖",
  },
  {
    src: "herGallery/img (121).jpg",
    alt: "A Special Day 💖",
  },
];

// Generate gallery images
gallery.innerHTML = galleryImageData
  .map(
    (image) => `
      <div class="gallery-item">
        <img src="${image.src}" alt="${image.alt}" loading="lazy">
      </div>
    `,
  )
  .join("");

const galleryImages = Array.from(gallery.querySelectorAll(".gallery-item img"));

// Create the full-screen viewer
const lightbox = document.createElement("div");
lightbox.className = "gallery-lightbox";

lightbox.innerHTML = `
  <button class="gallery-close" aria-label="Close image viewer"
    title="Close">&times;</button>

  <button class="gallery-prev" aria-label="Previous image"
    title="Previous">&#10094;</button>

  <img class="lightbox-image" src="" alt="Gallery image">

  <button class="gallery-next" aria-label="Next image"
    title="Next">&#10095;</button>

  <div class="gallery-counter" aria-live="polite"></div>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const closeButton = lightbox.querySelector(".gallery-close");
const prevButton = lightbox.querySelector(".gallery-prev");
const nextButton = lightbox.querySelector(".gallery-next");
const counter = lightbox.querySelector(".gallery-counter");

let currentIndex = 0;
let lastFocusedElement = null;

// Open an image
function openLightbox(index) {
  currentIndex = index;
  lastFocusedElement = document.activeElement;

  updateLightbox();

  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";

  closeButton.focus();
}

// Update image and counter
function updateLightbox() {
  const image = galleryImages[currentIndex];

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt || `Gallery image ${currentIndex + 1}`;

  counter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;

  prevButton.disabled = galleryImages.length <= 1;
  nextButton.disabled = galleryImages.length <= 1;
}

// Navigate to previous image
function showPreviousImage() {
  currentIndex =
    (currentIndex - 1 + galleryImages.length) % galleryImages.length;

  updateLightbox();
}

// Navigate to next image
function showNextImage() {
  currentIndex = (currentIndex + 1) % galleryImages.length;

  updateLightbox();
}

// Close the viewer
function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";

  if (lastFocusedElement?.isConnected) {
    lastFocusedElement.focus();
  }
}

// Open the clicked image
galleryImages.forEach((image, index) => {
  image.parentElement.addEventListener("click", () => {
    openLightbox(index);
  });
});

// Button events
prevButton.addEventListener("click", showPreviousImage);
nextButton.addEventListener("click", showNextImage);
closeButton.addEventListener("click", closeLightbox);

// Close when clicking the dark background
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// Keyboard navigation
document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("active")) return;

  if (event.key === "Escape") {
    closeLightbox();
  } else if (event.key === "ArrowLeft") {
    showPreviousImage();
  } else if (event.key === "ArrowRight") {
    showNextImage();
  }
});

// Touch swipe navigation
let touchStartX = 0;
let touchStartY = 0;

lightbox.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  },
  { passive: true },
);

lightbox.addEventListener(
  "touchend",
  (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;

    // Only treat a clear horizontal swipe as navigation
    if (
      !lightbox.classList.contains("active") ||
      Math.abs(deltaX) < 50 ||
      Math.abs(deltaX) < Math.abs(deltaY) * 1.3
    ) {
      return;
    }

    if (deltaX < 0) {
      showNextImage();
    } else {
      showPreviousImage();
    }
  },
  { passive: true },
);

// for keyboard backspace
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Backspace" &&
    !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) &&
    !document.activeElement.isContentEditable
  ) {
    event.preventDefault();

    const activePage = document.querySelector(".page.active");
    const backButton = activePage?.querySelector(".back-btn");

    backButton?.click();
  }
});

/* =================================
   Love Quotes about her
================================= */

// OUR LOVE IMAGES

const loveImages = [
  {
    src: "ourImages/August-07-2026.jpg",
    date: "August 07, 2026",
  },
  {
    src: "ourImages/August-10-2026 (1).jpg",
    date: "August 10, 2026 (1)",
  },
  {
    src: "ourImages/August-10-2026 (2).jpg",
    date: "August 10, 2026 (2)",
  },
  {
    src: "ourImages/August-10-2026 (3).jpg",
    date: "August 10, 2026 (3)",
  },
  {
    src: "ourImages/August-10-2026 (4).jpg",
    date: "August 10, 2026 (4)",
  },
  {
    src: "ourImages/August-10-2026 (5).jpg",
    date: "August 10, 2026 (5)",
  },
  {
    src: "ourImages/August-10-2026 (6).jpg",
    date: "August 10, 2026 (6)",
  },
  {
    src: "ourImages/August-10-2026 (7).jpg",
    date: "August 10, 2026 (7)",
  },
  {
    src: "ourImages/August-10-2026 (8).jpg",
    date: "August 10, 2026 (8)",
  },
  {
    src: "ourImages/August-10-2026 (9).jpg",
    date: "August 10, 2026 (9)",
  },
  {
    src: "ourImages/August-10-2026 (10).jpg",
    date: "August 10, 2026 (10)",
  },
  {
    src: "ourImages/August-10-2026 (11).jpg",
    date: "August 10, 2026 (11)",
  },
  {
    src: "ourImages/August-20-2026.jpg",
    date: "August 20, 2026",
  },
  {
    src: "ourImages/August-22-2026.jpg",
    date: "August 22, 2026",
  },
  {
    src: "ourImages/August-24-2026.jpg",
    date: "August 24, 2026",
  },
  {
    src: "ourImages/August-27-2026.jpg",
    date: "August 27, 2026",
  },
  {
    src: "ourImages/August-28-2026.jpg",
    date: "August 28, 2026",
  },
  {
    src: "ourImages/August-30-2026.jpg",
    date: "August 30, 2026",
  },
  {
    src: "ourImages/September-01-2026 (1).jpg",
    date: "September 01, 2026 (1)",
  },
  {
    src: "ourImages/September-01-2026 (2).jpg",
    date: "September 01, 2026 (2)",
  },
  {
    src: "ourImages/September-01-2026 (3).jpg",
    date: "September 01, 2026 (3)",
  },
  {
    src: "ourImages/September-02-2026 (1).jpg",
    date: "September 02, 2026 (1)",
  },
  {
    src: "ourImages/September-02-2026 (2).jpg",
    date: "September 02, 2026 (2)",
  },
  {
    src: "ourImages/September-02-2026 (3).jpg",
    date: "September 02, 2026 (3)",
  },
  {
    src: "ourImages/September-03-2026.jpg",
    date: "September 03, 2026",
  },
  {
    src: "ourImages/September-04-2026.jpg",
    date: "September 04, 2026",
  },
  {
    src: "ourImages/September-06-2026.jpg",
    date: "September 06, 2026",
  },
  {
    src: "ourImages/September-10-2026 (1).jpg",
    date: "September 10, 2026 (1)",
  },
  {
    src: "ourImages/September-10-2026 (2).jpg",
    date: "September 10, 2026 (2)",
  },
  {
    src: "ourImages/September-10-2026 (3).jpg",
    date: "September 10, 2026 (3)",
  },
  {
    src: "ourImages/September-10-2026 (4).jpg",
    date: "September 10, 2026 (4)",
  },
  {
    src: "ourImages/September-10-2026 (5).jpg",
    date: "September 10, 2026 (5)",
  },
  {
    src: "ourImages/September-11-2026.jpg",
    date: "September 11, 2026",
  },
  {
    src: "ourImages/September-15-2026.jpg",
    date: "September 15, 2026",
  },
  {
    src: "ourImages/September-19-2026.jpg",
    date: "September 19, 2026",
  },
  {
    src: "ourImages/September-23-2026 (1).jpg",
    date: "September 23, 2026 (1)",
  },
  {
    src: "ourImages/September-23-2026 (2).jpg",
    date: "September 23, 2026 (2)",
  },
  {
    src: "ourImages/September-25-2026.jpg",
    date: "September 25, 2026",
  },
  {
    src: "ourImages/September-28-2026.jpg",
    date: "September 28, 2026",
  },
  {
    src: "ourImages/October-02-2026.jpg",
    date: "October 02, 2026",
  },
  {
    src: "ourImages/October-07-2026 (1).jpg",
    date: "October 07, 2026 (1)",
  },
  {
    src: "ourImages/October-07-2026 (2).jpg",
    date: "October 07, 2026 (2)",
  },
  {
    src: "ourImages/October-07-2026 (3).jpg",
    date: "October 07, 2026 (3)",
  },
  {
    src: "ourImages/October-07-2026 (4).jpg",
    date: "October 07, 2026 (4)",
  },
  {
    src: "ourImages/October-07-2026 (5).jpg",
    date: "October 07, 2026 (5)",
  },
  {
    src: "ourImages/October-07-2026 (6).jpg",
    date: "October 07, 2026 (6)",
  },
  {
    src: "ourImages/October-07-2026 (7).jpg",
    date: "October 07, 2026 (7)",
  },
  {
    src: "ourImages/October-07-2026 (8).jpg",
    date: "October 07, 2026 (8)",
  },
  {
    src: "ourImages/October-07-2026 (9).jpg",
    date: "October 07, 2026 (9)",
  },
  {
    src: "ourImages/October-07-2026 (10).jpg",
    date: "October 07, 2026 (10)",
  },
  {
    src: "ourImages/October-07-2026 (11).jpg",
    date: "October 07, 2026 (11)",
  },
  {
    src: "ourImages/October-09-2026 (1).jpg",
    date: "October 09, 2026 (1)",
  },
  {
    src: "ourImages/October-09-2026 (2).jpg",
    date: "October 09, 2026 (2)",
  },
  {
    src: "ourImages/October-10-2026 (1).jpg",
    date: "October 10, 2026 (1)",
  },
  {
    src: "ourImages/October-10-2026 (2).jpg",
    date: "October 10, 2026 (2)",
  },
  {
    src: "ourImages/October-11-2026.jpg",
    date: "October 11, 2026",
  },
  {
    src: "ourImages/October-14-2026 (1).jpg",
    date: "October 14, 2026 (1)",
  },
  {
    src: "ourImages/October-14-2026 (2).jpg",
    date: "October 14, 2026 (2)",
  },
  {
    src: "ourImages/October-15-2026.jpg",
    date: "October 15, 2026",
  },
  {
    src: "ourImages/October-17-2026 (1).jpg",
    date: "October 17, 2026 (1)",
  },
  {
    src: "ourImages/October-17-2026 (2).jpg",
    date: "October 17, 2026 (2)",
  },
  {
    src: "ourImages/October-17-2026 (3).jpg",
    date: "October 17, 2026 (3)",
  },
  {
    src: "ourImages/October-17-2026 (4).jpg",
    date: "October 17, 2026 (4)",
  },
  {
    src: "ourImages/October-17-2026 (5).jpg",
    date: "October 17, 2026 (5)",
  },
  {
    src: "ourImages/October-17-2026 (6).jpg",
    date: "October 17, 2026 (6)",
  },
  {
    src: "ourImages/October-17-2026 (7).jpg",
    date: "October 17, 2026 (1)",
  },
  {
    src: "ourImages/October-17-2026 (8).jpg",
    date: "October 17, 2026 (8)",
  },
  {
    src: "ourImages/October-17-2026 (9).jpg",
    date: "October 17, 2026 (9)",
  },
  {
    src: "ourImages/October-18-2026.jpg",
    date: "October 18, 2026",
  },
  {
    src: "ourImages/October-19-2026 (1).jpg",
    date: "October 19, 2026 (1)",
  },
  {
    src: "ourImages/October-19-2026 (2).jpg",
    date: "October 19, 2026 (2)",
  },
  {
    src: "ourImages/October-19-2026 (3).jpg",
    date: "October 19, 2026 (3)",
  },
  {
    src: "ourImages/October-20-2026.jpg",
    date: "October 20, 2026",
  },
  {
    src: "ourImages/October-22-2026.jpg",
    date: "October 22, 2026",
  },
  {
    src: "ourImages/October-26-2026 (1).jpg",
    date: "October 26, 2026 (1)",
  },
  {
    src: "ourImages/October-26-2026 (2).jpg",
    date: "October 26, 2026 (2)",
  },
  {
    src: "ourImages/October-26-2026 (3).jpg",
    date: "October 26, 2026 (3)",
  },
  {
    src: "ourImages/October-26-2026 (4).jpg",
    date: "October 26, 2026 (4)",
  },
  {
    src: "ourImages/October-26-2026 (5).jpg",
    date: "October 26, 2026 (5)",
  },
  {
    src: "ourImages/October-26-2026 (6).jpg",
    date: "October 26, 2026 (6)",
  },
  {
    src: "ourImages/October-26-2026 (7).jpg",
    date: "October 26, 2026 (7)",
  },
  {
    src: "ourImages/October-26-2026 (8).jpg",
    date: "October 26, 2026 (8)",
  },
  {
    src: "ourImages/October-26-2026 (9).jpg",
    date: "October 26, 2026 (9)",
  },
  {
    src: "ourImages/October-26-2026 (10).jpg",
    date: "October 26, 2026 (10)",
  },
  {
    src: "ourImages/October-27-2026.jpg",
    date: "October 27, 2026",
  },
  {
    src: "ourImages/October-28-2026 (1).jpg",
    date: "October 28, 2026 (1)",
  },
  {
    src: "ourImages/October-28-2026 (2).jpg",
    date: "October 28, 2026 (2)",
  },
  {
    src: "ourImages/October-28-2026 (3).jpg",
    date: "October 28, 2026 (3)",
  },
  {
    src: "ourImages/October-28-2026 (4).jpg",
    date: "October 28, 2026 (4)",
  },
  {
    src: "ourImages/October-31-2026.jpg",
    date: "October 31, 2026",
  },
  {
    src: "ourImages/November-02-2026.jpg",
    date: "November 02, 2026",
  },
  {
    src: "ourImages/November-05-2026.jpg",
    date: "November 05, 2026",
  },
  {
    src: "ourImages/November-09-2026.jpg",
    date: "November 09, 2026",
  },
  {
    src: "ourImages/November-10-2026.jpg",
    date: "November 10, 2026",
  },
  {
    src: "ourImagesNovember-11-2026.jpg",
    date: "November 11, 2026",
  },
  {
    src: "ourImages/November-12-2026 (1).jpg",
    date: "November 12, 2026 (1)",
  },
  {
    src: "ourImages/November-12-2026 (2).jpg",
    date: "November 12, 2026 (2)",
  },
  {
    src: "ourImages/November-12-2026 (3).jpg",
    date: "November 12, 2026 (3)",
  },
  {
    src: "ourImages/November-13-2026.jpg",
    date: "November 13, 2026",
  },
  {
    src: "ourImages/November-19-2026.jpg",
    date: "November 19, 2026",
  },
  {
    src: "ourImages/November-20-2026.jpg",
    date: "November 20, 2026",
  },
  {
    src: "ourImages/November-25-2026 (1).jpg",
    date: "November 25, 2026 (1)",
  },
  {
    src: "ourImages/November-25-2026 (2).jpg",
    date: "November 25, 2026 (2)",
  },
  {
    src: "ourImages/November-27-2026.jpg",
    date: "November 27, 2026",
  },
  {
    src: "ourImages/November-29-2026.jpg",
    date: "November 29, 2026",
  },
  {
    src: "ourImages/December-02-2026.jpg",
    date: "December 02, 2026",
  },
  {
    src: "ourImages/December-05-2026.jpg",
    date: "December 05, 2026",
  },
  {
    src: "ourImages/December-16-2026 (1).jpg",
    date: "December 16, 2026 (1)",
  },
  {
    src: "ourImages/December-16-2026 (2).jpg",
    date: "December 16, 2026 (2)",
  },
  {
    src: "ourImages/December-17-2026.jpg",
    date: "December 17, 2026",
  },
  // {
  //   src: "ourImages/November-29-2026.jpg",
  //   date: "November 29, 2026",
  // },
  {
    src: "ourImages/pic-01.webp",
    date: "October 21, 2026",
  },
  {
    src: "ourImages/pic-02.webp",
    date: "November 1, 2026",
  },
  {
    src: "ourImages/pic-03.webp",
    date: "November 5, 2026",
  },
  {
    src: "ourImages/pic-04.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-05.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-06.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-07.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-08.png",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-09.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-10.png",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-11.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-12.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-13.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-14.png",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-15.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-16.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-17.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-18.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-19.png",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-20.png",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-21.png",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-22.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-23.png",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-24.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-25.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-26.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-27.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-28.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-29.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-30.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-31.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-32.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-33.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-34.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-35.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-36.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-37.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-38.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-39.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-40.jpg",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-41.webp",
    date: "November 15, 2026",
  },
  {
    src: "ourImages/pic-42.webp",
    date: "November 15, 2026",
  },
];

// HTML ELEMENTS

const ourLoveImages = document.querySelector(".ourLoveImages");

const imageViewer = document.getElementById("imageViewer");
const fullscreenImage = document.getElementById("fullscreenImage");
const fullscreenDate = document.getElementById("fullscreenDate");

const viewerExit = document.getElementById("viewerExit");
const viewerPrev = document.getElementById("viewerPrev");
const viewerNext = document.getElementById("viewerNext");

let currentImageIndex = 0;

// DISPLAY IMAGES

function displayLoveImages() {
  ourLoveImages.innerHTML = "";

  loveImages.forEach((image, index) => {
    const card = document.createElement("div");

    card.className = "love-image-card";

    const img = document.createElement("img");
    img.src = image.src;
    img.alt = "";
    img.loading = "lazy";

    const date = document.createElement("div");
    date.className = "image-date";
    date.textContent = image.date;

    card.append(img, date);

    card.addEventListener("click", () => {
      openFullscreen(index);
    });

    ourLoveImages.appendChild(card);
  });
}

displayLoveImages();

// OPEN FULLSCREEN

function openFullscreen(index) {
  currentImageIndex = index;

  updateFullscreenImage();

  imageViewer.classList.add("active");
  document.body.style.overflow = "hidden";
}

// UPDATE FULLSCREEN IMAGE

function updateFullscreenImage() {
  const image = loveImages[currentImageIndex];

  fullscreenImage.src = image.src;
  fullscreenDate.textContent = image.date;
}

// NEXT IMAGE

function nextImage() {
  currentImageIndex++;

  if (currentImageIndex >= loveImages.length) {
    currentImageIndex = 0;
  }

  updateFullscreenImage();
}

// PREVIOUS IMAGE

function previousImage() {
  currentImageIndex--;

  if (currentImageIndex < 0) {
    currentImageIndex = loveImages.length - 1;
  }

  updateFullscreenImage();
}

// EXIT FULLSCREEN

function closeFullscreen() {
  imageViewer.classList.remove("active");
  document.body.style.overflow = "";
  fullscreenImage.src = "";
}

// BUTTON EVENTS

viewerNext.addEventListener("click", nextImage);

viewerPrev.addEventListener("click", previousImage);

viewerExit.addEventListener("click", closeFullscreen);

// KEYBOARD CONTROLS

document.addEventListener("keydown", (event) => {
  if (!imageViewer.classList.contains("active")) return;

  if (event.key === "ArrowRight") {
    nextImage();
  }

  if (event.key === "ArrowLeft") {
    previousImage();
  }

  if (event.key === "Escape") {
    closeFullscreen();
  }
});

// CLOSE WHEN CLICKING OUTSIDE IMAGE

imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) {
    closeFullscreen();
  }
});

/* =================================
   OUR ISLAMIC SECTION
================================= */

const islamicImages = [
  {
    src: "islamic/img-01.png",
    date: "October 21, 2026",
  },
  {
    src: "islamic/img-02.png",
    date: "November 1, 2026",
  },
  {
    src: "islamic/img-03.jpg",
    date: "November 5, 2026",
  },
  {
    src: "islamic/img-04.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-05.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-06.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-07.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-08.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-09.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-10.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-11.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-12.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-13.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-14.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-15.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-16.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-17.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-18.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-19.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-20.webp",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-21.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-22.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-23.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-24.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-25.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-26.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-27.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-28.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-29.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-30.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-31.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-32.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-33.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-34.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-35.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-36.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-37.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-38.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-39.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-40.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-41.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-42.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-43.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-44.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-45.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-46.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-47.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-48.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-49.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-50.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-51.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-52.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-53.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-54.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-55.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-56.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-57.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-58.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-59.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-60.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-61.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-62.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-63.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-64.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-65.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-66.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-67.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-68.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-69.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-70.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-71.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-72.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-73.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-74.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-75.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-76.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-77.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-78.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-79.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-80.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-81.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-82.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-83.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-84.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-85.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-86.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-87.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-88.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-89.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-90.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-91.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-92.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-93.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-94.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-95.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-96.webp",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-97.webp",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-98.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-99.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-100.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-101.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-102.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-103.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-104.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-105.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-106.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-107.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-108.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-109.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-110.webp",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-111.webp",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-112.webp",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-113.webp",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-114.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-115.png",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-116.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-117.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-118.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-119.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-120.jpg",
    date: "November 15, 2026",
  },
  {
    src: "islamic/img-121.jpg",
    date: "November 15, 2026",
  },
];

// HTML ELEMENTS

const ourIslamicImages = document.querySelector(".islamic-images");

// DISPLAY IMAGES

function displayIslamicImages() {
  ourIslamicImages.innerHTML = "";

  islamicImages.forEach((image, index) => {
    const card = document.createElement("div");

    card.className = "islamic-image-card";

    const img = document.createElement("img");
    img.src = image.src;
    img.alt = "";
    img.loading = "lazy";

    const date = document.createElement("div");
    date.className = "image-date";
    date.textContent = image.date;

    card.append(img, date);

    card.addEventListener("click", () => {
      openIslamicFullscreen(index);
    });

    ourIslamicImages.appendChild(card);
  });
}

displayIslamicImages();

// Islamic Fullscreen Viewer
const islamicViewer = document.getElementById("islamicViewer");
const islamicFullscreenImage = document.getElementById(
  "islamicFullscreenImage",
);
const islamicFullscreenDate = document.getElementById("islamicFullscreenDate");

const islamicViewerClose = document.getElementById("islamicViewerClose");
const islamicViewerPrev = document.getElementById("islamicViewerPrev");
const islamicViewerNext = document.getElementById("islamicViewerNext");

let currentIslamicIndex = 0;

function openIslamicFullscreen(index) {
  currentIslamicIndex = index;
  updateIslamicFullscreen();

  islamicViewer.classList.add("show");
}

function updateIslamicFullscreen() {
  const image = islamicImages[currentIslamicIndex];

  islamicFullscreenImage.src = image.src;
  islamicFullscreenDate.textContent = image.date;
}

islamicViewerNext.addEventListener("click", () => {
  currentIslamicIndex = (currentIslamicIndex + 1) % islamicImages.length;

  updateIslamicFullscreen();
});

islamicViewerPrev.addEventListener("click", () => {
  currentIslamicIndex =
    (currentIslamicIndex - 1 + islamicImages.length) % islamicImages.length;

  updateIslamicFullscreen();
});

islamicViewerClose.addEventListener("click", closeIslamicFullscreen);

function closeIslamicFullscreen() {
  islamicViewer.classList.remove("show");
  islamicFullscreenImage.src = "";
}

islamicViewer.addEventListener("click", (event) => {
  if (event.target === islamicViewer) {
    closeIslamicFullscreen();
  }
});

document.addEventListener("keydown", (event) => {
  if (!islamicViewer.classList.contains("show")) return;

  if (event.key === "Escape") closeIslamicFullscreen();

  if (event.key === "ArrowRight") islamicViewerNext.click();

  if (event.key === "ArrowLeft") islamicViewerPrev.click();
});

/* ==============
================
     JS for islamic videos
     ====================
     ================== */

const videosObj = [
  {
    src: "islamic/video-01.mp4",
    date: "October 21, 2026",
  },
  {
    src: "islamic/video-02.mp4",
    date: "December 6, 2026",
  },
  {
    src: "islamic/video-03.mp4",
    date: "December 6, 2026",
  },
  {
    src: "islamic/video-04.mp4",
    date: "November 22, 2026",
  },
  {
    src: "islamic/video-05.mp4",
    date: "December 5, 2026",
  },
  {
    src: "islamic/video-06.mp4",
    date: "December 5, 2026",
  },
  {
    src: "islamic/video-07.mp4",
    date: "December 5, 2026",
  },
  {
    src: "islamic/video-08.mp4",
    date: "December 5, 2026",
  },
  {
    src: "islamic/video-09.mp4",
    date: "December 5, 2026",
  },
  {
    src: "islamic/video-10.mp4",
    date: "December 5, 2026",
  },
];

const islamicVideos = document.getElementById("islamicVideos");

videosObj.forEach((videos) => {
  const videosItem = document.createElement("div");
  videosItem.className = "islamic-video-item";

  videosItem.innerHTML = `
    <video controls playsinline preload="metadata">
      <source src="${videos.src}" type="video/mp4">
    </video>

    <p>${videos.date}</p>
  `;

  islamicVideos.appendChild(videosItem);
});

// stops the previous video when new video is played
const islamicAllVideos = islamicVideos.querySelectorAll("video");

islamicAllVideos.forEach((currentVideos) => {
  currentVideos.addEventListener("play", () => {
    islamicAllVideos.forEach((otherVideos) => {
      if (otherVideos !== currentVideos) {
        otherVideos.pause();
      }
    });
  });
});

const islamicVideoBackBtn = document.getElementById("islamicVideoBackBtn");
islamicVideoBackBtn.addEventListener("click", () => {
  islamicAllVideos.forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });
});

// heartssssssss

const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("span");

  heart.classList.add("heart");
  heart.innerHTML = "♥";

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = Math.random() * 20 + 12 + "px";
  heart.style.animationDuration = Math.random() * 5 + 5 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

// Create a new heart every 500 milliseconds
setInterval(createHeart, 500);
