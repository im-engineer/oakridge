import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthState, User, UserRole } from "@/types/auth";
import { MOCK_USERS } from "@/lib/mock-data";

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isLoading: false,
            login: async (email: string, role: UserRole) => {
                set({ isLoading: true });
                // Simulate API call
                await new Promise((resolve) => setTimeout(resolve, 1000));

                const mockUser = MOCK_USERS.find((u) => u.email === email && u.role === role);

                if (mockUser) {
                    set({ user: mockUser, isLoading: false });
                } else {
                    // Fallback for demo purposes - just create a user if not found in mock list but valid role
                    // In a real app, this would throw an error
                    const demoUser: User = {
                        id: `${role}-demo`,
                        name: `Demo ${role.charAt(0).toUpperCase() + role.slice(1)}`,
                        email: email,
                        role: role,
                    }
                    set({ user: demoUser, isLoading: false });
                }
            },
            logout: () => set({ user: null }),
        }),
        {
            name: "oakridge-auth-storage",
        }
    )
);
