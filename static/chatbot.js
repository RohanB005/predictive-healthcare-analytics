function sendMessage() {
  var userInput = document.getElementById('user-input').value.trim();
  
  if (userInput !== '') {
    appendUserMessage(userInput);
    generateBotReply(userInput);
    document.getElementById('user-input').value = '';
  }
}

function appendUserMessage(message) {
  var chatContainer = document.querySelector('.chatbot-container');
  var userMessageElement = document.createElement('div');
  userMessageElement.classList.add('user-message');
  userMessageElement.textContent = message;
  chatContainer.appendChild(userMessageElement);
}

function appendBotMessage(message) {
  var chatContainer = document.querySelector('.chatbot-container');
  var botMessageElement = document.createElement('div');
  botMessageElement.classList.add('bot-message');
  botMessageElement.textContent = message;
  chatContainer.appendChild(botMessageElement);
  
  // Scroll to the bottom of the chat container to show the latest message
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function generateBotReply(userInput) {
  // Convert input to lowercase for easier matching
  const input = userInput.toLowerCase();
  
  // Adding a slight delay to make the interaction feel more natural
  setTimeout(() => {
    // Define common questions and their answers
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      appendBotMessage("Hello! How can I help you today?");
    } 
    else if (input.includes('how are you')) {
      appendBotMessage("I'm doing well, thank you for asking! How can I assist you?");
    }
    else if (input.includes('appointment') || input.includes('book') || input.includes('schedule')) {
      appendBotMessage("To book an appointment, please visit our appointment page or call our reception at 123-456-7890.");
    }
    else if (input.includes('doctor') || input.includes('physician') || input.includes('specialist')) {
      appendBotMessage("We have several doctors available. You can view their profiles in the 'Doctors' section of our website.");
    }
    else if (input.includes('time') || input.includes('hours') || input.includes('open')) {
      appendBotMessage("Our clinic is open Monday to Friday from 9:00 AM to 5:00 PM, and Saturday from 10:00 AM to 2:00 PM.");
    }
    else if (input.includes('emergency')) {
      appendBotMessage("If you're experiencing a medical emergency, please call 911 immediately or go to your nearest emergency room.");
    }
    else if (input.includes('insurance') || input.includes('coverage')) {
      appendBotMessage("We accept most major insurance plans. Please contact our office for specific information about your insurance coverage.");
    }
    else if (input.includes('location') || input.includes('address') || input.includes('where')) {
      appendBotMessage("We are located at 123 Medical Center Drive, Suite 100, Anytown, USA.");
    }
    else if (input.includes('cancel') || input.includes('reschedule')) {
      appendBotMessage("To cancel or reschedule your appointment, please call us at 123-456-7890 at least 24 hours in advance.");
    }
    else if (input.includes('services') || input.includes('treatments')) {
      appendBotMessage("We offer a variety of medical services including consultations, preventive care, chronic disease management, and more. Visit our Services page for details.");
    }
    else if (input.includes('covid') || input.includes('coronavirus') || input.includes('vaccine')) {
      appendBotMessage("We follow all CDC guidelines regarding COVID-19. For vaccination information, please call our office or check our website's COVID-19 page.");
    }
    else if (input.includes('thanks') || input.includes('thank you')) {
      appendBotMessage("You're welcome! Is there anything else I can help you with?");
    }
    else if (input.includes('bye') || input.includes('goodbye')) {
      appendBotMessage("Goodbye! Have a great day. Feel free to chat again if you need anything else.");
    }
    else {
      // Handle unknown queries
      appendBotMessage("I'm not sure I understand. Would you like to know about our doctors, services, or how to book an appointment?");
    }
  }, 500); // 500ms delay to simulate typing
}

// Add event listener for Enter key
document.getElementById('user-input').addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    sendMessage();
  }
});

// Initial greeting when the page loads
window.onload = function() {
  setTimeout(() => {
    appendBotMessage("Welcome to our medical consultation chatbot! How can I help you today?");
  }, 500);
};