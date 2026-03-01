// script.js

// AI Booking Chatbot and Interactive Features

// This function initializes the chatbot
function initChatbot() {
    const chatbotContainer = document.getElementById('chatbot');
    chatbotContainer.innerHTML = '<p>Welcome to the Barbershop! How can I assist you today?</p>';
    setupChatListeners();
}

// This function sets up the listeners for chat interactions
function setupChatListeners() {
    const inputField = document.getElementById('chat-input');
    inputField.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            sendMessage(inputField.value);
            inputField.value = '';
        }
    });
}

// This function sends a message to the chat window
function sendMessage(message) {
    const chatWindow = document.getElementById('chat-window');
    chatWindow.innerHTML += '<p>User: ' + message + '</p>';
    generateBotResponse(message);
}

// This function generates a bot response
function generateBotResponse(userMessage) {
    let botResponse = ''; // Logic to generate response based on userMessage

    // Simple simulation of a bot response
    if (userMessage.includes('book')) {
        botResponse = 'I can help you with that! Please provide your preferred date and time.';
    } else {
        botResponse = 'I’m sorry, I didn’t understand that. Can you please rephrase?';
    }

    const chatWindow = document.getElementById('chat-window');
    chatWindow.innerHTML += '<p>Bot: ' + botResponse + '</p>';
}

// Initialize the chatbot on page load
window.onload = initChatbot;