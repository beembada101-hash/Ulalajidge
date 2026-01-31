const TOTAL_QUESTIONS = 13;

const questionBank = [
  { q: "Team Nicki or Team Cardi?", a: ["Nicki", "Cardi", "I pretend to be neutral", "I don’t listen but I have opinions"] },
  { q: "Drake or Kendrick?", a: ["Drake", "Kendrick", "Depends on mood", "I lie about liking both"] },
  { q: "Pick a Beyoncé era.", a: ["Lemonade", "Renaissance", "Self-Titled", "I just know Single Ladies"] },
  { q: "How do you use Instagram?", a: ["Post & delete", "Lurk only", "Story spam", "Open → close → repeat"] },
  { q: "What do you do when left on read?", a: ["Move on", "Overthink", "Double text", "Pretend I don’t care"] },
  { q: "Pick your TikTok algorithm.", a: ["Therapy talk", "Memes only", "Hot takes", "Completely broken"] },
  { q: "Choose a coping mechanism.", a: ["Humor", "Avoidance", "Music", "It is what it is"] },
  { q: "Your toxic trait?", a: ["Romanticising struggle", "Procrastinating professionally", "Overexplaining", "Ghosting apps"] },
  { q: "How do you handle conflict?", a: ["Talk it out", "Avoid it", "Joke", "Explode internally"] },
  { q: "Pick a font personality.", a: ["Comic Sans", "Helvetica", "Times New Roman", "Default font"] },
  { q: "What time do you rethink life?", a: ["11pm", "2am", "4am", "All day"] },
  { q: "Your relationship with sleep?", a: ["Enemies", "Situationship", "Long distance", "Non-existent"] },
  { q: "Family WhatsApp groups?", a: ["Muted", "Archived", "Reply respectfully", "Left (chaos)"] },
  { q: "Be honest. Why are you here?", a: ["Bored", "Curious", "Avoiding something", "Someone sent it"] },
  { q: "Who would you send this to?", a: ["Best friend", "Someone worse than me", "No one", "I already did"] },
  { q: "Pick a sentence you say too much.", a: ["It’s fine", "I’ll do it tomorrow", "Bro trust me", "One last time"] }
];

const endings = [
  "Yeah… this explains a lot.",
  "You already knew this would happen.",
  "Send this to someone who would choose worse.",
  "We are not saying anything. You are."
];

let questions = [];
let index = 0;

const screens = {
  start: document.getElementById("start"),
  question: document.getElementById("question"),
  pause: document.getElementById("pause"),
  end: document.getElementById("end")
};

const qText = document.getElementById("qText");
const optionsDiv = document.getElementById("options");

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function show(screen) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[screen].classList.add("active");
}

function startTest() {
  questions = shuffle(questionBank).slice(0, TOTAL_QUESTIONS);
  index = 0;
  nextQuestion();
}

function nextQuestion() {
  if (index >= questions.length) {
    document.getElementById("endText").textContent = shuffle(endings)[0];
    show("end");
    return;
  }

  const q = questions[index];
  qText.textContent = q.q;
  optionsDiv.innerHTML = "";

  shuffle(q.a).forEach(ans => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.onclick = () => {
      index++;
      if (index === 7) show("pause");
      else nextQuestion();
    };
    optionsDiv.appendChild(btn);
  });

  show("question");
}

document.getElementById("startBtn").onclick = startTest;
document.getElementById("continueBtn").onclick = nextQuestion;
document.getElementById("restartBtn").onclick = () => show("start");