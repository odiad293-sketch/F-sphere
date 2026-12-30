import {
    createUserWithEmailAndPassword,
    sendEmailVerification,
    onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js';

import {
    setDoc,
    doc,
    serverTimestamp,
    getDoc
} from 'https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js';

import { auth, db } from '../firebase_config.js';
import { lodingState } from '../../utils/auth_UI_helper.js';
import { handleSignupError } from "../../utils/authErrorHandler.js"
import { displaySignupError, hideSignupError } from "../../utils/authErrorDisplayer.js"

//STATE MANAGEMENT 
/* avoid duplicate accounts creations, 
 and also avoid the page from navigating before the date
 is been save to the database */
let isigning = false;
let creatingAccount = false;
let UserDataSaved = localStorage.getItem('UserDataSaved') ?? false;


emailVerificationChecker()

/* check if a user is authenticated but email not to verified,
 and also check if the user data is saved in the database 
 before redirecting to the verification page .*/
function emailVerificationChecker() {
    onAuthStateChanged(auth, async (user) => {
        if (user) {
            await user.reload();
            if (!creatingAccount) {
                if (user.emailVerified) {
                    // Allow dashboard access
                    window.location.href = "./src/pages/dashboard.html"
                } else if (UserDataSaved) {
                    // Redirect to verification page
                    localStorage.clear()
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

    //Retry Logic / account creation logic

    try {
        console.log(email)
        let currentUser = auth.currentUser;

        

        if (!currentUser) {
         
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            currentUser = userCredential.user;
            authUserCreated = true;
        }


        const userRef = doc(db, 'users', currentUser.uid);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
            await setDoc(userRef, {
                email: currentUser.email,
                firstName: fistName,
                lastName: lastName,
                createdAt: serverTimestamp()
            });

        }

        // Send verification only if the user is not already verified
        if (!currentUser.emailVerified && authUserCreated) {
            await sendEmailVerification(currentUser, actionCodeSettings);
        }

        UserDataSaved = true;
        localStorage.setItem('UserDataSaved', "true");

    } catch (error) {
        handleSignupError(error, authUserCreated)
    } finally {
        isigning = false;
        creatingAccount = false;
        lodingState(false);
    }
};