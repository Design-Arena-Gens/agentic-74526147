import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'PokéCards - Boutique de Cartes Pokémon',
  description: 'Achetez et vendez vos cartes Pokémon préférées',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
