import { Oswald, Orbitron, Playfair_Display } from "next/font/google";

export const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: 'swap' });
