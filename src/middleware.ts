import { withAuth } from "next-auth/middleware";

export default withAuth({
    callbacks: {
        authorized: ({ token, req }) => {
            console.log("Middleware authorized callback:", {
                hasToken: !!token,
                token,
                cookies: req.cookies.getAll().map(c => c.name),
                url: req.url
            });
            return !!token;
        },
    },
});

export const config = { matcher: ["/admin/:path*"] };
