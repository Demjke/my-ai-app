import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "ИИ приложение",
    description: "ИИ приложение",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="ru">
            <body>
                <main>{children}</main>
            </body>
        </html>
    );
}
