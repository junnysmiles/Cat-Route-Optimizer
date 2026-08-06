import type { Metadata } from 'next';
import MUIProvider from './theme-provider';

export const metadata: Metadata = {
  title: 'Pet-Sitter Cat Route Optimizer',
  description: 'Graph Pathfinding & Priority Queue Visualization',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MUIProvider>
          {children}
        </MUIProvider>
      </body>
    </html>
  );
}