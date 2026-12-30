import {
    createUserWithEmailAndPassword,
    sendEmailVerification,
    onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js';

import {
    setDoc,
    doc,
    serverTimestamp
} from 'https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js';

import { auth, db } from '../firebase_config.js';
import { lodingState } from '../../utils/auth_UI_helper.js';
import { handleSignupError } from "../../utils/authErrorHandler.js"
import { displaySignupError, hideSignupError } from "../../utils/authErrorDisplayer.js"

// avoid duplicate accounts creations 
let isigning = false;

// avoid the page from navigating before the date is been save to the database 
let creatingAccount = false;

emailVerificationChecker()

// check if a user is authenticated but email not to verified
function emailVerificationChecker() {
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            await user.reload();
            if (!creatingAccount) {
                if (user.emailVerified) {
                    // Allow dashboard access
                    window.location.href = "./src/pages/dashboard.html"
                } else {
                    // Redirect to verification page
                    window.location.href = "./src/pages/email_verification.html";
                }
            }
        }
    });
}


// Create a new account
export const createAccount = async () => {
    
    if (isigning) return;
    
    const fistName = document.getElementById('first-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const lastName = document.getElementById("last-name").value.trim();
    const confirmPassword = document.getElementById('confirm-password').value;
    
    hideSignupError();
    
    // Validate name
    if (fistName === "" || lastName === "") {
        displaySignupError(
            'Name required',
            'Please enter your full name.'
        );
        return;
    }
    
    // Validate passwords
    if (password !== confirmPassword) {
        displaySignupError(
            'Password mismatch',
            'Your passwords do not match. Please check and try again.'
        );
        return;
    }
    
    isigning = true;
    creatingAccount = true;
    lodingState(true);
    
    let authUserCreated = false;
    
    const actionCodeSettings = {
        url: "http://127.0.0.1:5500/src/pages/email_verification.html",
        handleCodeInApp: false
    };
    
    try {
        
        // Create Firebase authentication account
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
        
        authUserCreated = true;
        
        const user = userCredential.user;
        
        // Create the user's Firestore profile
        const userRef = doc(db, 'users', user.uid);
        
        
        await setDoc(userRef, {
            email: user.email,
            firstName: fistName,
            lastName: lastName,
            createdAt: serverTimestamp(),
        });
        
        await sendEmailVerification(user, actionCodeSettings);
        
        // Further success handling can be added here
        if (user.emailVerified) {
            //  allow access to the dashboard.
            window.location.href = "./src/pages/dashboard.html"
            
        } else {
            // redirect to the verification page
            window.location.href = "./src/pages/email_verification.html";
        }
        
    } catch (error) {
        handleSignupError(error, authUserCreated)
    } finally {
        isigning = false;
        creatingAccount = false;
        lodingState(false);
    }
};