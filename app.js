const prompts = [
  {
    type: "Email",
    text: "'You've won a free crypto wallet!' from unknown.sender@offer-now.biz",
    hint: "Unexpected prize + suspicious domain.",
    isJunk: true,
  },
  {
    type: "Photo",
    text: "Screenshot named IMG_003899 from two years ago",
    hint: "Duplicate screenshot with no ongoing use.",
    isJunk: true,
  },
  {
    type: "Document",
    text: "Tax return PDF for last year",
    hint: "Important legal/financial record.",
    isJunk: false,
  },
  {
    type: "Message",
    text: "Reminder from your dentist for tomorrow at 10:00 AM",
    hint: "Timely and relevant communication.",
    isJunk: false,
  },
  {
    type: "Download",
    text: "installer-final-v7(1)-new-USETHIS.exe",
    hint: "Unclear source and duplicate naming pattern.",
    isJunk: true,
  },
  {
    type: "Note",
    text: "Weekly grocery list you still use",
    hint: "Active note tied to real routine.",
    isJunk: false,
  },
];

const state = {
  index: 0,
  score: 0,
  answered: [],
};

const counterEl = document.getElementById("counter");
const scoreEl = document.getElementById("score");
const itemTypeEl = document.getElementById("itemType");
const itemTextEl = document.getElementById("itemText");
const itemHintEl = document.getElementById("itemHint");
const feedbackEl = document.getElementById("feedback");
const summaryEl = document.getElementById("summary");
const restartBtn = document.getElementById("restartBtn");
const junkBtn = document.getElementById("junkBtn");
const noJunkBtn = document.getElementById("noJunkBtn");

function renderPrompt() {
  const prompt = prompts[state.index];

  if (!prompt) {
    finishRound();
    return;
  }

  counterEl.textContent = `${state.index + 1}/${prompts.length}`;
  scoreEl.textContent = state.score;

  itemTypeEl.textContent = prompt.type;
  itemTextEl.textContent = prompt.text;
  itemHintEl.textContent = prompt.hint;
  feedbackEl.textContent = "";
}

function classify(asJunk) {
  const prompt = prompts[state.index];
  if (!prompt) {
    return;
  }

  const correct = prompt.isJunk === asJunk;
  if (correct) {
    state.score += 1;
    feedbackEl.textContent = "✅ Nice call. That classification is correct.";
    feedbackEl.className = "mt-4 min-h-6 text-sm font-semibold text-keep-700";
  } else {
    feedbackEl.textContent = "❌ Not quite. Try to spot the usefulness and source quality.";
    feedbackEl.className = "mt-4 min-h-6 text-sm font-semibold text-junk-700";
  }

  state.answered.push({
    ...prompt,
    pickedJunk: asJunk,
    correct,
  });

  state.index += 1;
  setTimeout(renderPrompt, 700);
}

function finishRound() {
  itemTypeEl.textContent = "Round complete";
  itemTextEl.textContent = "You reviewed every item.";
  itemHintEl.textContent = "Check your summary below, then replay if you want.";
  counterEl.textContent = `${prompts.length}/${prompts.length}`;
  scoreEl.textContent = state.score;

  junkBtn.disabled = true;
  noJunkBtn.disabled = true;
  junkBtn.classList.add("opacity-50", "cursor-not-allowed");
  noJunkBtn.classList.add("opacity-50", "cursor-not-allowed");

  summaryEl.innerHTML = "";
  state.answered.forEach((entry) => {
    const li = document.createElement("li");
    const picked = entry.pickedJunk ? "Junk" : "No Junk";
    const expected = entry.isJunk ? "Junk" : "No Junk";
    li.textContent = `${entry.type}: You picked ${picked}. Expected ${expected}.`;
    li.className = entry.correct ? "text-keep-700" : "text-junk-700";
    summaryEl.appendChild(li);
  });

  feedbackEl.textContent = `Final Score: ${state.score}/${prompts.length}`;
  feedbackEl.className = "mt-4 min-h-6 text-sm font-bold text-slate-900";
  restartBtn.classList.remove("hidden");
}

function restart() {
  state.index = 0;
  state.score = 0;
  state.answered = [];

  junkBtn.disabled = false;
  noJunkBtn.disabled = false;
  junkBtn.classList.remove("opacity-50", "cursor-not-allowed");
  noJunkBtn.classList.remove("opacity-50", "cursor-not-allowed");

  summaryEl.innerHTML = "";
  restartBtn.classList.add("hidden");
  feedbackEl.className = "mt-4 min-h-6 text-sm font-semibold";

  renderPrompt();
}

junkBtn.addEventListener("click", () => classify(true));
noJunkBtn.addEventListener("click", () => classify(false));
restartBtn.addEventListener("click", restart);

renderPrompt();
