'use client'

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    return (
        <html>
            <body>
                <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-4">
                    <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
                    <p className="text-gray-400 mb-8 max-w-md text-center">
                        {error.message || "A critical system error occurred."}
                    </p>
                    <button
                        className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition-colors"
                        onClick={() => reset()}
                    >
                        Try again
                    </button>
                </div>
            </body>
        </html>
    )
}
