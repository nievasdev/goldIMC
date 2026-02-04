'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function Nav() {
    const pathname = usePathname();

    const linkStyle = (path: string) => ({
        padding: '10px 20px',
        textDecoration: 'none',
        color: pathname === path ? '#1565C0' : '#333',
        fontWeight: pathname === path ? 'bold' as const : 'normal' as const,
        borderBottom: pathname === path ? '3px solid #1565C0' : '3px solid transparent',
    });

    const downloadPDF = async () => {
        const element = document.getElementById('main-content');
        if (!element) return;

        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
        const imgX = (pdfWidth - imgWidth * ratio) / 2;

        let heightLeft = imgHeight * ratio;
        let position = 0;

        pdf.addImage(imgData, 'PNG', imgX, position, imgWidth * ratio, imgHeight * ratio);
        heightLeft -= pdfHeight;

        while (heightLeft > 0) {
            position = heightLeft - imgHeight * ratio;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', imgX, position, imgWidth * ratio, imgHeight * ratio);
            heightLeft -= pdfHeight;
        }

        pdf.save('IMC_Medallistas_Olimpicos.pdf');
    };

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 40px',
            backgroundColor: '#f5f5f5',
            borderBottom: '1px solid #ddd',
            position: 'sticky',
            top: 0,
            zIndex: 100,
        }}>
            <div style={{ display: 'flex', gap: '20px' }}>
                <Link href="/" style={linkStyle('/')}>
                    Resumen General
                </Link>
                <Link href="/deportes" style={linkStyle('/deportes')}>
                    Por Deporte
                </Link>
                <Link href="/comparar" style={linkStyle('/comparar')}>
                    Compararme
                </Link>
            </div>

            {pathname === '/' && (
                <button
                    onClick={downloadPDF}
                    style={{
                        padding: '8px 16px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                    }}
                >
                    Descargar PDF
                </button>
            )}
        </nav>
    );
}
