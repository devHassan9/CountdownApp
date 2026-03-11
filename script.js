document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('email').value;
            console.log(`Login attempted with email: ${emailInput}`);
            
            // Simple visual feedback for the user
            const button = loginForm.querySelector('button');
            const originalText = button.textContent;
            
            button.textContent = 'Logging in...';
            button.style.backgroundColor = '#4caf50'; // Green success color
            button.disabled = true;
            
            // Simulate an API call
            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = '';
                button.disabled = false;
                loginForm.reset();
                alert('Login functionality is currently a placeholder. Check console for email details.');
            }, 1000);
        });
    }

    console.log('Countdown App initialized.');
});
