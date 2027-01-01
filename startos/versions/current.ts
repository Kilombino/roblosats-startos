import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.23:0',
  releaseNotes: {
    en_US: `Roblosats 0.9.23: Lightning or on-chain at a glance (the gold coin, or the gold coin with the winged bolt, on every order; "BTC on-chain" / "BTC over Lightning" in the order and trade screens); the agreed amount of a 丰 sat order paid in Spamcoin stays fixed during the trade.`,
    es_ES: `Roblosats 0.9.23: Lightning u on-chain de un vistazo (la moneda de oro, o la moneda de oro con el rayo alado, en cada orden; «BTC on-chain» / «BTC por Lightning» en la orden y el intercambio); la cantidad acordada de una orden 丰 sat pagada en Spamcoin queda fija durante el intercambio.`,
    de_DE: `Roblosats 0.9.23: Lightning oder on-chain auf einen Blick (die goldene Münze bzw. die goldene Münze mit geflügeltem Blitz bei jeder Order; „BTC on-chain“ / „BTC über Lightning“ in Order und Handel); der vereinbarte Betrag einer 丰-sat-Order in Spamcoin bleibt während des Handels fest.`,
    pl_PL: `Roblosats 0.9.23: Lightning lub on-chain na pierwszy rzut oka (złota moneta albo złota moneta z uskrzydloną błyskawicą przy każdym zleceniu; „BTC on-chain” / „BTC przez Lightning” w zleceniu i wymianie); uzgodniona kwota zlecenia 丰 sat płaconego w Spamcoin pozostaje stała w trakcie wymiany.`,
    fr_FR: `Roblosats 0.9.23 : Lightning ou on-chain d'un coup d'œil (la pièce d'or, ou la pièce d'or avec l'éclair ailé, sur chaque ordre ; « BTC on-chain » / « BTC via Lightning » dans l'ordre et l'échange) ; le montant convenu d'un ordre 丰 sat payé en Spamcoin reste fixe pendant l'échange.`,
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
