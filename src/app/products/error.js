"use client";

export default function ErrorPage({ error, reset }) {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <h2 className="text-4xl">Something went wrong</h2>

      <p>{error.message}</p>

      <button onClick={reset}>
        Try Again
      </button>
    </div>
  );
}