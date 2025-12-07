// Mobile navigation
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
});

document.querySelectorAll('#mainNav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
    });
});

function scrollToSection(target) {
    const el = document.querySelector(target);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
    mainNav.classList.remove('active');
}

// Hero cursor motion
const heroVisual = document.getElementById('heroVisual');
const blobs = heroVisual ? heroVisual.querySelectorAll('.hero-blob') : [];

if (heroVisual && blobs.length) {
    heroVisual.addEventListener('mousemove', (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        blobs.forEach((blob, index) => {
            const strength = (index + 1) * 12;
            blob.style.transform = `translate3d(${-x * strength}px, ${-y * strength}px, 0)`;
        });
    });
}

// Chatbot toggle (bubble <-> panel)
const chatbot = document.getElementById('chatbot');
const chatbotBubble = document.getElementById('chatbotBubble');

function toggleChatbot() {
    const isOpen = chatbot.style.display === 'flex';
    if (isOpen) {
        chatbot.style.display = 'none';
        chatbotBubble.style.display = 'flex';
    } else {
        chatbot.style.display = 'flex';
        chatbotBubble.style.display = 'flex';
        chatbotBubble.style.display = 'none';
    }
}

// Chatbot simple FAQ logic
function sendMessage(message) {
    const chatMessages = document.getElementById('chatMessages');

    const userMsg = document.createElement('div');
    userMsg.className = 'message user';
    userMsg.innerHTML = `<div class="message-content">${message}</div>`;
    chatMessages.appendChild(userMsg);

    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'message bot';
        let response = '';

        const lower = message.toLowerCase();

        if (lower.includes('space') || lower.includes('hall')) {
            response = 'Unity offers a main hall (up to 2,000 seats), 12 breakout rooms, exhibition arena, and flexible dining areas. Tell us your format and we can suggest a layout.';
        } else if (lower.includes('cost') || lower.includes('price') || lower.includes('pricing')) {
            response = 'Seminars typically start at ₹50,000, conferences from ₹1,50,000, and large conventions from ₹5,00,000. Share your dates and attendee count for a precise quote.';
        } else if (lower.includes('book')) {
            response = 'You can book Unity by filling the inquiry form on this page or calling +1-800-555-1234. Our team will confirm availability and send a proposal.';
        } else if (lower.includes('contact')) {
            response = 'Contact Unity at 📞 +1-800-555-1234 or ✉️ events@unityconvention.com. Office hours: Mon–Fri 9 AM – 6 PM.';
        } else {
            response = 'Thanks for reaching out. Ask about spaces, pricing, availability, or how we can configure Unity for your event.';
        }

        botMsg.innerHTML = `<div class="message-content">${response}</div>`;
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 400);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Form handler (MVP demo)
function handleBooking(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const eventType = document.getElementById('eventType').value;
    const attendees = document.getElementById('attendees').value;

    alert(
        `Thanks, ${name}.\n\n` +
        `We’ve logged your inquiry for:\n` +
        `• Event: ${eventType}\n` +
        `• Attendees: ${attendees}\n\n` +
        `We’ll get back to you at ${email} with availability and a draft quote.\n\n` +
        `In production, this would be stored in the CRM + trigger an automated confirmation email.`
    );

    event.target.reset();
}

console.log('%cUnity Convention Center MVP loaded', 'color:#f97316;font-weight:bold;');
