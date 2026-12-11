// Handle Firebase authentication errors
import { displaySignupError } from "./authErrorDisplayer.js";

export function handleLoginError(error) {
  
  console.error('Login error:', error.code, error.message);
  
  switch (error.code) {
    
    // Email and password errors
    case 'auth/invalid-email':
      displaySignupError(
        'Invalid email',
        'Please enter a valid email address.'
      );
      break;
      
    case 'auth/missing-email':
      displaySignupError(
        'Missing email',
        'Please enter your email address to continue.'
      );
      break;
      
    case 'auth/missing-password':
      displaySignupError(
        'Missing password',
        'Please enter your password to continue.'
      );
      break;
      
    case 'auth/user-not-found':
      displaySignupError(
        'Account not found',
        'No account exists with this email address. Please check your email or create an account.'
      );
      break;
      
    case 'auth/wrong-password':
      displaySignupError(
        'Incorrect password',
        'The password you entered is incorrect. Please try again.'
      );
      break;
      
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
      displaySignupError(
        'Invalid credentials',
        'Your email or password is incorrect. Please check your details and try again.'
      );
      break;
      
    case 'auth/user-disabled':
      displaySignupError(
        'Account disabled',
        'This account has been disabled. Please contact support.'
      );
      break;
      
    case 'auth/too-many-requests':
      displaySignupError(
        'Too many attempts',
        'Too many unsuccessful attempts. Please wait before trying again.'
      );
      break;
      
      // Google popup errors
    case 'auth/popup-closed-by-user':
      displaySignupError(
        'Sign-in cancelled',
        'You closed the Google sign-in window before completing authentication.'
      );
      break;
      
    case 'auth/popup-blocked':
      displaySignupError(
        'Popup blocked',
        'Your browser blocked the Google sign-in window. Allow popups and try again.'
      );
      break;
      
    case 'auth/cancelled-popup-request':
      displaySignupError(
        'Sign-in already in progress',
        'Another Google sign-in request is already running. Please wait.'
      );
      break;
      
    case 'auth/unauthorized-domain':
      displaySignupError(
        'Domain not authorized',
        'This website domain is not authorized for Google sign-in.'
      );
      break;
      
    case 'auth/account-exists-with-different-credential':
      displaySignupError(
        'Account already exists',
        'An account with this email already exists using another sign-in method. Try signing in with that method.'
      );
      break;
      
      // General authentication errors
    case 'auth/operation-not-allowed':
      displaySignupError(
        'Sign-in unavailable',
        'This sign-in method is currently disabled.'
      );
      break;
      
    case 'auth/network-request-failed':
      displaySignupError(
        'Connection problem',
        'Please check your internet connection and try again.'
      );
      break;
      
    case 'auth/invalid-user-token':
    case 'auth/user-token-expired':
      displaySignupError(
        'Session expired',
        'Your session has expired. Please sign in again.'
      );
      break;
      
    case 'auth/web-storage-unsupported':
      displaySignupError(
        'Storage unavailable',
        'Your browser does not support the storage required for sign-in.'
      );
      break;
      
    case 'auth/timeout':
      displaySignupError(
        'Request timed out',
        'The sign-in request took too long. Please try again.'
      );
      break;
      
    case 'auth/internal-error':
      displaySignupError(
        'Internal error',
        'An unexpected authentication error occurred. Please try again.'
      );
      break;
      
      // General application errors
    case 'auth/invalid-api-key':
    case 'auth/app-not-authorized':
      displaySignupError(
        'Authentication unavailable',
        'We could not verify this application. Please try again later.'
      );
      break;
      
    default:
      displaySignupError(
        'Something went wrong',
        'We could not complete your sign-in request. Please try again.'
      );
  }
}