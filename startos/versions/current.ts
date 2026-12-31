import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.21:0',
  releaseNotes: {
    en_US: `Roblosats 0.9.21: a visible "Collaborative cancel" button in the trade chat (before the payment is marked as sent); the confirmation warns the buyer not to accept or ask if the payment was already sent, and the seller to accept only if no payment arrived; "Keep trading" is the prominent choice and accepting is never the default; after "Confirm sent" cancelling by agreement is never offered.`,
    es_ES: `Roblosats 0.9.21: botón visible de «Cancelación colaborativa» en el chat del intercambio (antes de marcar el pago como enviado); la confirmación avisa al comprador de que no acepte ni la pida si ya ha enviado el pago, y al vendedor de que solo acepte si no ha llegado ningún pago; «Seguir con el intercambio» es la opción destacada y aceptar nunca es la opción por defecto; tras «Confirmar enviado» nunca se ofrece cancelar de mutuo acuerdo.`,
    de_DE: `Roblosats 0.9.21: ein sichtbarer Knopf "Gemeinsamer Abbruch" im Chat (bevor die Zahlung als gesendet markiert ist); die Bestätigung warnt den Käufer, nicht anzunehmen oder anzufragen, wenn er schon gezahlt hat, und den Verkäufer, nur anzunehmen, wenn keine Zahlung eingegangen ist; "Weiterhandeln" ist die hervorgehobene Wahl; nach "Gesendet bestätigen" wird kein gemeinsamer Abbruch mehr angeboten.`,
    pl_PL: `Roblosats 0.9.21: widoczny przycisk "Wspólne anulowanie" w czacie (zanim płatność zostanie oznaczona jako wysłana); potwierdzenie ostrzega kupującego, by nie akceptował ani nie prosił, jeśli już zapłacił, a sprzedającego, by akceptował tylko, gdy nie dotarła żadna płatność; "Kontynuuj wymianę" jest wyróżnione; po "Potwierdź wysłanie" anulowanie za porozumieniem nie jest już oferowane.`,
    fr_FR: `Roblosats 0.9.21 : un bouton visible "Annulation collaborative" dans le chat (avant que le paiement soit marqué comme envoyé) ; la confirmation avertit l'acheteur de ne pas accepter ni demander s'il a déjà payé, et le vendeur de n'accepter que si aucun paiement n'est arrivé ; "Continuer l'échange" est le choix mis en avant ; après "Confirmer l'envoi", l'annulation d'un commun accord n'est plus proposée.`,
  },
  migrations: {},
})
