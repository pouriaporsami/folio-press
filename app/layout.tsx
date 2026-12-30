import './styles.css';
export const metadata = { "title": "Folio Press", "description": "Browse an independent poster shop and assemble a print order.", "openGraph": { "title": "Folio Press", "description": "Browse an independent poster shop and assemble a print order." } };
export default function Layout({ children }: {
    children: React.ReactNode;
}) { return <html lang="en"><body>{children}</body></html>; }
