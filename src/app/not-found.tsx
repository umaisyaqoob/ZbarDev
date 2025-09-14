// app/not-found.jsx
export default function NotFound() {
    return (
        <main className="flex items-center justify-center min-h-screen bg-white text-gray-900">
            <div className="text-center space-y-6">
                <h1 className="text-7xl font-extrabold text-gray-900">404</h1>
                <h2 className="text-2xl font-semibold">Page Not Found</h2>
                <p className="text-gray-600 max-w-md mx-auto">
                    Oops! The page you’re looking for doesn’t exist or has been moved.
                </p>

                <a
                    href="/"
                    className="inline-block mt-6 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition"
                >
                    Go Back Home
                </a>
            </div>
        </main>
    );
}
