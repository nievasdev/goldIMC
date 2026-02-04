'use client';

import { useState } from 'react';

interface Athlete {
    Name: string;
    Sex: string;
    Sport: string;
    Event: string;
    Year: string;
    Height: number;
    Weight: number;
    IMC: number;
}

interface CompareFormProps {
    athletes: Athlete[];
}

export default function CompareForm({ athletes }: CompareFormProps) {
    const [sex, setSex] = useState<string>('M');
    const [height, setHeight] = useState<string>('');
    const [weight, setWeight] = useState<string>('');
    const [result, setResult] = useState<Athlete | null>(null);
    const [userIMC, setUserIMC] = useState<number | null>(null);

    const calculateIMC = (heightCm: number, weightKg: number): number => {
        const heightM = heightCm / 100;
        return weightKg / (heightM * heightM);
    };

    const findClosestAthlete = () => {
        const h = parseFloat(height);
        const w = parseFloat(weight);

        if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
            alert('Por favor ingresa valores válidos de altura y peso');
            return;
        }

        const imc = calculateIMC(h, w);
        setUserIMC(Math.round(imc * 100) / 100);

        const filteredAthletes = athletes.filter(a => a.Sex === sex);

        let closest: Athlete | null = null;
        let minDiff = Infinity;

        for (const athlete of filteredAthletes) {
            const diff = Math.abs(athlete.IMC - imc);
            if (diff < minDiff) {
                minDiff = diff;
                closest = athlete;
            }
        }

        setResult(closest);
    };

    return (
        <div style={{ width: '100vw', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px' }}>
            <h1 style={{ fontSize: '1.8em', fontWeight: 'bold', marginBottom: '30px' }}>¿A qué medallista olímpico te pareces?</h1>

            <div style={{
                backgroundColor: '#f9f9f9',
                padding: '30px',
                borderRadius: '10px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                maxWidth: '400px',
                width: '100%'
            }}>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Sexo:</label>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                            <input
                                type="radio"
                                name="sex"
                                value="M"
                                checked={sex === 'M'}
                                onChange={(e) => setSex(e.target.value)}
                            />
                            Masculino
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                            <input
                                type="radio"
                                name="sex"
                                value="F"
                                checked={sex === 'F'}
                                onChange={(e) => setSex(e.target.value)}
                            />
                            Femenino
                        </label>
                    </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Altura (cm):</label>
                    <input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="Ej: 175"
                        style={{
                            width: '100%',
                            padding: '10px',
                            fontSize: '16px',
                            border: '1px solid #ccc',
                            borderRadius: '5px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '25px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Peso (kg):</label>
                    <input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder="Ej: 70"
                        style={{
                            width: '100%',
                            padding: '10px',
                            fontSize: '16px',
                            border: '1px solid #ccc',
                            borderRadius: '5px'
                        }}
                    />
                </div>

                <button
                    onClick={findClosestAthlete}
                    style={{
                        width: '100%',
                        padding: '12px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        backgroundColor: sex === 'M' ? '#1565C0' : '#AD1457',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                    }}
                >
                    Buscar mi medallista
                </button>
            </div>

            {result && userIMC && (
                <div style={{
                    marginTop: '40px',
                    backgroundColor: sex === 'M' ? 'rgba(33, 150, 243, 0.1)' : 'rgba(233, 30, 99, 0.1)',
                    padding: '30px',
                    borderRadius: '10px',
                    maxWidth: '500px',
                    width: '100%',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '1.1em', marginBottom: '10px' }}>
                        Tu IMC: <strong>{userIMC}</strong>
                    </p>
                    <h2 style={{ fontSize: '1.4em', marginBottom: '20px', color: sex === 'M' ? '#1565C0' : '#AD1457' }}>
                        Te pareces a:
                    </h2>
                    <div style={{
                        backgroundColor: 'white',
                        padding: '20px',
                        borderRadius: '8px',
                        boxShadow: '0 1px 5px rgba(0,0,0,0.1)'
                    }}>
                        <h3 style={{ fontSize: '1.3em', marginBottom: '15px' }}>{result.Name}</h3>
                        <table style={{ width: '100%', fontSize: '14px' }}>
                            <tbody>
                                <tr>
                                    <td style={{ padding: '5px 10px', textAlign: 'left', fontWeight: 'bold' }}>Deporte:</td>
                                    <td style={{ padding: '5px 10px', textAlign: 'right' }}>{result.Sport}</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '5px 10px', textAlign: 'left', fontWeight: 'bold' }}>Evento:</td>
                                    <td style={{ padding: '5px 10px', textAlign: 'right' }}>{result.Event}</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '5px 10px', textAlign: 'left', fontWeight: 'bold' }}>Año:</td>
                                    <td style={{ padding: '5px 10px', textAlign: 'right' }}>{result.Year}</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '5px 10px', textAlign: 'left', fontWeight: 'bold' }}>Altura:</td>
                                    <td style={{ padding: '5px 10px', textAlign: 'right' }}>{result.Height} cm</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '5px 10px', textAlign: 'left', fontWeight: 'bold' }}>Peso:</td>
                                    <td style={{ padding: '5px 10px', textAlign: 'right' }}>{result.Weight} kg</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '5px 10px', textAlign: 'left', fontWeight: 'bold' }}>IMC:</td>
                                    <td style={{ padding: '5px 10px', textAlign: 'right' }}>{result.IMC}</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '5px 10px', textAlign: 'left', fontWeight: 'bold' }}>Diferencia:</td>
                                    <td style={{ padding: '5px 10px', textAlign: 'right' }}>{Math.abs(Math.round((result.IMC - userIMC) * 100) / 100)} puntos de IMC</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
