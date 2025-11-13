import Image from "next/image";

type ImcColor = "gray" | "green" | "yellow" | "red";

type ImcCategory = {
    id: number;
    icon: string;
    text: string;
    legend: string;
    color: ImcColor;
    min: number;
    max: number | null;
    result?: number | null;
};

type ResultProps = {
    imcResult: number | null;
};

const colorStyles: Record<ImcColor, string> = {
    gray: "border-zinc-500 bg-zinc-500/50",
    green: "border-emerald-500 bg-emerald-500/50",
    yellow: "border-amber-500 bg-amber-500/50",
    red: "border-rose-500 bg-rose-500/50",
};

const categories: ImcCategory[] = [
    {
        id: 1,
        icon: "down",
        text: "Magreza",
        legend: "IMC está entre 0 e 18.4",
        color: "gray",
        min: 0,
        max: 18.4,
    },
    {
        id: 2,
        icon: "up",
        text: "Normal",
        legend: "IMC está entre 18.5 e 24.9",
        color: "green",
        min: 18.5,
        max: 24.9,
    },
    {
        id: 3,
        icon: "down",
        text: "Sobrepeso",
        legend: "IMC está entre 25 e 29.9",
        color: "yellow",
        min: 25,
        max: 29.9,
    },
    {
        id: 4,
        icon: "down",
        text: "Obesidade",
        legend: "IMC está entre 30 e 99",
        color: "red",
        min: 30,
        max: null,
    },
];

const formatResult = (value: number | null) => {
    if (value === null) {
        return null;
    }

    return value.toFixed(2);
};

const getCategoryResult = (category: ImcCategory, imcResult: number | null) => {
    if (imcResult === null) {
        return null;
    }

    const isWithinRange =
        imcResult >= category.min &&
        (category.max === null || imcResult <= category.max);

    if (!isWithinRange) {
        return null;
    }

    return imcResult;
};

export const Result = ({ imcResult }: ResultProps) => {
    const categoriesWithResult = categories.map((item) => ({
        ...item,
        result: getCategoryResult(item, imcResult),
    }));
    const categoriesToRender =
        imcResult !== null
            ? categoriesWithResult.filter((item) => item.result !== null)
            : categoriesWithResult;

    return (
        <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
            {categoriesToRender.map((item) => {
                const showResult = item.result !== null;
                const formattedItemResult = formatResult(item.result ?? null);

                return (
                    <div
                        key={item.id}
                        className={`border-2 p-5 rounded-md transition-shadow flex flex-col justify-center items-center ${colorStyles[item.color]
                            } ${showResult ? "shadow-xl" : "shadow-sm"}`}
                    >
                        <Image
                            src={`/images/${item.icon}.png`}
                            alt={item.text}
                            width={36}
                            height={36}
                            className="mb-2"
                        />
                        <h2 className="text-2xl font-bold mb-2">{item.text}</h2>
                        <p className="text-sm text-gray-700">{item.legend}</p>

                        {showResult && formattedItemResult && (
                            <p className="mt-4 text-lg font-semibold">
                                Seu IMC: {formattedItemResult}
                            </p>
                        )}
                    </div>
                );
            })}
        </div>
    );
};
