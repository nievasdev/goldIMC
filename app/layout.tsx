import Nav from './components/Nav';

export const metadata = {
  title: 'IMC Gold Medalists',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <Nav />
        {children}
      </body>
    </html>
  );
}
