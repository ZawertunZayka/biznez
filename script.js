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

// Symulowane klucze
const availableKeys = [
"MAT-KEY-0021-8968",
"MAT-KEY-0026-6148",
"MAT-KEY-0033-7069",
"MAT-KEY-0070-3720",
"MAT-KEY-0111-9670",
"MAT-KEY-0131-6632",
"MAT-KEY-0160-8566",
"MAT-KEY-0161-8030",
"MAT-KEY-0181-4447",
"MAT-KEY-0214-7165",
"MAT-KEY-0231-5354",
"MAT-KEY-0252-2224",
"MAT-KEY-0255-3679",
"MAT-KEY-0273-8226",
"MAT-KEY-0282-3350",
"MAT-KEY-0289-1784",
"MAT-KEY-0292-3647",
"MAT-KEY-0303-6288",
"MAT-KEY-0303-7679",
"MAT-KEY-0334-8860",
"MAT-KEY-0347-2290",
"MAT-KEY-0347-9156",
"MAT-KEY-0361-0032",
"MAT-KEY-0377-8307",
"MAT-KEY-0385-4583",
"MAT-KEY-0389-5889",
"MAT-KEY-0390-0958",
"MAT-KEY-0397-1543",
"MAT-KEY-0409-3232",
"MAT-KEY-0418-3082",
"MAT-KEY-0443-3644",
"MAT-KEY-0460-4504",
"MAT-KEY-0495-5083",
"MAT-KEY-0525-2974",
"MAT-KEY-0542-9998",
"MAT-KEY-0549-5752",
"MAT-KEY-0551-6551",
"MAT-KEY-0558-5750",
"MAT-KEY-0568-0419",
"MAT-KEY-0570-4716",
"MAT-KEY-0574-1772",
"MAT-KEY-0592-2648",
"MAT-KEY-0606-6978",
"MAT-KEY-0614-7226",
"MAT-KEY-0648-1686",
"MAT-KEY-0660-8404",
"MAT-KEY-0667-2776",
"MAT-KEY-0671-4384",
"MAT-KEY-0674-8170",
"MAT-KEY-0680-9630",
"MAT-KEY-0690-0786",
"MAT-KEY-0751-9837",
"MAT-KEY-0752-2322",
"MAT-KEY-0753-6851",
"MAT-KEY-0788-4004",
"MAT-KEY-0793-8013",
"MAT-KEY-0800-9048",
"MAT-KEY-0812-4910",
"MAT-KEY-0819-1150",
"MAT-KEY-0821-6909",
"MAT-KEY-0856-9772",
"MAT-KEY-0862-8300",
"MAT-KEY-0881-7750",
"MAT-KEY-0898-1413",
"MAT-KEY-0898-6041",
"MAT-KEY-0899-3950",
"MAT-KEY-0914-2508",
"MAT-KEY-0923-4401",
"MAT-KEY-0928-3412",
"MAT-KEY-0937-7230",
"MAT-KEY-0950-6311",
"MAT-KEY-0954-0408",
"MAT-KEY-0954-4459",
"MAT-KEY-0955-4506",
"MAT-KEY-0986-2815",
"MAT-KEY-0990-8068",
"MAT-KEY-1007-0737",
"MAT-KEY-1007-8142",
"MAT-KEY-1020-3238",
"MAT-KEY-1038-4561",
"MAT-KEY-1062-3837",
"MAT-KEY-1076-9590",
"MAT-KEY-1078-4700",
"MAT-KEY-1079-6382",
"MAT-KEY-1081-6652",
"MAT-KEY-1093-4268",
"MAT-KEY-1096-6638",
"MAT-KEY-1100-2818",
"MAT-KEY-1103-1518",
"MAT-KEY-1133-0078",
"MAT-KEY-1140-2342",
"MAT-KEY-1154-3041",
"MAT-KEY-1173-8932",
"MAT-KEY-1176-4457",
"MAT-KEY-1194-5333",
"MAT-KEY-1201-4925",
"MAT-KEY-1203-2131",
"MAT-KEY-1211-9963",
"MAT-KEY-1215-9872",
"MAT-KEY-1226-9377",
"MAT-KEY-1231-3250",
"MAT-KEY-1241-1147",
"MAT-KEY-1242-5577",
"MAT-KEY-1244-6352",
"MAT-KEY-1248-3922",
"MAT-KEY-1250-0926",
"MAT-KEY-1253-6360",
"MAT-KEY-1257-6691",
"MAT-KEY-1271-1956",
"MAT-KEY-1273-9000",
"MAT-KEY-1290-2849",
"MAT-KEY-1301-3848",
"MAT-KEY-1304-0512",
"MAT-KEY-1304-7221",
"MAT-KEY-1307-4516",
"MAT-KEY-1310-6445",
"MAT-KEY-1313-0403",
"MAT-KEY-1314-1087",
"MAT-KEY-1338-8974",
"MAT-KEY-1341-7093",
"MAT-KEY-1347-9068",
"MAT-KEY-1350-6055",
"MAT-KEY-1351-8248",
"MAT-KEY-1358-2620",
"MAT-KEY-1363-0141",
"MAT-KEY-1365-4023",
"MAT-KEY-1365-8078",
"MAT-KEY-1378-6880",
"MAT-KEY-1382-0734",
"MAT-KEY-1387-5816",
"MAT-KEY-1395-1478",
"MAT-KEY-1397-0117",
"MAT-KEY-1409-1267",
"MAT-KEY-1410-6399",
"MAT-KEY-1426-9989",
"MAT-KEY-1455-4400",
"MAT-KEY-1465-3550",
"MAT-KEY-1470-7145",
"MAT-KEY-1480-0048",
"MAT-KEY-1482-3821",
"MAT-KEY-1498-8843",
"MAT-KEY-1500-1199",
"MAT-KEY-1503-3361",
"MAT-KEY-1504-3511",
"MAT-KEY-1504-4734",
"MAT-KEY-1507-2997",
"MAT-KEY-1514-1165",
"MAT-KEY-1514-3711",
"MAT-KEY-1526-9004",
"MAT-KEY-1542-5489",
"MAT-KEY-1551-1409",
"MAT-KEY-1556-8515",
"MAT-KEY-1559-0196",
"MAT-KEY-1561-2349",
"MAT-KEY-1565-6253",
"MAT-KEY-1569-1142",
"MAT-KEY-1571-1412",
"MAT-KEY-1574-2360",
"MAT-KEY-1575-0428",
"MAT-KEY-1580-3001",
"MAT-KEY-1590-9034",
"MAT-KEY-1593-4490",
"MAT-KEY-1603-9705",
"MAT-KEY-1605-3360",
"MAT-KEY-1615-1157",
"MAT-KEY-1626-4271",
"MAT-KEY-1631-3958",
"MAT-KEY-1638-0384",
"MAT-KEY-1638-9190",
"MAT-KEY-1640-6969",
"MAT-KEY-1653-2808",
"MAT-KEY-1659-3539",
"MAT-KEY-1666-1622",
"MAT-KEY-1671-0655",
"MAT-KEY-1679-5612",
"MAT-KEY-1680-1730",
"MAT-KEY-1691-0274",
"MAT-KEY-1699-1148",
"MAT-KEY-1704-2406",
"MAT-KEY-1717-0082",
"MAT-KEY-1725-6762",
"MAT-KEY-1733-4519",
"MAT-KEY-1743-0405",
"MAT-KEY-1748-9354",
"MAT-KEY-1753-4412",
"MAT-KEY-1753-8170",
"MAT-KEY-1760-7782",
"MAT-KEY-1767-3440",
"MAT-KEY-1767-6858",
"MAT-KEY-1771-7808",
"MAT-KEY-1772-8665",
"MAT-KEY-1781-1030",
"MAT-KEY-1789-6669",
"MAT-KEY-1798-5444",
"MAT-KEY-1811-9751",
"MAT-KEY-1822-0105",
"MAT-KEY-1830-6635",
"MAT-KEY-1837-7878",
"MAT-KEY-1840-1848",
"MAT-KEY-1841-9140",
"MAT-KEY-1842-1364",
"MAT-KEY-1844-8823",
"MAT-KEY-1850-0948",
"MAT-KEY-1854-9083",
"MAT-KEY-1857-4471",
"MAT-KEY-1860-5178",
"MAT-KEY-1884-2263",
"MAT-KEY-1886-8341",
"MAT-KEY-1894-2098",
"MAT-KEY-1905-7713",
"MAT-KEY-1908-9867",
"MAT-KEY-1911-6611",
"MAT-KEY-1917-0314",
"MAT-KEY-1918-0111",
"MAT-KEY-1932-2786",
"MAT-KEY-1935-0140",
"MAT-KEY-1936-7870",
"MAT-KEY-1940-9538",
"MAT-KEY-1943-4455",
"MAT-KEY-1949-0340",
"MAT-KEY-1954-7618",
"MAT-KEY-1955-1948",
"MAT-KEY-1961-8815",
"MAT-KEY-1961-9425",
"MAT-KEY-1962-3829",
"MAT-KEY-1966-4708",
"MAT-KEY-1977-0946",
"MAT-KEY-1979-8524",
"MAT-KEY-1980-9100",
"MAT-KEY-1982-0318",
"MAT-KEY-1988-2757",
"MAT-KEY-1991-0237",
"MAT-KEY-1999-6572",
"MAT-KEY-2002-0962",
"MAT-KEY-2004-0360",
"MAT-KEY-2005-2778",
"MAT-KEY-2009-6230",
"MAT-KEY-2011-9112",
"MAT-KEY-2013-0305",
"MAT-KEY-2014-8354",
"MAT-KEY-2016-7102",
"MAT-KEY-2020-2915",
"MAT-KEY-2023-4666",
"MAT-KEY-2023-8883",
"MAT-KEY-2026-2075",
"MAT-KEY-2031-1723",
"MAT-KEY-2034-9865",
"MAT-KEY-2044-2222",
"MAT-KEY-2045-7747",
"MAT-KEY-2050-0787",
"MAT-KEY-2051-2201",
"MAT-KEY-2054-7282",
"MAT-KEY-2060-1197",
"MAT-KEY-2063-3036",
"MAT-KEY-2064-0921",
"MAT-KEY-2070-3312",
"MAT-KEY-2076-1304",
"MAT-KEY-2090-8822",
"MAT-KEY-2096-6679",
"MAT-KEY-2101-0209",
"MAT-KEY-2119-4494",
"MAT-KEY-2120-5954",
"MAT-KEY-2123-3144",
"MAT-KEY-2127-8247",
"MAT-KEY-2130-4421",
"MAT-KEY-2134-0835",
"MAT-KEY-2144-5703",
"MAT-KEY-2149-4471",
"MAT-KEY-2150-1442",
"MAT-KEY-2161-5621",
"MAT-KEY-2163-6010",
"MAT-KEY-2164-3269",
"MAT-KEY-2175-0412",
"MAT-KEY-2184-5870",
"MAT-KEY-2185-0604",
"MAT-KEY-2189-8833",
"MAT-KEY-2195-7634",
"MAT-KEY-2201-1430",
"MAT-KEY-2202-5933",
"MAT-KEY-2208-7836",
"MAT-KEY-2210-3355",
"MAT-KEY-2224-9164",
"MAT-KEY-2225-2301",
"MAT-KEY-2243-0871",
"MAT-KEY-2245-6821",
"MAT-KEY-2247-1008",
"MAT-KEY-2256-4154",
"MAT-KEY-2258-4430",
"MAT-KEY-2262-5560",
"MAT-KEY-2267-0003",
"MAT-KEY-2271-5164",
"MAT-KEY-2276-8814",
"MAT-KEY-2279-4802",
"MAT-KEY-2280-0889",
"MAT-KEY-2281-7308",
"MAT-KEY-2290-3549",
"MAT-KEY-2294-1361",
"MAT-KEY-2299-8084",
"MAT-KEY-2303-8008",
"MAT-KEY-2314-2242",
"MAT-KEY-2318-6606",
"MAT-KEY-2325-6715",
"MAT-KEY-2328-4491",
"MAT-KEY-2333-7195",
"MAT-KEY-2340-0993",
"MAT-KEY-2341-8927",
"MAT-KEY-2344-5574",
"MAT-KEY-2347-9501",
"MAT-KEY-2351-1184",
"MAT-KEY-2356-5521",
"MAT-KEY-2360-0059",
"MAT-KEY-2368-6914",
"MAT-KEY-2372-2124",
"MAT-KEY-2383-7129",
"MAT-KEY-2387-1108",
"MAT-KEY-2391-5514",
"MAT-KEY-2395-2248",
"MAT-KEY-2398-8875",
"MAT-KEY-2401-9157",
"MAT-KEY-2412-0091",
"MAT-KEY-2413-7200",
"MAT-KEY-2416-3354",
"MAT-KEY-2417-9101",
"MAT-KEY-2421-7732",
"MAT-KEY-2424-1125",
"MAT-KEY-2432-0095",
"MAT-KEY-2435-5170",
"MAT-KEY-2442-7108",
"MAT-KEY-2450-2662",
"MAT-KEY-2453-6691",
"MAT-KEY-2454-9917",
"MAT-KEY-2461-8234",
"MAT-KEY-2463-9031",
"MAT-KEY-2474-5505",
"MAT-KEY-2478-7448",
"MAT-KEY-2480-9202",
"MAT-KEY-2486-3011",
"MAT-KEY-2487-1190",
"MAT-KEY-2490-5509",
"MAT-KEY-2492-6611",
"MAT-KEY-2499-3939",
"MAT-KEY-2501-5568",
"MAT-KEY-2504-0023",
"MAT-KEY-2510-4151",
"MAT-KEY-2511-7766",
"MAT-KEY-2513-1641",
"MAT-KEY-2526-8015",
"MAT-KEY-2534-7100",
"MAT-KEY-2541-0022",
"MAT-KEY-2543-1105",
"MAT-KEY-2548-8804",
"MAT-KEY-2550-0142",
"MAT-KEY-2553-5510",
"MAT-KEY-2558-0324",
"MAT-KEY-2570-8870",
"MAT-KEY-2574-3351",
"MAT-KEY-2580-7768",
"MAT-KEY-2584-9055",
"MAT-KEY-2591-0019",
"MAT-KEY-2594-6680",
"MAT-KEY-2596-9113",
"MAT-KEY-2598-5581",
"MAT-KEY-2602-4371",
"MAT-KEY-2605-7733",
"MAT-KEY-2608-8803",
"MAT-KEY-2612-0099",
"MAT-KEY-2614-1120",
"MAT-KEY-2631-7751",
"MAT-KEY-2634-3199",
"MAT-KEY-2637-5580",
"MAT-KEY-2640-1773",
"MAT-KEY-2641-8861",
"MAT-KEY-2645-2205",
"MAT-KEY-2652-4200",
"MAT-KEY-2661-7433",
"MAT-KEY-2662-1280",
"MAT-KEY-2667-7070",
"MAT-KEY-2671-5548",
"MAT-KEY-2681-2962",
"MAT-KEY-2683-7355",
"MAT-KEY-2685-6624",
"MAT-KEY-2690-9108",
"MAT-KEY-2695-4413",
"MAT-KEY-2699-0302"
];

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

// Sprawdź czy użytkownik już ma klucz
function checkIfHasKey() {
  const visitorId = getSimpleFingerprint();
  const assignedKey = localStorage.getItem('assignedKey_' + visitorId);
  return !!assignedKey;
}

// Inicjalizacja
document.addEventListener('DOMContentLoaded', function() {
  const visitorId = getSimpleFingerprint();
  const attemptsKey = 'attempts_' + visitorId;
  attempts = parseInt(localStorage.getItem(attemptsKey) || '0');
  hasKey = checkIfHasKey();

  console.log('Visitor ID:', visitorId);
  console.log('Current attempts:', attempts);
  console.log('Has key:', hasKey);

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
  
  // Znajdź pierwszy dostępny klucz
  const usedKeys = JSON.parse(localStorage.getItem('usedKeys') || '{}');
  const availableKey = availableKeys.find(key => !usedKeys[key]);
  
  if (!availableKey) {
    console.log('No keys available');
    return { success: false, error: 'Brak dostępnych kluczy' };
  }
  
  // Przypisz klucz
  usedKeys[availableKey] = visitorId;
  localStorage.setItem('usedKeys', JSON.stringify(usedKeys));
  localStorage.setItem('assignedKey_' + visitorId, availableKey);
  
  // Ustaw flagę że użytkownik ma już klucz
  hasKey = true;
  
  console.log('New key assigned:', availableKey);
  return { success: true, key: availableKey };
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
      keyElem.innerHTML = `Symulowany klucz: <strong>KEY-${visitorId.substring(0, 8)}</strong>`;
      msgElem.textContent = '✅ Poprawna odpowiedź! (klucz tymczasowy)';
      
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
  
  console.log('=== STATYSTYKI ===');
  console.log('Visitor ID:', visitorId);
  console.log('Attempts:', localStorage.getItem(attemptsKey));
  console.log('Assigned key:', assignedKey);
  console.log('Has key:', hasKey);
  console.log('Used keys count:', Object.keys(usedKeys).length);
  console.log('Available keys:', availableKeys.length - Object.keys(usedKeys).length);
}

// Dodaj funkcje do globalnego scope dla debugowania
window.resetKeys = resetKeys;
window.showStats = showStats;