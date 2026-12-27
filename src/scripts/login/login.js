import {
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from 'https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js';
import { auth } from '../firebase_config.js';
import {
  hideSignupError
} from '../../utils/authErrorDisplayer.js';
import { handleLoginError } from '../../utils/loginErrorHandler.js';
import { lodingState } from '../../utils/auth_UI_helper.js';

let isLogining = false;

export async function loginOperator() {
  const password = document.querySelector('#password').value;
  const email = document.querySelector('#email').value;
  const rememberMe = document.querySelector("#remember-me").checked;
  hideSignupError();
  
  //remember me logic
  let persistence;
  if (rememberMe == true) {
    persistence = browserLocalPersistence
  } else {
    persistence = browserSessionPersistence
  }
  
      //auth guard
    if (isLogining) return;
  
  lodingState(true);
  
  try {
    
    isLogining = true;
    
    await setPersistence(auth, persistence);
    
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    )
    
    window.location.href = "./dashboard.html"
    
  } catch (error) {
    
    handleLoginError(error)
  } finally {
    isLogining = false;
    lodingState(false);
  }
  
}