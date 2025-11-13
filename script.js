// script.js (fully local version)
const maxAttempts = 3;
let attempts = 0;
let currentProblem = null;
let currentAnswer = null;
let problems = [];
let selectedClass = null;
let hasKey = false;

const classSelectDiv = document.getElementById('classSelect');
const startBtn = document.getElementById('startBtn');
const classDropdown = document.getElementById('classDropdown');

const gameCard = document.getElementById('gameCard');
const problemElem = document.getElementById('problem');
const answerInput = document.getElementById('answer');
const submitBtn = document.getElementById('submitBtn');
const msgElem = document.getElementById('msg');
const attemptsLeftElem = document.getElementById('attemptsLeft');
const keyElem = document.getElementById('key');
const newProblemBtn = document.getElementById('newProblemBtn');
const backBtn = document.getElementById('backBtn');

// Wbudowane przykłady dla każdej klasy
const builtinProblems = {
  '1': [
    { problem: "2 + 3 =", answer: "5" },
    { problem: "5 - 1 =", answer: "4" },
    { problem: "3 × 2 =", answer: "6" },
    { problem: "8 ÷ 2 =", answer: "4" },
    { problem: "4 + 1 =", answer: "5" },
    { problem: "7 - 3 =", answer: "4" },
    { problem: "2 × 4 =", answer: "8" },
    { problem: "10 ÷ 5 =", answer: "2" },
    { problem: "6 + 2 =", answer: "8" },
    { problem: "9 - 4 =", answer: "5" }
  ],
  '2': [
    { problem: "10 + 15 =", answer: "25" },
    { problem: "20 - 8 =", answer: "12" },
    { problem: "4 × 5 =", answer: "20" },
    { problem: "18 ÷ 3 =", answer: "6" },
    { problem: "7 + 8 =", answer: "15" },
    { problem: "25 - 13 =", answer: "12" },
    { problem: "6 × 4 =", answer: "24" },
    { problem: "21 ÷ 7 =", answer: "3" },
    { problem: "14 + 16 =", answer: "30" },
    { problem: "30 - 12 =", answer: "18" }
  ],
  '3': [
    { problem: "12 × 3 =", answer: "36" },
    { problem: "45 ÷ 9 =", answer: "5" },
    { problem: "15 + 25 =", answer: "40" },
    { problem: "30 - 12 =", answer: "18" },
    { problem: "6 × 7 =", answer: "42" },
    { problem: "56 ÷ 8 =", answer: "7" },
    { problem: "23 + 17 =", answer: "40" },
    { problem: "45 - 18 =", answer: "27" },
    { problem: "9 × 8 =", answer: "72" },
    { problem: "81 ÷ 9 =", answer: "9" }
  ],
  '4': [
    { problem: "25 × 4 =", answer: "100" },
    { problem: "81 ÷ 9 =", answer: "9" },
    { problem: "36 + 47 =", answer: "83" },
    { problem: "95 - 38 =", answer: "57" },
    { problem: "8 × 12 =", answer: "96" },
    { problem: "144 ÷ 12 =", answer: "12" },
    { problem: "58 + 67 =", answer: "125" },
    { problem: "120 - 45 =", answer: "75" },
    { problem: "15 × 6 =", answer: "90" },
    { problem: "96 ÷ 8 =", answer: "12" }
  ],
  '5': [
    { problem: "125 ÷ 5 =", answer: "25" },
    { problem: "17 × 6 =", answer: "102" },
    { problem: "234 + 567 =", answer: "801" },
    { problem: "890 - 123 =", answer: "767" },
    { problem: "45 × 3 =", answer: "135" },
    { problem: "256 ÷ 8 =", answer: "32" },
    { problem: "378 + 429 =", answer: "807" },
    { problem: "950 - 275 =", answer: "675" },
    { problem: "24 × 15 =", answer: "360" },
    { problem: "625 ÷ 25 =", answer: "25" }
  ]
};

// Funkcja generująca unikalne klucze
function generateUniqueKeys(count) {
  const keys = new Set();
  
  while (keys.size < count) {
    const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase();
    const key = `KEY-${randomPart}`;
    keys.add(key);
  }
  
  return Array.from(keys);
}

// Generuj 1000 unikalnych kluczy
const availableKeys = generateUniqueKeys(1000);

// Prosty fingerprint
function getSimpleFingerprint() {
  const userAgent = navigator.userAgent;
  const language = navigator.language;
  const platform = navigator.platform;
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const simpleId = `${userAgent}-${language}-${platform}-${timezone}`;
  
  // Prosta funkcja hashująca
  let hash = 0;
  for (let i = 0; i < simpleId.length; i++) {
    const char = simpleId.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  return Math.abs(hash).toString(16).substring(0, 12);
}

// Inicjalizacja systemu kluczy
function initializeKeySystem() {
  if (!localStorage.getItem('usedKeys')) {
    localStorage.setItem('usedKeys', JSON.stringify({}));
  }
  if (!localStorage.getItem('availableKeysIndex')) {
    localStorage.setItem('availableKeysIndex', '0');
  }
}

// Sprawdź czy użytkownik już ma klucz
function checkIfHasKey() {
  const visitorId = getSimpleFingerprint();
  const assignedKey = localStorage.getItem('assignedKey_' + visitorId);
  return !!assignedKey;
}

// Pobierz następny dostępny klucz
function getNextAvailableKey() {
  const usedKeys = JSON.parse(localStorage.getItem('usedKeys') || '{}');
  let availableIndex = parseInt(localStorage.getItem('availableKeysIndex') || '0');
  
  // Szukamy następnego dostępnego klucza
  while (availableIndex < availableKeys.length) {
    const key = availableKeys[availableIndex];
    if (!usedKeys[key]) {
      return { key, index: availableIndex };
    }
    availableIndex++;
  }
  
  return null; // Brak dostępnych kluczy
}

// Inicjalizacja
document.addEventListener('DOMContentLoaded', function() {
  initializeKeySystem();
  
  const visitorId = getSimpleFingerprint();
  const attemptsKey = 'attempts_' + visitorId;
  attempts = parseInt(localStorage.getItem(attemptsKey) || '0');
  hasKey = checkIfHasKey();

  console.log('Visitor ID:', visitorId);
  console.log('Current attempts:', attempts);
  console.log('Has key:', hasKey);
  console.log('Total keys:', availableKeys.length);
  console.log('Used keys:', Object.keys(JSON.parse(localStorage.getItem('usedKeys') || '{}')).length);

  // Jeśli użytkownik już ma klucz, pokazujemy od razu ekran z kluczem
  if (hasKey) {
    showKeyScreen();
    return;
  }

  startBtn.addEventListener('click', () => {
    selectedClass = classDropdown.value;
    console.log('Selected class:', selectedClass);
    
    classSelectDiv.style.display = 'none';
    startGameForClass(selectedClass);
  });

  backBtn.addEventListener('click', () => {
    classSelectDiv.style.display = 'block';
    gameCard.classList.add('hidden');
    attempts = 0;
    updateAttemptsUI();
  });

  newProblemBtn.addEventListener('click', () => loadNewProblem());
  submitBtn.addEventListener('click', onSubmit);

  answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      onSubmit();
    }
  });
});

function showKeyScreen() {
  const visitorId = getSimpleFingerprint();
  const assignedKey = localStorage.getItem('assignedKey_' + visitorId);
  
  // Ukrywamy wybór klasy
  classSelectDiv.style.display = 'none';
  
  // Pokazujemy ekran gry ale zablokowany
  gameCard.classList.remove('hidden');
  
  // Ustawiamy specjalny ekran z kluczem
  problemElem.textContent = "🎉 Gratulacje!";
  problemElem.style.fontSize = "2.5rem";
  problemElem.style.color = "var(--success)";
  
  // Czyścimy input i przyciski
  answerInput.style.display = 'none';
  submitBtn.style.display = 'none';
  newProblemBtn.style.display = 'none';
  attemptsLeftElem.textContent = '';
  msgElem.textContent = 'Zdobyłeś już klucz! Zadania zostały zablokowane.';
  msgElem.style.color = 'var(--success)';
  
  // Pokazujemy klucz
  keyElem.innerHTML = `Twój klucz: <strong style="font-size: 1.8rem; color: var(--success);">${assignedKey}</strong>`;
  keyElem.style.fontSize = '1.4rem';
  keyElem.style.padding = '20px';
  keyElem.style.background = 'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0.1) 100%)';
  
  // Zmieniamy tekst przycisku powrotu
  backBtn.textContent = 'Zamknij';
}

function startGameForClass(classNum) {
  // Jeśli użytkownik już ma klucz, blokujemy grę
  if (hasKey) {
    showKeyScreen();
    return;
  }

  selectedClass = classNum;
  gameCard.classList.remove('hidden');

  const visitorId = getSimpleFingerprint();
  const attemptsKey = 'attempts_' + visitorId;
  attempts = parseInt(localStorage.getItem(attemptsKey) || '0');
  updateAttemptsUI();

  if (attempts >= maxAttempts) { 
    console.log('Game blocked - no attempts left');
    blockGame(); 
    return; 
  }

  console.log('Loading problems for class:', classNum);
  
  try {
    loadProblemsForClass(selectedClass);
    console.log('Problems loaded successfully, count:', problems.length);
    loadNewProblem();
  } catch (err) {
    console.error('Error loading problems:', err);
    problemElem.textContent = 'Błąd ładowania danych: ' + err.message;
    msgElem.textContent = 'Spróbuj odświeżyć stronę lub wybrać inną klasę.';
  }
}

function updateAttemptsUI() {
  const attemptsLeft = Math.max(0, maxAttempts - attempts);
  attemptsLeftElem.textContent = `Pozostało prób: ${attemptsLeft}`;
  console.log('Attempts updated:', attempts, 'Left:', attemptsLeft);
}

function blockGame() {
  problemElem.textContent = '❌ Nie masz już prób!';
  answerInput.style.display = 'none';
  submitBtn.style.display = 'none';
  newProblemBtn.style.display = 'none';
  attemptsLeftElem.textContent = 'Brak dostępnych prób';
  msgElem.textContent = 'Skontaktuj się z administratorem.';
  console.log('Game blocked - no attempts remaining');
}

function loadProblemsForClass(classNum) {
  console.log('Loading built-in problems for class:', classNum);
  
  problems = builtinProblems[classNum] || builtinProblems['1'];
  console.log('Loaded problems:', problems.length);
  
  if (problems.length === 0) {
    throw new Error('Brak przykładów dla wybranej klasy');
  }
}

function loadNewProblem() {
  // Jeśli użytkownik już ma klucz, blokujemy ładowanie nowych zadań
  if (hasKey) {
    showKeyScreen();
    return;
  }

  console.log('Loading new problem, attempts:', attempts);
  
  if (attempts >= maxAttempts) { 
    blockGame(); 
    return; 
  }
  
  if (!problems || problems.length === 0) {
    problemElem.textContent = 'Brak przykładów do rozwiązania.';
    msgElem.textContent = 'Wybierz inną klasę lub odśwież stronę.';
    console.error('No problems available');
    return;
  }
  
  const idx = Math.floor(Math.random() * problems.length);
  currentProblem = problems[idx].problem;
  currentAnswer = problems[idx].answer;
  
  console.log('Selected problem:', currentProblem, 'Answer:', currentAnswer);
  
  problemElem.textContent = currentProblem;
  problemElem.style.fontSize = "2rem";
  problemElem.style.color = "";
  msgElem.textContent = '';
  msgElem.style.color = '';
  keyElem.textContent = '';
  answerInput.value = '';
  answerInput.disabled = false;
  submitBtn.disabled = false;
  answerInput.style.display = 'block';
  submitBtn.style.display = 'block';
  newProblemBtn.style.display = 'block';
  updateAttemptsUI();
  answerInput.focus();
  
  console.log('New problem loaded successfully');
}

function claimKeyLocally(visitorId) {
  console.log('Claiming local key for visitor:', visitorId);
  
  // Sprawdź czy użytkownik już ma przypisany klucz
  const assignedKey = localStorage.getItem('assignedKey_' + visitorId);
  if (assignedKey) {
    console.log('Existing key found:', assignedKey);
    return { success: true, key: assignedKey };
  }
  
  // Pobierz następny dostępny klucz
  const nextKey = getNextAvailableKey();
  if (!nextKey) {
    console.log('No keys available');
    return { success: false, error: 'Brak dostępnych kluczy' };
  }
  
  const { key, index } = nextKey;
  
  // Oznacz klucz jako użyty
  const usedKeys = JSON.parse(localStorage.getItem('usedKeys') || '{}');
  usedKeys[key] = {
    visitorId: visitorId,
    timestamp: new Date().toISOString(),
    class: selectedClass
  };
  
  // Zaktualizuj index dostępnych kluczy
  localStorage.setItem('usedKeys', JSON.stringify(usedKeys));
  localStorage.setItem('availableKeysIndex', (index + 1).toString());
  
  // Przypisz klucz użytkownikowi
  localStorage.setItem('assignedKey_' + visitorId, key);
  
  // Ustaw flagę że użytkownik ma już klucz
  hasKey = true;
  
  console.log('New key assigned:', key, 'Index:', index);
  console.log('Remaining keys:', availableKeys.length - Object.keys(usedKeys).length);
  
  return { success: true, key: key };
}

async function onSubmit() {
  // Jeśli użytkownik już ma klucz, blokujemy wysyłanie odpowiedzi
  if (hasKey) {
    showKeyScreen();
    return;
  }

  const visitorId = getSimpleFingerprint();
  const attemptsKey = 'attempts_' + visitorId;
  
  console.log('Submit clicked, attempts:', attempts);
  
  if (attempts >= maxAttempts) { 
    blockGame(); 
    return; 
  }
  
  const userAns = answerInput.value.trim();
  console.log('User answer:', userAns, 'Expected:', currentAnswer);
  
  if (!userAns) { 
    msgElem.textContent = 'Wpisz odpowiedź.'; 
    msgElem.style.color = 'var(--warning)';
    return; 
  }

  if (userAns === currentAnswer) {
    console.log('Correct answer!');
    
    msgElem.style.color = 'var(--success)';
    msgElem.textContent = '✅ Poprawna odpowiedź! Generuję klucz...';
    
    const result = claimKeyLocally(visitorId);
    if (result.success) {
      // Pokazujemy ekran z kluczem i blokujemy dalsze zadania
      showKeyScreen();
      
      // Dodaj efekt wizualny sukcesu
      problemElem.style.animation = 'pulse 0.5s ease-in-out';
      setTimeout(() => {
        problemElem.style.animation = '';
      }, 500);
    } else {
      keyElem.innerHTML = `Brak dostępnych kluczy. Skontaktuj się z administratorem.`;
      msgElem.textContent = '✅ Poprawna odpowiedź!';
      
      setTimeout(() => {
        loadNewProblem();
      }, 3000);
    }
    
  } else {
    console.log('Wrong answer');
    attempts++;
    localStorage.setItem(attemptsKey, attempts);
    updateAttemptsUI();
    
    if (attempts >= maxAttempts) { 
      blockGame(); 
    } else {
      msgElem.style.color = 'var(--error)';
      msgElem.textContent = `❌ Niepoprawna odpowiedź! Pozostało prób: ${maxAttempts - attempts}`;
      
      // Pokazujemy poprawną odpowiedź
      const tempText = problemElem.textContent;
      problemElem.textContent = `${currentProblem} ${currentAnswer}`;
      problemElem.style.color = 'var(--success)';
      problemElem.style.animation = 'shake 0.5s ease-in-out';
      
      setTimeout(() => {
        loadNewProblem();
        problemElem.style.color = '';
        problemElem.style.animation = '';
      }, 2000);
    }
  }
}

// Funkcja resetująca klucze (do debugowania)
function resetKeys() {
  localStorage.removeItem('usedKeys');
  localStorage.removeItem('availableKeysIndex');
  for (let key in localStorage) {
    if (key.startsWith('assignedKey_')) {
      localStorage.removeItem(key);
    }
  }
  hasKey = false;
  console.log('All keys reset');
  window.location.reload();
}

// Funkcja pokazująca statystyki
function showStats() {
  const visitorId = getSimpleFingerprint();
  const attemptsKey = 'attempts_' + visitorId;
  const assignedKey = localStorage.getItem('assignedKey_' + visitorId);
  const usedKeys = JSON.parse(localStorage.getItem('usedKeys') || '{}');
  const availableIndex = parseInt(localStorage.getItem('availableKeysIndex') || '0');
  
  console.log('=== STATYSTYKI ===');
  console.log('Visitor ID:', visitorId);
  console.log('Attempts:', localStorage.getItem(attemptsKey));
  console.log('Assigned key:', assignedKey);
  console.log('Has key:', hasKey);
  console.log('Total keys:', availableKeys.length);
  console.log('Used keys count:', Object.keys(usedKeys).length);
  console.log('Available keys:', availableKeys.length - Object.keys(usedKeys).length);
  console.log('Next available index:', availableIndex);
  console.log('Used keys details:', usedKeys);
}

// Dodaj funkcje do globalnego scope dla debugowania
window.resetKeys = resetKeys;
window.showStats = showStats;
