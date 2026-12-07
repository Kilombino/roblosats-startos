import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.18:0',
  releaseNotes: {
    en_US: `Roblosats 0.9.18: search (go to an order by its link) is always on screen, on every page: a Search tab in the bottom bar on wide screens and a search button at the top on phones, plus the search button next to the book's filters. The depth chart says "No orders found" on an empty book, and the amount fields explain why they turn red.`,
    es_ES: `Roblosats 0.9.18: la búsqueda (ir a una orden por su enlace) está siempre a la vista, en todas las páginas: pestaña Buscar en la barra de abajo en pantallas anchas y botón de búsqueda arriba en el móvil, además del botón junto a los filtros del libro. El gráfico de profundidad dice "No se encontraron órdenes" con el libro vacío y los campos de importe explican por qué se ponen en rojo.`,
    de_DE: `Roblosats 0.9.18: die Suche (zu einer Order über ihren Link) ist auf jeder Seite sichtbar: ein Such-Tab in der unteren Leiste auf breiten Bildschirmen und ein Suchknopf oben auf dem Handy. Das Tiefendiagramm zeigt bei leerem Orderbuch "Keine Orders gefunden", und die Betragsfelder erklären, warum sie rot werden.`,
    pl_PL: `Roblosats 0.9.18: wyszukiwanie (przejście do zlecenia po linku) jest zawsze widoczne na każdej stronie: zakładka Szukaj na dolnym pasku na szerokich ekranach i przycisk wyszukiwania u góry na telefonie. Wykres głębokości pokazuje "Nie znaleziono zleceń" przy pustej księdze, a pola kwoty wyjaśniają, dlaczego są czerwone.`,
    fr_FR: `Roblosats 0.9.18 : la recherche (aller à un ordre par son lien) est toujours visible, sur chaque page : un onglet Rechercher dans la barre du bas sur grand écran et un bouton de recherche en haut sur téléphone. Le graphique de profondeur indique "Aucun ordre trouvé" quand le carnet est vide, et les champs de montant expliquent pourquoi ils passent au rouge.`,
  },
  migrations: {},
})
