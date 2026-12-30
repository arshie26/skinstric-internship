import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import './globals.css';
import { CameraProvider } from '../redux/camera-context';

const interTight = Inter_Tight({
    variable: "--font-inter-tight",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Skinstric",
    description: "Sophisticated skincare",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={interTight.variable}>
            <body className="bg-paper font-sans text-ink antialiased">
                <CameraProvider>
                    {children}
                </CameraProvider>
            </body>
        </html>
    );
}
