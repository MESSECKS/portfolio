
document.addEventListener('DOMContentLoaded', () => {
    const greetingElement = document.getElementById('dynamic-greeting');
    if (greetingElement) {
        const hour = new Date().getHours();
        let greeting = "Welcome";
        if (hour < 12) greeting = "Good Morning";
        else if (hour < 18) greeting = "Good Afternoon";
        else greeting = "Good Evening";
        greetingElement.textContent = `${greeting}!`;
    }
});

function validateForm(event) {
    event.preventDefault(); // Stop actual submission for demo
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if(name === '' || email === '' || message === '') {
        alert('Please fill in all fields before submitting.');
    } else {
        alert(`Thank you, ${name}! Your message has been sent (Simulated).`);
        // Here you would typically send data to a backend
    }
}