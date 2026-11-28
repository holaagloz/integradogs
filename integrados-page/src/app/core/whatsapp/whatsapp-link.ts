import { OrigenWhatsApp } from '../content/content.model';
import { SITE_CONTENT } from '../content/site-content';

/** Enlace wa.me con el mensaje prellenado. `numero` va solo con dígitos y código de país. */
export function crearEnlaceWhatsApp(numero: string, mensaje: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

/** Enlace al WhatsApp de inscripciones con el mensaje propio de cada lugar de la página. */
export function enlaceWhatsAppDesde(origen: OrigenWhatsApp): string {
  return crearEnlaceWhatsApp(
    SITE_CONTENT.contacto.whatsapp.numero,
    SITE_CONTENT.llamado.mensajes[origen],
  );
}
