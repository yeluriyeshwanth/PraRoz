document.getElementById('search-btn').addEventListener('click', function() {
    const query = document.getElementById('search-input').value.trim();
    if (query) {
        alert(`Searching for: ${query}`);
        // Replace alert with actual search logic if needed
    } else {
        alert('Please enter a search query.');
    }
});

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Example login form handling
    const email = e.target[0].value;
    const password = e.target[1].value;

    if(email && password) {
        alert(`Logging in with email: ${email}`);
        // Replace alert with actual login logic
    } else {
        alert('Please fill both email and password fields.');
    }
});