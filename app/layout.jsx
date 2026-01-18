import "./globals.css";
export const metadata = {
 title: "Mi Proyecto",
 description: "Landing",
 };
export default function RootLayout({ children }) {
 return (
 <html lang="es">
 <body>{children}</body>
 </html>
 );
 }
