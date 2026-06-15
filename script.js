/* ================= 🔊 SPEECH FUNCTION ================= */
function speak(text) {
    if (!text) return;

    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();

        const utter = new SpeechSynthesisUtterance(text);
        utter.pitch = 1.3;
        utter.rate = 0.9;
        utter.lang = "en-US";

        window.speechSynthesis.speak(utter);
    }
}

/* ================= ⭐ STAR SYSTEM ================= */
let stars = 0;

function updateStars() {
    const box = document.getElementById("starBox");
    if (box) box.innerText = "⭐ Stars: " + stars;
}

/* ================= 🌙 DARK MODE ================= */
function toggleDarkMode(){
    document.body.classList.toggle("dark");
}

/* ================= 🔐 LOGIN PAGE ================= */
function showLogin(){
    const c = document.getElementById("content");

    c.innerHTML = `
        <div class="login-box">
            <h1>🎓 Little Genius World</h1>
            <p>Login to start learning</p>

            <input id="loginEmail" type="email" placeholder="Enter your email">
            <input id="loginPassword" type="password" placeholder="Enter password">

            <button onclick="loginUser()">Login</button>
            <button onclick="showRegister()">Register</button>

            <p id="loginMsg"></p>
        </div>
    `;

    speak("Please login");
}

function loginUser(){
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const msg = document.getElementById("loginMsg");

    if(email === "" || password === ""){
        msg.innerText = "Please enter email and password";
        speak("Please enter email and password");
        return;
    }

    auth.signInWithEmailAndPassword(email, password)
        .then(() => {
            goHome();
        })
        .catch(() => {
            msg.innerText = "User not registered or password is wrong";
            speak("Please register first");
        });
}

/* ================= 📝 REGISTER PAGE ================= */
function showRegister(){
    const c = document.getElementById("content");

    c.innerHTML = `
        <div class="login-box">
            <h1>📝 Register</h1>
            <p>Create your account</p>

            <input id="regEmail" type="email" placeholder="Enter your email">
            <input id="regPassword" type="password" placeholder="Create password">
            <input id="regConfirmPassword" type="password" placeholder="Confirm password">

            <button onclick="registerUser()">Register</button>
            <button onclick="showLogin()">Back to Login</button>

            <p id="registerMsg"></p>
        </div>
    `;

    speak("Register your account");
}

function registerUser(){
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const confirmPassword = document.getElementById("regConfirmPassword").value.trim();
    const msg = document.getElementById("registerMsg");

    if(email === "" || password === "" || confirmPassword === ""){
        msg.innerText = "Please fill all details";
        speak("Please fill all details");
        return;
    }

    if(password !== confirmPassword){
        msg.innerText = "Passwords do not match";
        speak("Passwords do not match");
        return;
    }

   auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
        const user = userCredential.user;

        return db.collection("users").doc(user.uid).set({
            email: email,
            stars: 0,
            score: 0,
            createdAt: new Date()
        });
    })
    .then(() => {
        msg.innerText = "Registration successful. Please login.";
        speak("Registration successful");
        setTimeout(showLogin, 1500);
    })
    .catch((error) => {
        msg.innerText = error.message;
    });

}


/* ================= 🏠 HOME ================= */
function goHome(){
    const c = document.getElementById("content");

    c.innerHTML = `
        <h1>🎓 Little Genius World</h1>

        <div id="starBox" style="text-align:center;font-size:20px;">
            ⭐ Stars: ${stars}
        </div>

        <p>Choose a section:</p>

        <div class="menu-container">
            <button onclick="showSection('alphabets')">🔤 Alphabets</button>
            <button onclick="showSection('numbers')">🔢 Numbers</button>
            <button onclick="showSection('colors')">🎨 Colors</button>
            <button onclick="showSection('ball')">⚽ Catch Ball</button>
            <button onclick="showSection('puzzle')">🧩 Puzzle</button>
            <button onclick="showSection('test')">📝 Test</button>
            <button onclick="toggleDarkMode()">🌙 Dark Mode</button>
            <button onclick="showLogin()">🚪 Logout</button>
        </div>
    `;

    speak("Welcome Home");
}


/* ================= 📂 SHOW SECTIONS ================= */
function showSection(section){
    const c = document.getElementById("content");
    const homeBtn = `<button onclick="goHome()">🏠 Home</button>`;

    /* ---------------- Alphabets ---------------- */
    if(section==="alphabets"){
        const data = [
          ["A","Apple","🍎"], ["B","Ball","⚽"], ["C","Cat","🐱"], ["D","Dog","🐶"],
          ["E","Elephant","🐘"], ["F","Fish","🐟"], ["G","Grapes","🍇"], ["H","Hat","🎩"],
          ["I","Ice Cream","🍦"], ["J","Jug","🫗"], ["K","Kite","🪁"], ["L","Lion","🦁"],
          ["M","Monkey","🐵"], ["N","Nest","🪺"], ["O","Orange","🍊"], ["P","Parrot","🦜"],
          ["Q","Queen","👑"], ["R","Rabbit","🐰"], ["S","Sun","☀️"], ["T","Tiger","🐯"],
          ["U","Umbrella","☂️"], ["V","Van","🚐"], ["W","Watch","⌚"], ["X","Xylophone","🎼"],
          ["Y","Yak","🐂"], ["Z","Zebra","🦓"]
        ];

        let html = homeBtn + "<h2>Alphabets</h2><div class='grid'>";

        data.forEach(d=>{
            html += `
            <div class="card" onclick="speak('${d[0]} for ${d[1]}')">
                <div style="font-size:40px">${d[2]}</div>
                <h3>${d[0]}</h3>
                <p>${d[1]}</p>
            </div>`;
        });

        html += "</div>";
        c.innerHTML = html;
    }

    /* ---------------- Numbers ---------------- */
else if(section==="numbers"){
    const numbers = [
        {word: "One", digit: 1},
        {word: "Two", digit: 2},
        {word: "Three", digit: 3},
        {word: "Four", digit: 4},
        {word: "Five", digit: 5},
        {word: "Six", digit: 6},
        {word: "Seven", digit: 7},
        {word: "Eight", digit: 8},
        {word: "Nine", digit: 9},
        {word: "Ten", digit: 10}
    ];

    let html = homeBtn + "<h2>Numbers</h2><div class='grid'>";

    numbers.forEach(num => {
        html += `
        <div class="card" onclick="speak('${num.word} ${num.digit}')">
            <h2>${num.word}</h2>
            <h3>${num.digit}</h3>
        </div>`;
    });

    html += "</div>";
    c.innerHTML = html;
}


    /* ---------------- Colors ---------------- */
    else if(section==="colors"){
        const colors = [
            {name:"Red",emoji:"🟥"},
            {name:"Blue",emoji:"🟦"},
            {name:"Green",emoji:"🟩"},
            {name:"Yellow",emoji:"🟨"},
            {name:"Orange",emoji:"🟧"},
            {name:"Purple",emoji:"🟪"}
        ];

        const colorMap = {
            Red: "red",
            Blue: "blue",
            Green: "green",
            Yellow: "gold",
            Orange: "orange",
            Purple: "purple"
        };

        let html = homeBtn + "<h2>Colors</h2><div class='grid'>";

        colors.forEach(c1=>{
            html += `
            <div class="card" onclick="speak('${c1.name}')">
                <div style="font-size:50px">${c1.emoji}</div>
                <p style="color:${colorMap[c1.name]}">${c1.name}</p>
            </div>`;
        });

        html += "</div>";
        c.innerHTML = html;
    }

    /* ---------------- Ball Game ---------------- */
    else if(section==="ball"){
        c.innerHTML = homeBtn + `
        <h2>🎯 Catch the Ball</h2>
        <div id="ballArea">
            <div id="ball"></div>
        </div>
        <p id="score">Score: 0</p>`;

        startBall();
    }

    /* ---------------- Puzzle Game ---------------- */
    else if(section==="puzzle"){
        let type = Math.random() > 0.5 ? "number" : "alphabet";

        let correct = type === "number"
            ? ["1","2","3","4"]
            : ["A","B","C","D"];

        let items = [...correct].sort(() => Math.random() - 0.5);

        window.selectedPuzzle = [];

        let html = homeBtn + `
            <h2>🧩 Arrange the Puzzle in ascending order</h2>
            <p>Click in correct order</p>

            <h3>${type === "number" ? "1 to 4" : "A to D"}</h3>

            <div class="grid">
        `;

        items.forEach(val=>{
            html += `
            <div class="card" onclick="selectPuzzle('${val}')">
                <h2>${val}</h2>
            </div>`;
        });

        html += `
            </div>

            <h3 id="selected">Selected:</h3>

            <button onclick="checkOrder('${correct.join(",")}')">
                ✔ Check Answer
            </button>

            <p id="puzzleMsg"></p>
        `;

        c.innerHTML = html;
    }

    /* ---------------- Test ---------------- */
    else if(section==="test"){
        c.innerHTML = homeBtn + `
        <h2>📝 Test</h2>

        <button onclick="startTest('alphabet')">Alphabets</button>
        <button onclick="startTest('number')">Numbers</button>
        <button onclick="startTest('color')">Colors</button>

        <div id="testArea"></div>`;
    }
}

/* ================= 🧩 PUZZLE ================= */
function selectPuzzle(val){
    window.selectedPuzzle.push(val);

    document.getElementById("selected").innerText =
        "Selected: " + window.selectedPuzzle.join(" - ");
}

function checkOrder(correctStr){
    let correct = correctStr.split(",");
    let msg = document.getElementById("puzzleMsg");

    if(window.selectedPuzzle.join(",") === correct.join(",")){
        stars++;
        updateStars();
        msg.innerText = "🎉 Correct!";
        speak("Correct");
    } else {
        msg.innerText = "❌ Wrong!";
        speak("Try again");
    }

    window.selectedPuzzle = [];
}

/* ================= 📝 TEST SYSTEM ================= */
let testIndex = 0;
let testScore = 0;
let currentTest = [];

function startTest(type){
    testIndex = 0;
    testScore = 0;

    if(type === "alphabet"){
        currentTest = [
            {q:"A for", a:"Apple"},
            {q:"B for", a:"Ball"},
            {q:"C for", a:"Cat"}
        ];
    }

    else if(type === "number"){
        currentTest = [
            {q:"1 in words", a:"One"},
            {q:"2 in words", a:"Two"},
            {q:"3 in words", a:"Three"}
        ];
    }

    else if(type === "color"){
        currentTest = [
            {q:"Name of the color🟥", a:"Red"},
            {q:"Name of the color🟦", a:"Blue"},
            {q:"Name of the color🟩", a:"Green"}
        ];
    }

    showTest();
}

function showTest(){
    const c = document.getElementById("testArea");

    if(testIndex >= currentTest.length){
        c.innerHTML = `
            <h3>🎉 Completed</h3>
            <p>Score: ${testScore}</p>
        `;

        stars += testScore;
        updateStars();
        speak("Test completed");
        return;
    }

    let q = currentTest[testIndex];

    c.innerHTML = `
        <p>What is: <b>${q.q}</b> ?</p>
        <input id="testAns">
        <button onclick="checkTestAnswer()">Submit</button>
    `;

    speak("Answer");
}

function checkTestAnswer(){
    let ans = document.getElementById("testAns").value;
    let correct = currentTest[testIndex].a;

    if(ans.toLowerCase() === correct.toLowerCase()){
        testScore++;
        speak("Correct");
    } else {
        speak("Wrong");
    }

    testIndex++;
    showTest();
}

/* ================= ⚽ BALL GAME ================= */
let ballInterval, ballScore = 0;

function startBall(){
    clearInterval(ballInterval);
    ballScore = 0;

    let ball = document.getElementById("ball");

    ball.onclick = function(){
        ballScore++;
        stars++;
        updateStars();

        document.getElementById("score").innerText = "Score: " + ballScore;

        speak("Great");
    };

    ballInterval = setInterval(moveBall, 700);
}

function moveBall(){
    let area = document.getElementById("ballArea");
    let ball = document.getElementById("ball");

    let x = Math.random() * (area.clientWidth - 60);
    let y = Math.random() * (area.clientHeight - 60);

    ball.style.left = x + "px";
    ball.style.top = y + "px";
}
