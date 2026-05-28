// Remove unused server-side require; this is browser code
const chatBox = document.getElementById("chat-box");
const userInput=document.getElementById("user-input");
const sendBtn=document.getElementById("send-btn");


function addMessage(message, className) {
const msgDiv = document.createElement("div");
msgDiv.classList.add("message", className);
msgDiv.textContent = message;
chatBox.appendChild(msgDiv);
chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping() {
const typingDiv = document.createElement("div");
typingDiv.classList.add("message", "bot-message");
typingDiv.textContent = "AI is typing...";
chatBox.appendChild(typingDiv);
chatBox.scrollTop = chatBox.scrollHeight;
return typingDiv
}
/*async function getBotReply(userMessage) {
  const apikey = "YOUR_API_KEY_HERES";

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apikey}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: userMessage }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      return `Error: ${response.status}`;
    }

    const data = await response.json();

    return data.candidates[0].content.parts[0].text;

  } catch (err) {
    return "Error contacting API";
  }
}
*/

async function getBotReply(userMessage){

userMessage = userMessage.toLowerCase();

if(userMessage.includes("hello") || userMessage.includes("hi")){

return "Hello 👋 Welcome to NALCO Vehicle Parking Management System.";

}

else if(userMessage.includes("parking")){

return "Our smart parking system helps manage vehicle entry, exit, slot allocation, and monitoring.";

}

else if(userMessage.includes("project")){

return "This project is developed using HTML, CSS, JavaScript, and AI chatbot integration.";

}

else if(userMessage.includes("technology")){

return "Technologies used are HTML, CSS, JavaScript, LocalStorage, and Gemini AI API.";

}

else if(userMessage.includes("team")){

return "This project was developed as an academic and internship project.";

}

else if(userMessage.includes("bye")){

return "Thank you for visiting 😊";

}

else{

return "Sorry, I am still learning. Please ask another question.";

}
}
sendBtn.onclick=async ()=>{
  const message=userInput.value.trim();
  if (message === "") return;
addMessage(message, "user-message");
userInput.value = "";

const typingDiv = showTyping();

const botReply = await getBotReply(message);
typingDiv.remove();

addMessage(botReply, "bot-message");

localStorage.setItem("chatHistory", chatBox.innerHTML);
}


userInput.addEventListener("keypress", (e) => {
if (e.key === "Enter") sendBtn.click();
})

