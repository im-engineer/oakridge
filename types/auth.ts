export type UserRole =
    | "admin"
    | "principal"
    | "teacher"
    | "student"
    | "parent"
    | "accountant"
    | "librarian"
    | "transport_incharge"
    | "hostel_warden"
    | "security_guard";

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
    campus?: string; // For multi-campus management
}

export interface AuthState {
    user: User | null;
    isLoading: boolean;
    login: (email: string, role: UserRole) => Promise<void>;
    logout: () => void;
}
