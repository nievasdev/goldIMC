'use client';

import { useState, useEffect } from 'react';
import {
    VictoryChart,
    VictoryLine,
    VictoryArea,
    VictoryAxis,
    VictoryLegend,
    VictoryScatter,
    VictoryLabel,
    VictoryTheme,
} from 'victory';

interface YearlyData {
    Year: string;
    AvgIMC_M: number;
    AvgIMC_F: number;
    MinIMC_M: number;
    MinIMC_F: number;
    MaxIMC_M: number;
    MaxIMC_F: number;
}

interface MaxIMCAthlete {
    Year: string;
    Sex: string;
    Name: string;
    Sport: string;
    Event: string;
    IMC: number;
}

interface OverviewChartsProps {
    data: YearlyData[];
    maxIMCAthletes: MaxIMCAthlete[];
}

export default function OverviewCharts({ data, maxIMCAthletes }: OverviewChartsProps) {
    const [mounted, setMounted] = useState(false);

    // Datos separados para hombres y mujeres
    const dataM = data
        .filter(d => d.AvgIMC_M > 0)
        .map(d => ({ ...d, YearNum: parseInt(d.Year) }));

    const dataF = data
        .filter(d => d.AvgIMC_F > 0)
        .map(d => ({ ...d, YearNum: parseInt(d.Year) }));

    const segmentsM: typeof dataM[] = [dataM];
    const segmentsF: typeof dataF[] = [dataF];

    const yearsM = dataM.map(d => d.YearNum);
    const minYearM = Math.min(...yearsM);
    const maxYearM = Math.max(...yearsM);

    const yearsF = dataF.map(d => d.YearNum);
    const minYearF = Math.min(...yearsF);
    const maxYearF = Math.max(...yearsF);

    const overallAvgM = Math.round((dataM.reduce((sum, d) => sum + d.AvgIMC_M, 0) / dataM.length) * 100) / 100;
    const overallAvgF = Math.round((dataF.reduce((sum, d) => sum + d.AvgIMC_F, 0) / dataF.length) * 100) / 100;

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div style={{ width: '100vw', height: '100vh' }} />;
    }

    return (
        <div id="main-content" style={{ width: '100vw', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0', backgroundColor: 'white' }}>

            <div style={{
                maxWidth: '900px',
                padding: '30px 40px',
                marginBottom: '40px',
                backgroundColor: '#f8f9fa',
                borderRadius: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
                <h1 style={{ fontSize: '1.8em', marginBottom: '20px', color: '#333' }}>
                    IMC de Medallistas Olímpicos de Oro
                </h1>

                <h2 style={{ fontSize: '1.3em', marginBottom: '15px', color: '#555' }}>
                    ¿Qué es el IMC?
                </h2>
                <p style={{ fontSize: '1em', lineHeight: '1.6', marginBottom: '20px', color: '#666' }}>
                    El <strong>Índice de Masa Corporal (IMC)</strong> es una medida que relaciona el peso y la altura
                    de una persona. Se utiliza comúnmente para evaluar si una persona tiene un peso saludable
                    en relación con su estatura.
                </p>

                <h2 style={{ fontSize: '1.3em', marginBottom: '15px', color: '#555' }}>
                    ¿Cómo se calcula?
                </h2>
                <div style={{
                    backgroundColor: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    textAlign: 'center',
                    marginBottom: '20px',
                    border: '1px solid #e0e0e0'
                }}>
                    <p style={{ fontSize: '1.4em', fontFamily: 'monospace', color: '#333' }}>
                        IMC = Peso (kg) / Altura² (m)
                    </p>
                    <p style={{ fontSize: '0.9em', color: '#888', marginTop: '10px' }}>
                        Ejemplo: Una persona de 70 kg y 1.75 m tiene un IMC de 70 / (1.75)² = <strong>22.86</strong>
                    </p>
                </div>

                <h2 style={{ fontSize: '1.3em', marginBottom: '15px', color: '#555' }}>
                    Sobre este análisis
                </h2>
                <p style={{ fontSize: '1em', lineHeight: '1.6', color: '#666' }}>
                    Este estudio analiza el IMC de los <strong>medallistas de oro olímpicos</strong> a lo largo
                    de la historia, desde 1896 hasta la actualidad. Los gráficos muestran cómo ha evolucionado
                    el IMC promedio, mínimo y máximo de los atletas de élite, separados por sexo.
                </p>
            </div>

            <p style={{ fontSize: '1.2em', fontWeight: 'bold', marginBottom: '10px' }}>Promedio Total Hombres: {overallAvgM}</p>
            <VictoryChart
                theme={VictoryTheme.material}
                width={1100}
                height={350}
                domain={{ x: [minYearM, maxYearM], y: [14, 50] }}
                domainPadding={{ x: 20 }}
            >
                <VictoryLegend
                    x={350}
                    y={10}
                    orientation="horizontal"
                    gutter={20}
                    data={[
                        { name: 'Hombres (min-max)', symbol: { fill: 'rgba(33, 150, 243, 0.3)' } },
                        { name: 'Promedio', symbol: { fill: '#1565C0' } },
                    ]}
                />
                <VictoryAxis
                    tickValues={yearsM}
                    tickFormat={(t) => t.toString()}
                    style={{ tickLabels: { angle: -45, fontSize: 8, textAnchor: 'end' } }}
                />
                <VictoryAxis dependentAxis label="IMC" style={{ axisLabel: { padding: 35 } }} />

                <VictoryLine
                    data={[{ x: 1952, y: 14 }, { x: 1952, y: 50 }]}
                    style={{ data: { stroke: "green", strokeWidth: 1, strokeDasharray: "4,4" } }}
                />
                <VictoryScatter
                    data={[{ x: 1952, y: 32 }]}
                    labels={() => "1952: Heavyweight +90kg sin límite"}
                    labelComponent={<VictoryLabel angle={-90} style={{ fontSize: 9, fill: "green" }} />}
                    style={{ data: { fill: "none" } }}
                />

                {segmentsM.map((segment, i) => (
                    <VictoryArea
                        key={`area-m-${i}`}
                        data={segment}
                        x="YearNum"
                        y="MaxIMC_M"
                        y0="MinIMC_M"
                        style={{ data: { fill: 'rgba(33, 150, 243, 0.3)', stroke: 'none' } }}
                    />
                ))}
                {segmentsM.map((segment, i) => (
                    <VictoryLine
                        key={`line-m-${i}`}
                        data={segment}
                        x="YearNum"
                        y="AvgIMC_M"
                        style={{ data: { stroke: '#1565C0', strokeWidth: 2 } }}
                    />
                ))}
            </VictoryChart>

            <p style={{ fontSize: '1.2em', fontWeight: 'bold', marginBottom: '10px' }}>Promedio Total Mujeres: {overallAvgF}</p>
            <VictoryChart
                theme={VictoryTheme.material}
                width={1100}
                height={350}
                domain={{ x: [minYearF, maxYearF], y: [14, 50] }}
                domainPadding={{ x: 20 }}
            >
                <VictoryLegend
                    x={350}
                    y={10}
                    orientation="horizontal"
                    gutter={20}
                    data={[
                        { name: 'Mujeres (min-max)', symbol: { fill: 'rgba(233, 30, 99, 0.3)' } },
                        { name: 'Promedio', symbol: { fill: '#AD1457' } },
                    ]}
                />
                <VictoryAxis
                    tickValues={yearsF}
                    tickFormat={(t) => t.toString()}
                    style={{ tickLabels: { angle: -45, fontSize: 8, textAnchor: 'end' } }}
                />
                <VictoryAxis dependentAxis label="IMC" style={{ axisLabel: { padding: 35 } }} />

                <VictoryLine
                    data={[{ x: 1920, y: 14 }, { x: 1920, y: 50 }]}
                    style={{ data: { stroke: "red", strokeWidth: 1, strokeDasharray: "4,4" } }}
                />
                <VictoryScatter
                    data={[{ x: 1920, y: 32 }]}
                    labels={() => "Figure Skating Mixed Pairs"}
                    labelComponent={<VictoryLabel angle={-90} style={{ fontSize: 10, fill: "red" }} />}
                    style={{ data: { fill: "none" } }}
                />
                <VictoryLine
                    data={[{ x: 1924, y: 14 }, { x: 1924, y: 50 }]}
                    style={{ data: { stroke: "red", strokeWidth: 1, strokeDasharray: "4,4" } }}
                />
                <VictoryScatter
                    data={[{ x: 1924, y: 32 }]}
                    labels={() => "Swimming Women's 4 x 100 metres"}
                    labelComponent={<VictoryLabel angle={-90} style={{ fontSize: 10, fill: "red" }} />}
                    style={{ data: { fill: "none" } }}
                />

                {segmentsF.map((segment, i) => (
                    <VictoryArea
                        key={`area-f-${i}`}
                        data={segment}
                        x="YearNum"
                        y="MaxIMC_F"
                        y0="MinIMC_F"
                        style={{ data: { fill: 'rgba(233, 30, 99, 0.3)', stroke: 'none' } }}
                    />
                ))}
                {segmentsF.map((segment, i) => (
                    <VictoryLine
                        key={`line-f-${i}`}
                        data={segment}
                        x="YearNum"
                        y="AvgIMC_F"
                        style={{ data: { stroke: '#AD1457', strokeWidth: 2 } }}
                    />
                ))}
            </VictoryChart>

            <h2 style={{ fontSize: '1.5em', fontWeight: 'bold', marginTop: '40px', marginBottom: '20px' }}>Deportista con Mayor IMC por Año</h2>
            <div style={{ display: 'flex', gap: '40px', maxWidth: '1100px', width: '100%' }}>
                <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.2em', fontWeight: 'bold', marginBottom: '10px', color: '#1565C0' }}>Hombres</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f5f5f5' }}>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '2px solid #1565C0' }}>Año</th>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '2px solid #1565C0' }}>Nombre</th>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '2px solid #1565C0' }}>Deporte</th>
                                <th style={{ padding: '8px', textAlign: 'right', borderBottom: '2px solid #1565C0' }}>IMC</th>
                            </tr>
                        </thead>
                        <tbody>
                            {maxIMCAthletes.filter(a => a.Sex === 'M').map((athlete, i) => (
                                <tr key={`max-m-${i}`} style={{
                                    backgroundColor: athlete.Sport === 'Weightlifting' ? '#fff3cd' : (i % 2 === 0 ? '#fff' : '#f9f9f9'),
                                    fontWeight: athlete.Sport === 'Weightlifting' ? 'bold' : 'normal'
                                }}>
                                    <td style={{ padding: '6px 8px', borderBottom: '1px solid #eee' }}>{athlete.Year}</td>
                                    <td style={{ padding: '6px 8px', borderBottom: '1px solid #eee' }}>{athlete.Name}</td>
                                    <td style={{ padding: '6px 8px', borderBottom: '1px solid #eee' }}>{athlete.Sport}</td>
                                    <td style={{ padding: '6px 8px', borderBottom: '1px solid #eee', textAlign: 'right' }}>{athlete.IMC}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.2em', fontWeight: 'bold', marginBottom: '10px', color: '#AD1457' }}>Mujeres</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f5f5f5' }}>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '2px solid #AD1457' }}>Año</th>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '2px solid #AD1457' }}>Nombre</th>
                                <th style={{ padding: '8px', textAlign: 'left', borderBottom: '2px solid #AD1457' }}>Deporte</th>
                                <th style={{ padding: '8px', textAlign: 'right', borderBottom: '2px solid #AD1457' }}>IMC</th>
                            </tr>
                        </thead>
                        <tbody>
                            {maxIMCAthletes.filter(a => a.Sex === 'F').map((athlete, i) => (
                                <tr key={`max-f-${i}`} style={{
                                    backgroundColor: athlete.Sport === 'Weightlifting' ? '#fff3cd' : (i % 2 === 0 ? '#fff' : '#f9f9f9'),
                                    fontWeight: athlete.Sport === 'Weightlifting' ? 'bold' : 'normal'
                                }}>
                                    <td style={{ padding: '6px 8px', borderBottom: '1px solid #eee' }}>{athlete.Year}</td>
                                    <td style={{ padding: '6px 8px', borderBottom: '1px solid #eee' }}>{athlete.Name}</td>
                                    <td style={{ padding: '6px 8px', borderBottom: '1px solid #eee' }}>{athlete.Sport}</td>
                                    <td style={{ padding: '6px 8px', borderBottom: '1px solid #eee', textAlign: 'right' }}>{athlete.IMC}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
