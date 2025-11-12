import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

type CalculateProps = {
    onResultChange: (value: number | null) => void;
};

export const Calculate = ({ onResultChange }: CalculateProps) => {

    const [height, setHeight] = useState<string>("");
    const [weight, setWeight] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const handleCalculate = () => {
        const formattedHeight = parseFloat(height.replace(",", "."));
        const formattedWeight = parseFloat(weight.replace(",", "."));

        if (!formattedHeight || !formattedWeight || formattedHeight <= 0 || formattedWeight <= 0) {
            onResultChange(null);
            setErrorMessage("Informe altura e peso válidos.");
            return;
        }

        const imc = formattedWeight / (formattedHeight * formattedHeight);
        setErrorMessage(null);
        onResultChange(Number(imc.toFixed(2)));
    };

    return (
        <div className="p-10">
            <h1 className="text-4xl mb-5">Calcule o seu IMC</h1>

            <p className="mb-15">IMC é a siga para índice de Massa Corpórea, parâmentro adotado pela Organização Mundial de Saúde para calcular o peso ideal de cada pessoa</p>

            <Input
                type="number"
                placeholder="Digite a sua altura. Ex: 1.5 (em metros)"
                className="mb-5"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
            />

            <Input
                type="number"
                placeholder="Digite o seu peso. Ex: 75.3 (em kg)"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
            />

            {errorMessage && (
                <Alert className="mt-5">
                    <AlertTitle>Atenção</AlertTitle>
                    <AlertDescription>{errorMessage}</AlertDescription>
                </Alert>
            )}

            <Button
                className="mt-10 w-full cursor-pointer"
                onClick={handleCalculate}
            >Calcular</Button>

        </div>
    )
}