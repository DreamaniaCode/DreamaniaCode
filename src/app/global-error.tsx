"use client";

import { useEffect } from "react";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <html>
            <body>
                <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Critical Error</h2>
                    <p className="text-muted-foreground mb-6">
                        A critical error occurred. Please refresh the page.
                    </p>
                    <button
                        onClick={() => reset()}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                    >
                        Try again
                    </button>
                </div>
            </body>
        </html>
    );
}
