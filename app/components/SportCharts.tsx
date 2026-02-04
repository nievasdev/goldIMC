'use client';

import { useState, useEffect } from 'react';
import {
    VictoryChart,
    VictoryLine,
    VictoryAxis,
    VictoryVoronoiContainer,
    VictoryTooltip,
} from 'victory';

interface SportYearlyData {
    Year: string;
    Sport: string;
    Sex: string;
    AvgIMC: number;
    Count: number;
}

interface SportChartsProps {
    sportData: SportYearlyData[];
}

const SPORT_COLORS = [
    '#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd',
    '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf',
    '#aec7e8', '#ffbb78', '#98df8a', '#ff9896', '#c5b0d5',
];

export default function SportCharts({ sportData }: SportChartsProps) {
    const [mounted, setMounted] = useState(false);
    const [selectedSportsM, setSelectedSportsM] = useState<Set<string>>(new Set());
    const [selectedSportsF, setSelectedSportsF] = useState<Set<string>>(new Set());
    const [initializedM, setInitializedM] = useState(false);
    const [initializedF, setInitializedF] = useState(false);

    const sportDataM = sportData.filter(d => d.Sex === 'M');
    const sportDataF = sportData.filter(d => d.Sex === 'F');

    const getSportsWithData = (sData: SportYearlyData[]) => {
        const sportYearCounts = new Map<string, number>();
        sData.forEach(d => {
            sportYearCounts.set(d.Sport, (sportYearCounts.get(d.Sport) || 0) + 1);
        });
        return Array.from(sportYearCounts.entries())
            .filter(([, count]) => count >= 5)
            .map(([sport]) => sport)
            .sort();
    };

    const sportsM = getSportsWithData(sportDataM);
    const sportsF = getSportsWithData(sportDataF);

    const groupBySport = (sData: SportYearlyData[], sports: string[]) => {
        return sports.map(sport => ({
            sport,
            data: sData
                .filter(d => d.Sport === sport)
                .map(d => ({ x: parseInt(d.Year), y: d.AvgIMC, sport }))
                .sort((a, b) => a.x - b.x)
        }));
    };

    const sportGroupsM = groupBySport(sportDataM, sportsM);
    const sportGroupsF = groupBySport(sportDataF, sportsF);

    const allYears = [...new Set(sportData.map(d => parseInt(d.Year)))].sort((a, b) => a - b);
    const minYear = Math.min(...allYears);
    const maxYear = Math.max(...allYears);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!initializedM && sportsM.length > 0) {
            setSelectedSportsM(new Set(sportsM));
            setInitializedM(true);
        }
    }, [sportsM, initializedM]);

    useEffect(() => {
        if (!initializedF && sportsF.length > 0) {
            setSelectedSportsF(new Set(sportsF));
            setInitializedF(true);
        }
    }, [sportsF, initializedF]);

    const toggleSportM = (sport: string) => {
        setSelectedSportsM(prev => {
            const newSet = new Set(prev);
            if (newSet.has(sport)) {
                newSet.delete(sport);
            } else {
                newSet.add(sport);
            }
            return newSet;
        });
    };

    const toggleSportF = (sport: string) => {
        setSelectedSportsF(prev => {
            const newSet = new Set(prev);
            if (newSet.has(sport)) {
                newSet.delete(sport);
            } else {
                newSet.add(sport);
            }
            return newSet;
        });
    };

    if (!mounted) {
        return <div style={{ width: '100vw', height: '100vh' }} />;
    }

    return (
        <div style={{ width: '100vw', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0' }}>
            <h2 style={{ fontSize: '1.5em', fontWeight: 'bold', marginTop: '20px', marginBottom: '10px' }}>IMC Promedio por Deporte - Hombres</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', maxWidth: '1100px', marginBottom: '10px' }}>
                {sportGroupsM.map((group, i) => (
                    <button
                        key={`toggle-m-${i}`}
                        onClick={() => toggleSportM(group.sport)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '10px',
                            padding: '4px 8px',
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            backgroundColor: selectedSportsM.has(group.sport) ? '#fff' : '#f0f0f0',
                            opacity: selectedSportsM.has(group.sport) ? 1 : 0.5,
                        }}
                    >
                        <div style={{
                            width: '12px',
                            height: '12px',
                            backgroundColor: SPORT_COLORS[i % SPORT_COLORS.length],
                            marginRight: '4px',
                            opacity: selectedSportsM.has(group.sport) ? 1 : 0.3,
                        }} />
                        {group.sport}
                    </button>
                ))}
            </div>
            <VictoryChart
                width={1100}
                height={400}
                domain={{ x: [minYear, maxYear], y: [18, 40] }}
                domainPadding={{ x: 20 }}
                containerComponent={
                    <VictoryVoronoiContainer
                        labels={({ datum }) => `${datum.sport}\nAño: ${datum.x}\nIMC: ${datum.y}`}
                        labelComponent={
                            <VictoryTooltip
                                style={{ fontSize: 10 }}
                                flyoutStyle={{ fill: 'white', stroke: '#ccc' }}
                            />
                        }
                    />
                }
            >
                <VictoryAxis
                    tickValues={allYears}
                    tickFormat={(t) => t.toString()}
                    style={{ tickLabels: { angle: -45, fontSize: 8, textAnchor: 'end' } }}
                />
                <VictoryAxis dependentAxis label="IMC" style={{ axisLabel: { padding: 35 } }} />
                {sportGroupsM.map((group, i) => (
                    selectedSportsM.has(group.sport) && (
                        <VictoryLine
                            key={`sport-m-${i}`}
                            data={group.data}
                            style={{ data: { stroke: SPORT_COLORS[i % SPORT_COLORS.length], strokeWidth: 1.5 } }}
                        />
                    )
                ))}
            </VictoryChart>

            <h2 style={{ fontSize: '1.5em', fontWeight: 'bold', marginTop: '40px', marginBottom: '10px' }}>IMC Promedio por Deporte - Mujeres</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', maxWidth: '1100px', marginBottom: '10px' }}>
                {sportGroupsF.map((group, i) => (
                    <button
                        key={`toggle-f-${i}`}
                        onClick={() => toggleSportF(group.sport)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '10px',
                            padding: '4px 8px',
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            backgroundColor: selectedSportsF.has(group.sport) ? '#fff' : '#f0f0f0',
                            opacity: selectedSportsF.has(group.sport) ? 1 : 0.5,
                        }}
                    >
                        <div style={{
                            width: '12px',
                            height: '12px',
                            backgroundColor: SPORT_COLORS[i % SPORT_COLORS.length],
                            marginRight: '4px',
                            opacity: selectedSportsF.has(group.sport) ? 1 : 0.3,
                        }} />
                        {group.sport}
                    </button>
                ))}
            </div>
            <VictoryChart
                width={1100}
                height={400}
                domain={{ x: [minYear, maxYear], y: [18, 40] }}
                domainPadding={{ x: 20 }}
                containerComponent={
                    <VictoryVoronoiContainer
                        labels={({ datum }) => `${datum.sport}\nAño: ${datum.x}\nIMC: ${datum.y}`}
                        labelComponent={
                            <VictoryTooltip
                                style={{ fontSize: 10 }}
                                flyoutStyle={{ fill: 'white', stroke: '#ccc' }}
                            />
                        }
                    />
                }
            >
                <VictoryAxis
                    tickValues={allYears}
                    tickFormat={(t) => t.toString()}
                    style={{ tickLabels: { angle: -45, fontSize: 8, textAnchor: 'end' } }}
                />
                <VictoryAxis dependentAxis label="IMC" style={{ axisLabel: { padding: 35 } }} />
                {sportGroupsF.map((group, i) => (
                    selectedSportsF.has(group.sport) && (
                        <VictoryLine
                            key={`sport-f-${i}`}
                            data={group.data}
                            style={{ data: { stroke: SPORT_COLORS[i % SPORT_COLORS.length], strokeWidth: 1.5 } }}
                        />
                    )
                ))}
            </VictoryChart>
        </div>
    );
}
