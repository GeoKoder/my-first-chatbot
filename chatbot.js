import readline from "readline";

const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🤖 Hello! I am your first chatbot.");
console.log("Type 'exit' to leave.");

function chatbot() {
  r1.question("You: ", function (message) {
    const input = message.toLowerCase();
    // console.log(input)

    if (input === "hello" || input === "hi") {
      console.log("Bot: Hi there! How can I help you?");
    } else if (input.includes("service")) {
      console.log("Bot: We offer web development and styling services.");
    } else if (input.includes("joke")) {
      const jokes = [
        "Why do programmers hate nature? Too many bugs!",
        "Why did the developer go broke? Because he used up all his cache.",
        "Why was the JavaScript developer sad? Because he didn't know how to 'null' his feelings.",
      ];
      const randomJoke = jokes[Math.floor(Math.random() * jokes.length)]
      console.log("Bot: ", randomJoke);
    } else if (input === "exit") {
      console.log("Bot: Goodbye 👋");
      r1.close();
      return;
    } else {
      console.log("Bot: Sorry, I don't understand that yet.");
    }

    chatbot();
  });
}

chatbot();
