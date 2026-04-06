// WhatsApp Contact Form
const contactForm = document.getElementById('contactForm');
if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('messageField').value;
        const whatsappNumber = "916238413399"; // Add your country code
        const text = `Hello! My name is ${name} (${email}). Message: ${message}`;
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
        contactForm.reset();
    });
}

// Feedback popup
const feedbackBtn = document.getElementById('feedbackBtn');
const feedbackPopup = document.getElementById('feedbackPopup');
const closePopup = document.getElementById('closePopup');

if(feedbackBtn && feedbackPopup && closePopup){
    feedbackBtn.addEventListener('click', () => feedbackPopup.classList.add('show'));
    closePopup.addEventListener('click', () => feedbackPopup.classList.remove('show'));
    window.addEventListener('click', (e) => { 
        if(e.target == feedbackPopup) feedbackPopup.classList.remove('show'); 
    });
}

// Feedback form WhatsApp
const feedbackForm = document.getElementById('feedbackForm');
if(feedbackForm){
    feedbackForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        const name = document.getElementById('feedbackName').value;
        const email = document.getElementById('feedbackEmail').value;
        const message = document.getElementById('feedbackMessage').value;
        const whatsappNumber = "916238413399"; // Add your country code
        const text = `Hello! My name is ${name} (${email}). Feedback: ${message}`;
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
        feedbackForm.reset();
        feedbackPopup.classList.remove('show');
    });
}