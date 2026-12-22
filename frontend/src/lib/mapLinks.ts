import { contacts } from '../data/content'

// Where the office is, on the maps people use. Google opens the agency's own
// card (reviews, hours, directions); the coordinates are its fallback when the
// id cannot be resolved. Yandex has no card yet, so it gets a pin on the spot.

const { lat, lng, googlePlaceId } = contacts.map

export const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}&query_place_id=${googlePlaceId}`

/** Yandex takes the longitude first. */
export const YANDEX_MAPS_URL = `https://yandex.ru/maps/?ll=${lng}%2C${lat}&pt=${lng}%2C${lat}&z=17`
