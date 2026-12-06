// Array of questions and answers
var questions = [
  "What is the capital of France?",
  "Which planet is known as the Red Planet?",
  "What is 5 + 7?",
  "Who is President of Russia?",
  "Which language is used for web development?"
];

var answers = [
  "paris",
  "mars",
  "12",
  "vladimir putin",
  "javascript"
];

var index = 0;
var score = 0;

// Show the first question when the page loads
document.getElementById("question").innerHTML = questions[index];

function checkAnswer() {
  var userAns = document.getElementById("answer").value;
  userAns = userAns.toLowerCase().trim();

  // Check if the answer is right or wrong
  if (userAns == answers[index]) {
    document.getElementById("result").innerHTML = "Correct!";
    score = score + 1;
  } else {
    document.getElementById("result").innerHTML = "Wrong! Correct answer: " + answers[index];
  }

  // Move to the next question
  index = index + 1;
  document.getElementById("answer").value = "";

  if (index < questions.length) {
    document.getElementById("question").innerHTML = questions[index];
  } else {
    document.getElementById("question").innerHTML = "Quiz Finished!";
    document.getElementById("answer").style.display = "none";
    document.getElementById("btn").style.display = "none";
    document.getElementById("score").innerHTML = "Your Score: " + score + " out of " + questions.length;
  }
}