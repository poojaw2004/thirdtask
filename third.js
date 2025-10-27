function checkAnswer(answer) {
      const result = document.getElementById('quiz-result');
      if (answer === 'b') {
        result.textContent = "✅ Correct! CSS means Cascading Style Sheets.";
        result.style.color = "green";
      }
      else {
        result.textContent = "❌ Wrong Answer! Try again.";
        result.style.color = "red";
      }
    }

    // ---------- Fetch API Function ----------
    async function getJoke() {
      const jokeDisplay = document.getElementById('joke');
      jokeDisplay.textContent = "Loading joke...";
      try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        jokeDisplay.textContent = {}
      }
      catch (error) 
      {
        jokeDisplay.textContent = "❌ Failed to fetch joke. Please try again later.";
      }
    }