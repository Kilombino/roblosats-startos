import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.22:0',
  releaseNotes: {
    en_US: `Roblosats 0.9.22: coins as icons (the gold ₿ coin for Bitcoin, the black ₿ coin for Spamcoin, a small winged bolt over Lightning) on amounts, payment methods, currencies and the trade summary; taking a 丰 sat range order, what you send and receive and the bond now show the amount being taken, not the order's maximum.`,
    es_ES:
      'Roblosats 0.9.22: las monedas como iconos (la moneda de oro ₿ para Bitcoin, la negra ₿ para Spamcoin, un pequeño rayo con alas sobre Lightning) en cantidades, métodos de pago, divisas y el resumen del intercambio; al tomar una orden 丰 sat con rango, lo que envías y recibes y la fianza muestran la cantidad que tomas, no el máximo de la orden.',
    de_DE:
      'Roblosats 0.9.22: Münzen als Symbole (die goldene ₿-Münze für Bitcoin, die schwarze ₿-Münze für Spamcoin, ein kleiner geflügelter Blitz über Lightning) bei Beträgen, Zahlungsmethoden, Währungen und der Handelsübersicht; beim Annehmen einer 丰-sat-Order mit Spanne zeigen Senden, Empfangen und die Kaution den angenommenen Betrag, nicht das Maximum.',
    pl_PL:
      'Roblosats 0.9.22: monety jako ikony (złota moneta ₿ dla Bitcoina, czarna ₿ dla Spamcoina, mała uskrzydlona błyskawica nad Lightning) przy kwotach, metodach płatności, walutach i podsumowaniu wymiany; przy przyjmowaniu zlecenia 丰 sat z zakresem to, co wysyłasz i otrzymujesz, oraz kaucja pokazują przyjmowaną kwotę, a nie maksimum zlecenia.',
    fr_FR: `Roblosats 0.9.22 : les pièces en icônes (la pièce d'or ₿ pour Bitcoin, la noire ₿ pour Spamcoin, un petit éclair ailé sur Lightning) sur les montants, les moyens de paiement, les devises et le résumé de l'échange ; en prenant un ordre 丰 sat à plage, ce que vous envoyez et recevez et la caution montrent le montant pris, pas le maximum de l'ordre.`,
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
