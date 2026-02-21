import { User } from "@/types/auth";

export const MOCK_USERS: User[] = [
    {
        id: "admin-1",
        name: "System Admin",
        email: "admin@oakridge.edu",
        role: "admin",
        avatar: "/avatars/admin.png",
    },
    {
        id: "principal-1",
        name: "Dr. Sarah Thompson",
        email: "principal@oakridge.edu",
        role: "principal",
        campus: "North Campus",
    },
    {
        id: "teacher-1",
        name: "John Doe",
        email: "john.doe@oakridge.edu",
        role: "teacher",
        campus: "North Campus",
    },
    {
        id: "student-1",
        name: "Alice Smith",
        email: "alice.smith@student.oakridge.edu",
        role: "student",
        campus: "North Campus",
    },
    {
        id: "accountant-1",
        name: "Mr. Finance",
        email: "accounts@oakridge.edu",
        role: "accountant",
    },
    {
        id: "librarian-1",
        name: "Ms. Books",
        email: "library@oakridge.edu",
        role: "librarian",
    },
    {
        id: "transport-1",
        name: "Mr. Driver",
        email: "transport@oakridge.edu",
        role: "transport_incharge",
    },
    {
        id: "warden-1",
        name: "Mrs. Warden",
        email: "warden@oakridge.edu",
        role: "hostel_warden",
    },
    {
        id: "security-1",
        name: "Chief Security",
        email: "security@oakridge.edu",
        role: "security_guard",
    },
    {
        id: "parent-1",
        name: "Mr. Robert Smith",
        email: "parent@oakridge.edu",
        role: "parent",
    },
];
