export interface AuthorizationOptions {
    hasRole: Array<"admin" | "lead" | "user">;
    allowSameUser?: boolean;
}