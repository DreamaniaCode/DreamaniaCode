import { withAuth } from "next-auth/middleware";

export default withAuth({
    callbacks: {
        authorized: ({ token }) => {
            console.log("Middleware authorized callback:", { hasToken: !!token, token });
            return !!token;
        },
    },
});

export const config = { matcher: ["/admin/:path*"] };
