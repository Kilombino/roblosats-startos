import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.24:0',
  releaseNotes: {
    en_US: `Roblosats 0.9.24: on a phone with a short screen, the order page's ORDER / CONTRACT tabs no longer sit under the top bar's search button.`,
    es_ES: `Roblosats 0.9.24: en un móvil de pantalla baja, las pestañas ORDEN / CONTRATO de la página de la orden ya no quedan bajo el botón de búsqueda de la barra superior.`,
    de_DE: `Roblosats 0.9.24: Auf einem Handy mit kurzem Bildschirm liegen die Reiter ORDER / VERTRAG der Orderseite nicht mehr unter der Suchtaste der oberen Leiste.`,
    pl_PL: `Roblosats 0.9.24: na telefonie z niskim ekranem karty ZLECENIE / KONTRAKT na stronie zlecenia nie chowają się już pod przyciskiem wyszukiwania górnego paska.`,
    fr_FR: `Roblosats 0.9.24 : sur un téléphone à écran court, les onglets ORDRE / CONTRAT de la page d'ordre ne passent plus sous le bouton de recherche de la barre du haut.`,
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
