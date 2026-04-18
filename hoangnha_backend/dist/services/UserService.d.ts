interface NewUserData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone: string;
}
interface CreateUserResponse {
    status: string;
    message: string;
    data?: any;
}
export declare const createUser: (newUser: NewUserData) => Promise<CreateUserResponse>;
export {};
//# sourceMappingURL=UserService.d.ts.map