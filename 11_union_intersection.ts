// Using union - Meaning it can be one or the other

function acceptVal(n1: number | string): boolean | number {
    return true;
}

type StringOrNumber = string | number;
function demo(n1: StringOrNumber): number {
    return 1;
}

// Using intersection
// Say we have 2  interfaces
interface BusinessPartner {
    name: string;
}

interface PartnerContact {
    email: string;
    phone: number;
}

// If we want a type is a combination of both interfaces
// Method 1 - Implement a new interface that extends both the interfaces
// Method 2 - Create a type alias that's uses an intersection of both interfaces
type BusinessContact = BusinessPartner & PartnerContact;
let x: BusinessContact = {
    name: 'Time',
    email: 'xyz@gmail.com',
    phone: 111
}


interface Person {
    name: string;
    personal_email: string;
}
interface Organization {
    work_email: string;
    work_phone: string;
}

type ContactType = Person | Organization;
type CompContact = Person & Organization;

function displayContactType(contact: ContactType): void {
    if ('personal_email' in contact) {
        console.log(contact.name, contact.personal_email);
    }
    else {
        console.log(contact.work_email, contact.work_phone);
    }
}

