export class User {
    _id?: String;
    name: String='';
    email: String='';
    phone?: String='';
    password?: String;
    role?: 'user' | 'admin';
}
