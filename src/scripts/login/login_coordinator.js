import { renderLoginPage, passwordVisibilityToggle } from './login_UI.js';
import { googleSignIn } from '../signup/googleSignin.js';
import { loginOperator } from './login.js';
export function loginInit() {
  renderLoginPage()
  passwordVisibilityToggle()
  
  const googleButton = document.querySelector('.js-google-signin');
  const signinBtn = document.querySelector('.signin-button');
  
  googleButton.addEventListener("click", async (event) => {
    event.preventDefault();
    await googleSignIn();
  });
  
  signinBtn.addEventListener('click', async (event) => {
    event.preventDefault();
    await loginOperator();
  });
  
}