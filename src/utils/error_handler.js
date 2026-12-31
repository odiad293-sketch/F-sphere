import { generalErrorDisplayer } from "./error_displayer"

export function generalErorrHandler(error) {
    console.error('Signup error:', error.code, error.message);

    switch (error.code) {
        case 'defult_message':
           generalErrorDisplayer(
               "Error tile",
               "error message"
            );
            break;
    }
}