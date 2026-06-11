function sendMessage() {
  let input = document.getElementById("userInput");
  let chatBox = document.getElementById("chatBox");

  let userText = input.value;
  if (userText === "") return;

  // User message
  let userDiv = document.createElement("div");
  userDiv.className = "user";
  userDiv.innerText = userText;
  chatBox.appendChild(userDiv);

  // Simple AI responses (rule-based mini AI)
  let botReply = "";

  if (userText.toLowerCase().includes("html")) {
    botReply = "HTML is the structure of a webpage using tags like <div>, <p>, <h1>.";
  } 
  else if (userText.toLowerCase().includes("css")) {
    botReply = "CSS is used to style websites like colors, layout, and design.";
  } 
  else if (userText.toLowerCase().includes("javascript")) {
    botReply = "JavaScript makes websites interactive and dynamic.";
  } 
  else if (userText.toLowerCase().includes("dsa")) {
    botReply = "DSA means Data Structures and Algorithms. It helps in problem solving.";
  } 
  else {
    botReply = "I'm still learning 🤖 but I can help with HTML, CSS, JS, and DSA!";
  }

  let botDiv = document.createElement("div");
  botDiv.className = "bot";
  botDiv.innerText = botReply;
  chatBox.appendChild(botDiv);

  input.value = "";

  chatBox.scrollTop = chatBox.scrollHeight;
}