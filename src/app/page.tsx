"use client";

import { useState } from "react";
import { Calculate } from "@/components/Calculate";
import { Header } from "@/components/Header";
import { Result } from "@/components/Result";

const HomePage = () => {
    const [imcResult, setImcResult] = useState<number | null>(null);

    return (
        <>
            <Header />
            <div className="flex flex-col md:flex-row justify-between w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex-1">
                    <Calculate onResultChange={setImcResult} />
                </div>
                <div className="flex-1">
                    <Result imcResult={imcResult} />
                </div>
            </div>
        </>
    )
};

export default HomePage;