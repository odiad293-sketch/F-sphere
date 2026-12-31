import {
    setDoc,
    serverTimestamp,
    getDoc,
    doc
} from 'https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js';

import { handleSignupError } from "../../utils/authErrorHandler.js";
import { auth, db } from '../firebase_config.js';
import { lodingState } from '../../utils/auth_UI_helper.js';

let isSaving = false
async function registationCompletion() {
    const fistName = document.getElementById('first-name').value.trim();

    if (isSaving) {
        return
    }

    // Validate name
    if (fistName === "" || lastName === "") {
        displaySignupError(
            'Name required',
            'Please enter your full name.'
        );
        return;
    }

      const currentUser = auth.currentUser;
        if (!currentUser) {
            // Handle unauthenticated user
            return;
        }


    isSaving = true
    lodingState(true);

    try {
        const userRef = doc(db, 'users', currentUser.uid);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
            await setDoc(userRef, {
                firstName: fistName,
                lastName: lastName,
                createdAt: serverTimestamp()
            });
        }
    } catch (error) {
        handleSignupError(error)
    } finally {
        isSaving = false;
        lodingState(false);
    }
}