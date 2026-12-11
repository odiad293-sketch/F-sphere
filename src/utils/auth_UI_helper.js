export function passwordVisibilityToggle() {
    let passwordInput = document.querySelector('#password');
    let confirmPasswordInput = document.querySelector('#confirm-password');
    let passwordVisibilityIcon = document.querySelector('.js-password-visibilityIcon');
    let confirmPasswordVisibilityIcon = document.querySelector('.js-confirm-password-visibilityIcon');
    
    passwordVisibilityIcon.addEventListener('click', () => {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            passwordVisibilityIcon.textContent = 'visibility_off';
        } else {
            passwordInput.type = 'password';
            passwordVisibilityIcon.textContent = 'visibility';
        }
    })
    
    confirmPasswordVisibilityIcon.addEventListener('click', () => {
        if (confirmPasswordInput.type === 'password') {
            confirmPasswordInput.type = 'text';
            confirmPasswordVisibilityIcon.textContent = 'visibility_off';
        } else {
            confirmPasswordInput.type = 'password';
            confirmPasswordVisibilityIcon.textContent = 'visibility';
        }
    })
}

export function lodingState(state) {
    const overlay = document.querySelector(".overlay");
    if (state === true) {
        overlay.style.display = "block";
    }
    else {
        overlay.style.display = "none";
    }
}

