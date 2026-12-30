import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.19:0',
  releaseNotes: {
    en_US: `Roblosats 0.9.19: the Nostr relays reconnect more reliably (a silent relay is detected and opened again) and the order book shows how many relays are connected; the book no longer loses open orders when there are many status updates. Taking an order with a used robot shows the order description first, the map tiles load again and the chat in API mode refreshes on its own.`,
    es_ES: `Roblosats 0.9.19: los relays de Nostr se reconectan mejor (un relay que se queda callado se detecta y se vuelve a abrir) y el libro muestra cuántos relays hay conectados; el libro ya no pierde órdenes abiertas cuando hay muchas actualizaciones de estado. Al tomar una orden con un robot usado se ve antes la descripción de la orden, el mapa vuelve a cargar sus teselas y el chat en modo API se actualiza solo.`,
    de_DE: `Roblosats 0.9.19: Die Nostr-Relays verbinden sich zuverlässiger neu (ein stilles Relay wird erkannt und neu geöffnet), und das Orderbuch zeigt, wie viele Relays verbunden sind; bei vielen Statusänderungen gehen keine offenen Orders mehr verloren. Beim Annehmen einer Order mit einem benutzten Roboter erscheint zuerst die Beschreibung, die Kartenkacheln laden wieder.`,
    pl_PL: `Roblosats 0.9.19: przekaźniki Nostr łączą się ponownie niezawodniej (cichy przekaźnik jest wykrywany i otwierany ponownie), a księga pokazuje, ile przekaźników jest połączonych; przy wielu zmianach statusu księga nie gubi już otwartych zleceń. Przy przyjmowaniu zlecenia używanym robotem najpierw widać opis, kafelki mapy znów się ładują.`,
    fr_FR: `Roblosats 0.9.19 : les relais Nostr se reconnectent mieux (un relais muet est détecté et rouvert) et le carnet indique combien de relais sont connectés ; le carnet ne perd plus d'ordres ouverts quand il y a beaucoup de mises à jour de statut. En prenant un ordre avec un robot déjà utilisé, la description de l'ordre s'affiche d'abord, et les tuiles de la carte se chargent à nouveau.`,
  },
  migrations: {},
})
