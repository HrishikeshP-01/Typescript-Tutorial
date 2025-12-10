// Let's say that we have 3 interfaces that communicate similar funcitonality
// Success, Warning & Fail that has the respective messages but use different parameters to store the messages
// This is common in APIs
// We can create a type_guard to work in such cases
// Or we can use discriminated unions
// Create a tag in each of the interfaces & then just use the tag to check type

interface Success {
    type: 'Success'; // The tag
    msg: string;
}

interface Warning {
    type: 'Warning';
    message: string;
}

interface AppError {
    type: 'Error';
    error: string;
}

// Here we use the parameter type as a tag 

type Log = Success | Warning | AppError;

// Now to work with log, we just have to use the type parameter
function logger(l: Log): void {
    switch (l.type) {
        case 'Success':
            console.log('Success');
            break;
        case 'Warning':
            console.log('Warning');
            break;
        case 'Error':
            console.log('Error');
            break;
    }
}