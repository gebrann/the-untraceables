// chapter 1
const plain1 = "THE EAGLE FLIES AT MIDNIGHT";
const secretShift = 17;
const slider = document.getElementById("caesar-slider");
const shiftVal = document.getElementById("shift-val");
const caesarOutput = document.getElementById("caesar-output");
const caesarStatus = document.getElementById("caesar-status");

function shiftText(str, amount) {
  return str.replace(/[A-Z]/g, (char) => {
    const code = char.charCodeAt(0) - 65;
    return String.fromCharCode(((code + amount) % 26 + 26) % 26 + 65);
  });
}

const encrypted1 = shiftText(plain1, secretShift);

function updateCaesar() {
  const val = parseInt(slider.value, 10);
  shiftVal.textContent = "+" + val;
  const attempt = shiftText(encrypted1, val);
  caesarOutput.textContent = attempt;

  if (attempt === plain1) {
    caesarStatus.textContent = "✓ CRACKED! Brute force took less than 5 seconds.";
    caesarStatus.classList.add("solved");
  } else {
    caesarStatus.textContent = "Status: Encrypted (Keep sliding to find readable English)";
    caesarStatus.classList.remove("solved");
  }
}

slider.addEventListener("input", updateCaesar);
updateCaesar();

// chapter 2
const plain2 = "EVEN WHEN EVERY LETTER IS SCRAMBLED AT RANDOM THE NATURAL RHYTHM OF ENGLISH REVEALS THE SECRET";
const subMap = {
  A: "Z", B: "M", C: "K", D: "P", E: "X", F: "J", G: "W", H: "L",
  I: "V", J: "B", K: "N", L: "R", M: "F", N: "D", O: "G", P: "C",
  Q: "Y", R: "S", S: "H", T: "Q", U: "O", V: "U", W: "A", X: "I",
  Y: "T", Z: "E"
};

const cipher2 = plain2.replace(/[A-Z]/g, (c) => subMap[c]);
const freqChart = document.getElementById("freq-chart");
const swapInputs = document.getElementById("swap-inputs");
const freqOutput = document.getElementById("freq-output");
const freqStatus = document.getElementById("freq-status");

const counts = {};
for (const char of cipher2) {
  if (char >= "A" && char <= "Z") {
    counts[char] = (counts[char] || 0) + 1;
  }
}

const maxCount = Math.max(...Object.values(counts));
const sortedLetters = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

sortedLetters.forEach((letter) => {
  const col = document.createElement("div");
  col.className = "bar-col";

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.style.height = ((counts[letter] / maxCount) * 80) + "px";

  const label = document.createElement("span");
  label.className = "bar-label";
  label.textContent = letter;

  col.appendChild(bar);
  col.appendChild(label);
  freqChart.appendChild(col);
});

const topSix = sortedLetters.slice(0, 6);
const userGuesses = {};

topSix.forEach((cipherChar) => {
  const wrap = document.createElement("div");
  wrap.className = "swap-item";

  const lbl = document.createElement("span");
  lbl.textContent = cipherChar + " →";

  const inp = document.createElement("input");
  inp.maxLength = 1;
  inp.placeholder = "?";
  inp.addEventListener("input", (e) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z]/g, "");
    e.target.value = val;
    userGuesses[cipherChar] = val;
    renderFreqText();
  });

  wrap.appendChild(lbl);
  wrap.appendChild(inp);
  swapInputs.appendChild(wrap);
});

function renderFreqText() {
  let decoded = "";

  for (const ch of cipher2) {
    if (userGuesses[ch]) {
      decoded += userGuesses[ch];
    } else {
      decoded += ch === " " ? " " : "·";
    }
  }

  if (userGuesses["X"] === "E" && userGuesses["Q"] === "T" && userGuesses["L"] === "H") {
    freqStatus.textContent = "✓ BINGO! Just 3 frequent letters unlock the structure of the entire message.";
    freqStatus.classList.add("solved");
  } else {
    freqStatus.textContent = "Hint: X appears 15 times (E), Q appears 8 times (T), L appears 6 times (H).";
    freqStatus.classList.remove("solved");
  }

  freqOutput.textContent = decoded;
}

renderFreqText();

// chgapter 3
const baseRGB = new Array(255, 220, 60);
const aliceInput = document.getElementById("alice-secret");
const bobInput = document.getElementById("bob-secret");

function hexToRgb(hex) {
  const num = parseInt(hex.slice(1), 16);
  return new Array((num >> 16) & 255, (num >> 8) & 255, num & 255);
}

function mixColors() {
  const colors = Array.from(arguments);
  const total = colors.length;
  let r = 0, g = 0, b = 0;

  colors.forEach((c) => {
    r += c.at(0);
    g += c.at(1);
    b += c.at(2);
  });

  return "rgb(" + Math.round(r / total) + ", " + Math.round(g / total) + ", " + Math.round(b / total) + ")";
}

function updateColors() {
  const aliceRGB = hexToRgb(aliceInput.value);
  const bobRGB = hexToRgb(bobInput.value);

  document.getElementById("alice-public-swatch").style.background = mixColors(baseRGB, aliceRGB);
  document.getElementById("bob-public-swatch").style.background = mixColors(baseRGB, bobRGB);

  const shared = mixColors(baseRGB, aliceRGB, bobRGB);
  document.getElementById("shared-alice").style.background = shared;
  document.getElementById("shared-bob").style.background = shared;
}

aliceInput.addEventListener("input", updateColors);
bobInput.addEventListener("input", updateColors);
updateColors();

// chapetr 4
const labInput = document.getElementById("lab-input");
const labSlider = document.getElementById("lab-slider");
const labShiftVal = document.getElementById("lab-shift-val");
const labOutput = document.getElementById("lab-output");
const labCrackBtn = document.getElementById("lab-crack-btn");
const labCrackList = document.getElementById("lab-crack-list");

function shiftBothCases(str, amount) {
  return str.replace(/[a-zA-Z]/g, (char) => {
    const base = char <= "Z" ? 65 : 97;
    const code = char.charCodeAt(0) - base;
    return String.fromCharCode(((code + amount) % 26 + 26) % 26 + base);
  });
}

function updateLab() {
  const val = parseInt(labSlider.value, 10);
  labShiftVal.textContent = "+" + val;
  const raw = labInput.value;

  if (!raw.trim()) {
    labOutput.textContent = "Type something above to see it encrypted...";
    labCrackList.hidden = true;
    return;
  }

  labOutput.textContent = shiftBothCases(raw, val);
}

labCrackBtn.addEventListener("click", () => {
  const raw = labInput.value.trim();
  if (!raw) return;

  labCrackList.innerHTML = "";
  labCrackList.hidden = false;

  for (let i = 0; i < 26; i++) {
    const item = document.createElement("div");
    item.className = "crack-item";
    item.innerHTML = "<strong>Shift +" + i + ":</strong> " + shiftBothCases(raw, i);
    labCrackList.appendChild(item);
  }
});

labInput.addEventListener("input", updateLab);
labSlider.addEventListener("input", updateLab);
