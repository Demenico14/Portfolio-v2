import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const RATTLE_ROAD_PACKAGE = "com.mdl.rattleroad";

// Google Play listing for Rattle Road. While the game is in early access (open testing), the
// listing works for anyone who has joined from the testing page. Once it's publicly released, set
// RATTLE_ROAD_PLAY_LIVE to true so the main buttons say "Get it on Google Play" instead of
// pointing at early access.
export const RATTLE_ROAD_PLAY_URL = `https://play.google.com/store/apps/details?id=${RATTLE_ROAD_PACKAGE}`;
export const RATTLE_ROAD_PLAY_LIVE = false;

// Google Play open-testing (early access) opt-in page.
export const RATTLE_ROAD_TESTING_URL = `https://play.google.com/apps/testing/${RATTLE_ROAD_PACKAGE}`;

export const RATTLE_ROAD_CONTACT_EMAIL = "mushayidominic@gmail.com";

const FEEDBACK_MESSAGE = "Hi MDL, here's my Rattle Road early access feedback: ";

// No [ref] tag here: the person types their feedback at the end of the message.
export const RATTLE_ROAD_FEEDBACK_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(FEEDBACK_MESSAGE)}`;

export const RATTLE_ROAD_FEEDBACK_EMAIL_URL = `mailto:${RATTLE_ROAD_CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Rattle Road early access feedback",
)}&body=${encodeURIComponent(FEEDBACK_MESSAGE)}`;
