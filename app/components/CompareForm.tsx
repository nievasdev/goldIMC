'use client';

import { useState, useEffect } from 'react';
import {
    VictoryChart,
    VictoryArea,
    VictoryAxis,
    VictoryScatter,
    VictoryLabel,
    VictoryLine,
} from 'victory';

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

const getBMICategory = (bmi: number): { category: string; color: string } => {
    if (bmi < 18.5) return { category: 'Bajo peso', color: '#64B5F6' };
    if (bmi < 25) return { category: 'Peso normal', color: '#81C784' };
    if (bmi < 30) return { category: 'Sobrepeso', color: '#FFB74D' };
    return { category: 'Obesidad', color: '#E57373' };
};

export default function CompareForm({ athletes }: CompareFormProps) {
    const [mounted, setMounted] = useState(false);
    const [sex, setSex] = useState<string>('M');
    const [age, setAge] = useState<string>('');
    const [height, setHeight] = useState<string>('');
    const [weight, setWeight] = useState<string>('');
    const [result, setResult] = useState<Athlete | null>(null);
    const [userIMC, setUserIMC] = useState<number | null>(null);
    const [userAge, setUserAge] = useState<number | null>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const calculateIMC = (heightCm: number, weightKg: number): number => {
        const heightM = heightCm / 100;
        return weightKg / (heightM * heightM);
    };

    const findClosestAthlete = () => {
        const a = parseFloat(age);
        const h = parseFloat(height);
        const w = parseFloat(weight);

        if (isNaN(a) || a <= 0 || a > 120) {
            alert('Por favor ingresa una edad válida');
            return;
        }

        if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
            alert('Por favor ingresa valores válidos de altura y peso');
            return;
        }

        const imc = calculateIMC(h, w);
        setUserIMC(Math.round(imc * 100) / 100);
        setUserAge(a);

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

    const ageRange = Array.from({ length: 81 }, (_, i) => i + 10);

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
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Edad (años):</label>
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="Ej: 25"
                        style={{
                            width: '100%',
                            padding: '10px',
                            fontSize: '16px',
                            border: '1px solid #ccc',
                            borderRadius: '5px'
                        }}
                    />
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

            {result && userIMC && userAge && mounted && (
                <>
                    <div style={{
                        marginTop: '40px',
                        maxWidth: '700px',
                        width: '100%',
                        textAlign: 'center'
                    }}>
                        <h2 style={{ fontSize: '1.4em', marginBottom: '10px' }}>Tu posición en el gráfico de IMC</h2>
                        <p style={{ fontSize: '1.1em', marginBottom: '5px' }}>
                            Tu IMC: <strong>{userIMC}</strong> - <span style={{ color: getBMICategory(userIMC).color, fontWeight: 'bold' }}>{getBMICategory(userIMC).category}</span>
                        </p>

                        <VictoryChart
                            width={700}
                            height={400}
                            domain={{ x: [10, 90], y: [10, 45] }}
                            domainPadding={{ x: 10 }}
                        >
                            <VictoryArea
                                data={ageRange.map(x => ({ x, y: 18.5, y0: 10 }))}
                                style={{ data: { fill: '#64B5F6', opacity: 0.6 } }}
                            />
                            <VictoryArea
                                data={ageRange.map(x => ({ x, y: 25, y0: 18.5 }))}
                                style={{ data: { fill: '#81C784', opacity: 0.6 } }}
                            />
                            <VictoryArea
                                data={ageRange.map(x => ({ x, y: 30, y0: 25 }))}
                                style={{ data: { fill: '#FFB74D', opacity: 0.6 } }}
                            />
                            <VictoryArea
                                data={ageRange.map(x => ({ x, y: 45, y0: 30 }))}
                                style={{ data: { fill: '#E57373', opacity: 0.6 } }}
                            />

                            <VictoryLine
                                data={[{ x: 10, y: 18.5 }, { x: 90, y: 18.5 }]}
                                style={{ data: { stroke: '#1976D2', strokeWidth: 1 } }}
                            />
                            <VictoryLine
                                data={[{ x: 10, y: 25 }, { x: 90, y: 25 }]}
                                style={{ data: { stroke: '#388E3C', strokeWidth: 1 } }}
                            />
                            <VictoryLine
                                data={[{ x: 10, y: 30 }, { x: 90, y: 30 }]}
                                style={{ data: { stroke: '#F57C00', strokeWidth: 1 } }}
                            />

                            <VictoryScatter
                                data={[{ x: 85, y: 14 }]}
                                labels={() => "Bajo peso"}
                                labelComponent={<VictoryLabel style={{ fontSize: 11, fill: '#1565C0' }} />}
                                style={{ data: { fill: 'none' } }}
                            />
                            <VictoryScatter
                                data={[{ x: 85, y: 21.5 }]}
                                labels={() => "Normal"}
                                labelComponent={<VictoryLabel style={{ fontSize: 11, fill: '#2E7D32' }} />}
                                style={{ data: { fill: 'none' } }}
                            />
                            <VictoryScatter
                                data={[{ x: 85, y: 27.5 }]}
                                labels={() => "Sobrepeso"}
                                labelComponent={<VictoryLabel style={{ fontSize: 11, fill: '#E65100' }} />}
                                style={{ data: { fill: 'none' } }}
                            />
                            <VictoryScatter
                                data={[{ x: 85, y: 35 }]}
                                labels={() => "Obesidad"}
                                labelComponent={<VictoryLabel style={{ fontSize: 11, fill: '#C62828' }} />}
                                style={{ data: { fill: 'none' } }}
                            />

                            <VictoryScatter
                                data={[{ x: userAge, y: userIMC }]}
                                size={8}
                                style={{ data: { fill: sex === 'M' ? '#1565C0' : '#AD1457', stroke: 'white', strokeWidth: 2 } }}
                                labels={() => `Tú: ${userIMC}`}
                                labelComponent={<VictoryLabel dy={-15} style={{ fontSize: 12, fontWeight: 'bold', fill: sex === 'M' ? '#1565C0' : '#AD1457' }} />}
                            />

                            <VictoryAxis
                                label="Edad (años)"
                                tickValues={[10, 20, 30, 40, 50, 60, 70, 80, 90]}
                                style={{
                                    axisLabel: { padding: 30, fontSize: 12 },
                                    tickLabels: { fontSize: 10 }
                                }}
                            />
                            <VictoryAxis
                                dependentAxis
                                label="IMC"
                                tickValues={[10, 15, 18.5, 25, 30, 35, 40, 45]}
                                style={{
                                    axisLabel: { padding: 40, fontSize: 12 },
                                    tickLabels: { fontSize: 10 }
                                }}
                            />
                        </VictoryChart>

                        <p style={{ fontSize: '0.85em', color: '#666', marginTop: '5px' }}>
                            Clasificación según la OMS para adultos. Para niños y adolescentes se usan percentiles específicos por edad y sexo.
                        </p>
                    </div>

                    <div style={{
                        marginTop: '40px',
                        backgroundColor: sex === 'M' ? 'rgba(33, 150, 243, 0.1)' : 'rgba(233, 30, 99, 0.1)',
                        padding: '30px',
                        borderRadius: '10px',
                        maxWidth: '500px',
                        width: '100%',
                        textAlign: 'center'
                    }}>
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
                </>
            )}
        </div>
    );
}
