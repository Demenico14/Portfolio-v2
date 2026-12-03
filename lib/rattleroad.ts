import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const RATTLE_ROAD_PACKAGE = "com.mdl.rattleroad";

// Google Play listing for Rattle Road. While the game is in testing, the listing only works for
// people who have opted in as testers. Once it's public, set RATTLE_ROAD_PLAY_LIVE to true so the
// main buttons say "Get it on Google Play" instead of pointing at the tester section.
export const RATTLE_ROAD_PLAY_URL = `https://play.google.com/store/apps/details?id=${RATTLE_ROAD_PACKAGE}`;
export const RATTLE_ROAD_PLAY_LIVE = false;

// Google Play testing opt-in page.
export const RATTLE_ROAD_TESTING_URL = `https://play.google.com/apps/testing/${RATTLE_ROAD_PACKAGE}`;

export const RATTLE_ROAD_CONTACT_EMAIL = "mushayidominic@gmail.com";

// No [ref] tag here: the person types their Gmail at the end of the message.
export const RATTLE_ROAD_TESTER_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi MDL, I'd like to be a tester for Rattle Road. The Gmail I use on Google Play is: ",
)}`;

export const RATTLE_ROAD_TESTER_EMAIL_URL = `mailto:${RATTLE_ROAD_CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Rattle Road tester",
)}&body=${encodeURIComponent("Hi MDL, I'd like to be a tester for Rattle Road. The Gmail I use on Google Play is: ")}`;
