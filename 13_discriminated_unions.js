// Let's say that we have 3 interfaces that communicate similar funcitonality
// Success, Warning & Fail that has the respective messages but use different parameters to store the messages
// This is common in APIs
// We can create a type_guard to work in such cases
// Or we can use discriminated unions
// Create a tag in each of the interfaces & then just use the tag to check type
// Now to work with log, we just have to use the type parameter
function logger(l) {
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
