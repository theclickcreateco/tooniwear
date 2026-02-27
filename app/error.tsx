"use client";

import { useEffect, useState } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-background px-4">
            <div className="text-center max-w-lg">
                <div className="text-9xl font-serif text-clay/20 mb-[-4rem]">Error</div>
                <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Something Went Wrong</h1>
                <p className="text-foreground/70 text-lg mb-10 font-sans">
                    Our brand encountered a small storm. We're working on fixing this as fast as we can.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => reset()}
                        className="bg-clay text-white px-10 py-4 rounded-full uppercase tracking-widest font-bold text-sm shadow-lg hover:bg-clay/90 transition-all"
                    >
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="inline-block border-2 border-tan/30 text-foreground/60 px-10 py-4 rounded-full uppercase tracking-widest font-bold text-sm hover:border-clay hover:text-clay transition-all"
                    >
                        Back to Tooni Wear
                    </Link>
                </div>
            </div>
        </div>
    );
}

import Link from "next/link";
