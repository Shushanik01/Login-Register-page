const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    const container = document.querySelector('.container');
    const registerBtn = document.querySelector('#registerBtn');
    const loginBtn = document.querySelector('#loginBtn');
    const loginForm = document.querySelector('#loginForm');
    const registerForm = document.querySelector('#registerForm');


    const passwordRequirements = {
        length: (password) => password.length >= 8,
        uppercase: (password) => /[A-Z]/.test(password),
        lowercase: (password) => /[a-z]/.test(password),
        number: (password) => /\d/.test(password),
        special: (password) => /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };


    registerBtn.addEventListener('click', function () {
        container.classList.add('active');
    });


    loginBtn.addEventListener('click', function () {
        container.classList.remove('active');
    });


    document.getElementById('registerPassword').addEventListener('input', function (e) {
        validatePasswordRealTime(e.target.value);
    });

    function validatePasswordRealTime(password) {
        for (let requirement in passwordRequirements) {
            const element = document.getElementById(requirement);
            const isValid = passwordRequirements[requirement](password);

            if (isValid) {
                element.classList.add('valid');
            } else {
                element.classList.remove('valid');
            }
        }
    }

    function validatePassword(password) {
        return Object.values(passwordRequirements).every(test => test(password));
    }

    function setError(inputId, message = '') {
        const input = document.getElementById(inputId);
        const errorDiv = document.getElementById(inputId + 'Error');

        if (message) {
            input.classList.add('error');
        } else {
            input.classList.remove('error'); 
        }

        errorDiv.textContent = message;
    }

    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        

        const username = document.getElementById('registerUsername').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;

        let hasErrors = false;

        if (!username) {
            showError('registerUsername', 'Յուզերնեյմը պարտադիր է');
            hasErrors = true;
        } else if (users.some(user => user.username === username)) {
            showError('registerUsername', 'Այս յուզերնեյմը արդեն գրանցված է');
            hasErrors = true;
        }

        if (!email) {
            showError('registerEmail', 'Էլ. փոստը պարտադիր է');
            hasErrors = true;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showError('registerEmail', 'Էլ. փոստի ֆորմատը սխալ է');
            hasErrors = true;
        } else if (users.some(user => user.email === email)) {
            showError('registerEmail', 'Այս էլ. փոստով արդեն գրանցված է մարդ');
            hasErrors = true;
        }

        if (!password) {
            showError('registerPassword', 'Գաղտնաբառը պարտադիր է');
            hasErrors = true;
        } else if (!validatePassword(password)) {
            showError('registerPassword', 'Գաղտնաբառը չի համապատասխանում պահանջներին');
            hasErrors = true;
        }

        if (!hasErrors) {
            const newUser = { username, email, password };
            users.push(newUser);
            localStorage.setItem('registeredUsers', JSON.stringify(users));

            alert('Գրանցումը հաջողությամբ ավարտված է: Բարև, ' + username + '!');

        
            container.classList.remove('active');
            document.getElementById('loginUsername').value = username;
            document.getElementById('loginPassword').value = '';
            

            
            registerForm.reset();
            document.querySelectorAll('.password-requirements li').forEach(li => li.classList.remove('valid'));
        }
    });

    
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        

        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value;

        let hasErrors = false;

        if (!username) {
            showError('loginUsername', 'Յուզերնեյմը պարտադիր է');
            hasErrors = true;
        }

        if (!password) {
            showError('loginPassword', 'Գաղտնաբառը պարտադիր է');
            hasErrors = true;
        }

        if (!hasErrors) {
            
            const user = users.find(u => u.username === username && u.password === password);

            if (user) {
                
                sessionStorage.setItem('currentUser', JSON.stringify(user));
                
                redirectToWelcomePage(user);
            } else {
                
                const existingUser = users.find(u => u.username === username);
                if (existingUser) {
                    showError('loginPassword', 'Գաղտնաբառը սխալ է');
                } else {
                    showError('loginUsername', 'Այս յուզերնեյմը գրանցված չէ. Խնդրում ենք նախ գրանցվել');
                }
            }
        }
    });

    
    const socialIcons = document.querySelectorAll('.social-icons i');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function () {
            const platform = this.classList[1].split('-')[1]; 
            alert(`Մուտք գործել ${platform.charAt(0).toUpperCase() + platform.slice(1)}-ի միջոցով`);
        });
    });

    function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorDiv = document.getElementById(inputId + 'Error');
    if (input) input.classList.remove('error');
    if (errorDiv) errorDiv.textContent = '';
}
    
    ['loginUsername', 'loginPassword', 'registerUsername', 'registerEmail', 'registerPassword'].forEach(inputId => {
        document.getElementById(inputId).addEventListener('focus', function () {
            clearError(inputId);
        });
    });

    
    function redirectToWelcomePage(user) {

        window.location.href = 'secondIndex.html'
    }

// console.log(document.getElementById('registerPassword'));
// console.log(document.getElementById('length'));
// console.log(document.getElementById('uppercase'));