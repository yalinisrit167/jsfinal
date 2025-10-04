const questionsBank = [
      { q: "How many squares are there in chess board? ", options: ["64", "46", "56", "66"], correct: "64" },
      { q: "What is the old name of queen?", options: ["Wazir", "Queen", "Bishop", "Pawn"], correct: "Wazir" },
      { q: "How many pieces are there in chess board ,at the start?", options: ["32", "16", "8", "33"], correct: "32" },
      { q: "How many white king are there in chess board?", options: ["1", "2", "3", "4"], correct: "1" },
      { q: "what is the old name of Pawn?", options: ["Soldier", "Wazir", "footer", "none"], correct: "Soldier" }
    ];

    let currentUser = {};

    function registerUser() {
      try {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const age = parseInt(document.getElementById("age").value.trim());

        if (!name || !email || isNaN(age)) throw "All fields are required!";
        if (age < 12) throw "Age must be 12 or above.";
        if (!email.includes("@"))  throw ("Invalid email! must contain '@'.");

        currentUser = { name, email, age };
        document.getElementById("registration").classList.add("hidden");
        document.getElementById("quizSection").classList.remove("hidden");

        loadQuiz();
      } catch (err) {
        document.getElementById("regError").innerText = err;
      }
    }

    function loadQuiz() {
      const quizForm = document.getElementById("quizForm");
      quizForm.innerHTML = "";

      const shuffled = questionsBank.sort(() => 0.5 - Math.random()).slice(0, 3);

      shuffled.forEach((q, i) => {
        const div = document.createElement("div");
        div.innerHTML = `<p>${i+1}. ${q.q}</p>`;
        q.options.forEach(opt => {
          div.innerHTML += `
            <label>
              <input type="radio" name="q${i}" value="${opt}"> ${opt}
            </label><br>`;
        });
        quizForm.appendChild(div);
      });

      currentUser.questions = shuffled;
    }

    function submitQuiz() {
  document.getElementById("quizMsg").innerText = "Calculating result...";

  new Promise((resolve) => {
    setTimeout(() => {
      let score = 0;
      let notAttempted = 0;
      let attempted = 0;

      currentUser.questions.forEach((q, i) => {
        const ans = document.querySelector(`input[name="q${i}"]:checked`);
        if (!ans) {
          notAttempted++;   
        } else {
          attempted++;      
          if (ans.value === q.correct) score++;
        }
      });

      const percentage = (score / currentUser.questions.length) * 100;

      let grade = "D";
      if (percentage >= 80) grade = "A";
      else if (percentage >= 60) grade = "B";
      else if (percentage >= 40) grade = "C";

      const result = {
        name: currentUser.name,
        email: currentUser.email,
        age: currentUser.age,
        score,
        attempted,
        notAttempted,
        percentage: percentage.toFixed(2) + "%",
        grade,
        timestamp: new Date().toLocaleString()
      };

      resolve(result);
    }, 2000);
  }).then(result => {
    document.getElementById("quizMsg").innerText = "";
    document.getElementById("quizSection").classList.add("hidden");
    document.getElementById("resultSection").classList.remove("hidden");

    document.getElementById("summary").innerText =
      `Score: ${result.score}, Attempted: ${result.attempted}, Not Attempted: ${result.notAttempted}, 
       Percentage: ${result.percentage}, Grade: ${result.grade}, Time: ${result.timestamp}`;

    document.getElementById("jsonOutput").innerText = JSON.stringify(result, null, 2);
  });
}
