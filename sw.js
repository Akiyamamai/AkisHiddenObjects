// Service worker for Aki's Little Puzzles (Task 30). Keeps a copy of the whole game so it plays offline.
//
// This is a template: the build (offlineSupport() in vite.config.ts) fills in BUILD and FILES and
// writes the result to dist/sw.js. It is never used by the dev server.
//
// - Install: save every game file into a cache named after this build.
// - Requests for the game's own files are answered from that saved copy (fast, works offline);
//   anything not saved (other sites, like the artist link) goes to the network as usual.
// - A new build means a new sw.js: the browser installs it next to the old one and it WAITS,
//   so a round in progress is never swapped out underneath you. The page shows
//   "New version available — tap to refresh"; tapping sends SKIP_WAITING, the new worker takes
//   over, and the page reloads onto the new build. Old caches are then removed.

const BUILD = '0.1.0-e8e8b6589b';
const FILES = [
  "./",
  "bundle/index-D-9KaNE3.js",
  "bundle/index-n9MzXsT5.css",
  "bundle/nunito-latin-variable-BzFMHfZw.woff2",
  "bundle/phaser-BdPmfaKR.js",
  "bundle/rolldown-runtime-WkwZ5CU-.js",
  "icons/apple-touch-icon.png",
  "icons/favicon-16.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-192.png",
  "icons/maskable-512.png",
  "index.html",
  "licenses/Nunito-OFL.txt",
  "manifest.webmanifest",
  "menu/hero.png",
  "scenes/birthday/hotspots.json",
  "scenes/birthday/icons/scene_autumn-kanji.png",
  "scenes/birthday/icons/scene_big-orange-fox.png",
  "scenes/birthday/icons/scene_blue-fox-tilting-left.png",
  "scenes/birthday/icons/scene_blue-fox-tilting-right.png",
  "scenes/birthday/icons/scene_dark-blue-fox.png",
  "scenes/birthday/icons/scene_green-bubble.png",
  "scenes/birthday/icons/scene_little-blue-fox.png",
  "scenes/birthday/icons/scene_little-mint-fox.png",
  "scenes/birthday/icons/scene_little-orange-fox.png",
  "scenes/birthday/icons/scene_mint-fox-with-pink-gem.png",
  "scenes/birthday/icons/scene_orange-fox-with-blue-gem.png",
  "scenes/birthday/icons/scene_pink-bubbles.png",
  "scenes/birthday/icons/scene_pink-foxes.png",
  "scenes/birthday/icons/scene_purple-fox.png",
  "scenes/birthday/icons/scene_purple-gem.png",
  "scenes/birthday/icons/scene_red-fox-with-green-gem.png",
  "scenes/birthday/icons/scene_red-fox-with-orange-gem.png",
  "scenes/birthday/icons/scene_tilted-mint-fox.png",
  "scenes/birthday/icons/scene_yellow-fox.png",
  "scenes/birthday/scene.png",
  "scenes/birthday/thumb.png",
  "scenes/dnd/hotspots.json",
  "scenes/dnd/icons/scene_archer-drawing-a-bow.png",
  "scenes/dnd/icons/scene_bald-monk.png",
  "scenes/dnd/icons/scene_bear-druid.png",
  "scenes/dnd/icons/scene_bearded-sage-with-log-in-sign.png",
  "scenes/dnd/icons/scene_boss-toad.png",
  "scenes/dnd/icons/scene_bowl-cut-boy-with-scroll.png",
  "scenes/dnd/icons/scene_boy-with-potion-bottles.png",
  "scenes/dnd/icons/scene_bunny-doodle.png",
  "scenes/dnd/icons/scene_cat-eared-mage.png",
  "scenes/dnd/icons/scene_flute-player.png",
  "scenes/dnd/icons/scene_fox-hood-archer.png",
  "scenes/dnd/icons/scene_girl-in-a-pointy-hood.png",
  "scenes/dnd/icons/scene_gravestone.png",
  "scenes/dnd/icons/scene_hammer-warrior.png",
  "scenes/dnd/icons/scene_hooded-alchemist.png",
  "scenes/dnd/icons/scene_knight-by-the-door.png",
  "scenes/dnd/icons/scene_knight-with-shield.png",
  "scenes/dnd/icons/scene_leaping-fighter.png",
  "scenes/dnd/icons/scene_little-frog.png",
  "scenes/dnd/icons/scene_lute-player-in-a-cap.png",
  "scenes/dnd/icons/scene_mage-with-orb-staff.png",
  "scenes/dnd/icons/scene_masked-ninja.png",
  "scenes/dnd/icons/scene_necromancer-with-skeleton.png",
  "scenes/dnd/icons/scene_penguin-summoner.png",
  "scenes/dnd/icons/scene_ponytail-fairy.png",
  "scenes/dnd/icons/scene_roaring-werewolf.png",
  "scenes/dnd/icons/scene_rogue-with-dagger.png",
  "scenes/dnd/icons/scene_singing-bard.png",
  "scenes/dnd/icons/scene_sitting-archer.png",
  "scenes/dnd/icons/scene_spear-fighter.png",
  "scenes/dnd/icons/scene_spiky-haired-hero-with-chick.png",
  "scenes/dnd/icons/scene_swordsman-with-falling-leaves.png",
  "scenes/dnd/icons/scene_swordsman-with-raised-sword.png",
  "scenes/dnd/icons/scene_witch-hat-wizard.png",
  "scenes/dnd/icons/scene_zooming-ghost.png",
  "scenes/dnd/scene.png",
  "scenes/dnd/thumb.png",
  "scenes/maze/icons/scene_alicexiv.png",
  "scenes/maze/icons/scene_food_alicexiv.png",
  "scenes/maze/icons/scene_food_littleforest.png",
  "scenes/maze/icons/scene_food_meeelicious.png",
  "scenes/maze/icons/scene_food_miloorpepsi.png",
  "scenes/maze/icons/scene_food_mrkoffing3.png",
  "scenes/maze/icons/scene_food_nabdulew.png",
  "scenes/maze/icons/scene_food_ngnlyaya.png",
  "scenes/maze/icons/scene_food_ohmyharuki.png",
  "scenes/maze/icons/scene_food_starhealer24.png",
  "scenes/maze/icons/scene_food_tangy_tang.png",
  "scenes/maze/icons/scene_littleforest.png",
  "scenes/maze/icons/scene_meeelicious.png",
  "scenes/maze/icons/scene_miloorpepsi.png",
  "scenes/maze/icons/scene_mrkoffing3.png",
  "scenes/maze/icons/scene_nabdulew.png",
  "scenes/maze/icons/scene_ngnlyaya.png",
  "scenes/maze/icons/scene_ohmyharuki.png",
  "scenes/maze/icons/scene_starhealer24.png",
  "scenes/maze/icons/scene_tangy_tang.png",
  "scenes/maze/maze.json",
  "scenes/maze/scene.png",
  "scenes/maze/thumb.png",
  "scenes/maze/walk.png",
  "scenes/oddone/grid1.png",
  "scenes/oddone/grid2.png",
  "scenes/oddone/grid3.png",
  "scenes/oddone/grid4.png",
  "scenes/oddone/grid5.png",
  "scenes/oddone/grid6.png",
  "scenes/oddone/oddone.json",
  "scenes/oddone/thumb.png",
  "scenes/shrine/hotspots.json",
  "scenes/shrine/icons/scene_birthday-cake-slice.png",
  "scenes/shrine/icons/scene_bow-and-arrow.png",
  "scenes/shrine/icons/scene_bread-ice-cream.png",
  "scenes/shrine/icons/scene_bread-rolls.png",
  "scenes/shrine/icons/scene_bunny.png",
  "scenes/shrine/icons/scene_cake-slice-in-the-snow.png",
  "scenes/shrine/icons/scene_cake-slice-with-a-candle.png",
  "scenes/shrine/icons/scene_camera-on-a-tripod.png",
  "scenes/shrine/icons/scene_car-icon.png",
  "scenes/shrine/icons/scene_cat-pizza.png",
  "scenes/shrine/icons/scene_cheesecake.png",
  "scenes/shrine/icons/scene_chocolate-cake-slice.png",
  "scenes/shrine/icons/scene_coffee-cup.png",
  "scenes/shrine/icons/scene_croissant.png",
  "scenes/shrine/icons/scene_donut-on-a-napkin.png",
  "scenes/shrine/icons/scene_donut-on-the-little-table.png",
  "scenes/shrine/icons/scene_donut-tower.png",
  "scenes/shrine/icons/scene_egg-tarts.png",
  "scenes/shrine/icons/scene_fox-tail-shiba.png",
  "scenes/shrine/icons/scene_fox-with-2-potato.png",
  "scenes/shrine/icons/scene_fox-with-star-hair-clip.png",
  "scenes/shrine/icons/scene_frosted-cake.png",
  "scenes/shrine/icons/scene_fruit-cart-parasol.png",
  "scenes/shrine/icons/scene_glasses-shiba.png",
  "scenes/shrine/icons/scene_gramophone.png",
  "scenes/shrine/icons/scene_half-a-pie.png",
  "scenes/shrine/icons/scene_kitten-cookie.png",
  "scenes/shrine/icons/scene_knife.png",
  "scenes/shrine/icons/scene_laptop.png",
  "scenes/shrine/icons/scene_macaron-tower.png",
  "scenes/shrine/icons/scene_maple-leaf.png",
  "scenes/shrine/icons/scene_music-loving-shiba.png",
  "scenes/shrine/icons/scene_mustached-shiba-with-a-fork.png",
  "scenes/shrine/icons/scene_phone.png",
  "scenes/shrine/icons/scene_picnic-basket.png",
  "scenes/shrine/icons/scene_pie-slice.png",
  "scenes/shrine/icons/scene_popsicles.png",
  "scenes/shrine/icons/scene_rice-ball.png",
  "scenes/shrine/icons/scene_sandwich.png",
  "scenes/shrine/icons/scene_sauce-bottle.png",
  "scenes/shrine/icons/scene_shark-hood-shiba.png",
  "scenes/shrine/icons/scene_shiba-in-a-hood-and-scarf.png",
  "scenes/shrine/icons/scene_shiba-on-a-sled.png",
  "scenes/shrine/icons/scene_shiba-with-hair-clip.png",
  "scenes/shrine/icons/scene_snowman.png",
  "scenes/shrine/icons/scene_special-boba-tea.png",
  "scenes/shrine/icons/scene_stack-of-mochi.png",
  "scenes/shrine/icons/scene_starry-car-with-a-cat-face.png",
  "scenes/shrine/icons/scene_startled-shiba-at-the-laptop.png",
  "scenes/shrine/icons/scene_tacos.png",
  "scenes/shrine/icons/scene_think-fox.png",
  "scenes/shrine/icons/scene_top-hat.png",
  "scenes/shrine/icons/scene_torii-gate.png",
  "scenes/shrine/icons/scene_tuxedo-fox.png",
  "scenes/shrine/icons/scene_two-tarts-on-the-blanket.png",
  "scenes/shrine/icons/scene_winged-shiba.png",
  "scenes/shrine/scene.png",
  "scenes/shrine/thumb.png",
  "scenes/subtember/hotspots.json",
  "scenes/subtember/icons/scene_angel-cat-with-a-halo.png",
  "scenes/subtember/icons/scene_black-cat.png",
  "scenes/subtember/icons/scene_blue-cat-by-the-sea.png",
  "scenes/subtember/icons/scene_calico-cat-with-a-coconut-drink.png",
  "scenes/subtember/icons/scene_cat-with-a-game-controller.png",
  "scenes/subtember/icons/scene_cat-with-a-jar.png",
  "scenes/subtember/icons/scene_cat-with-a-red-bow.png",
  "scenes/subtember/icons/scene_cat-with-a-slime-on-its-head.png",
  "scenes/subtember/icons/scene_cat-with-bunny-ears.png",
  "scenes/subtember/icons/scene_cat-with-headphones.png",
  "scenes/subtember/icons/scene_cherry-blossom-fox.png",
  "scenes/subtember/icons/scene_clown-with-a-balloon.png",
  "scenes/subtember/icons/scene_crying-blue-cat.png",
  "scenes/subtember/icons/scene_fire-and-ice-fox.png",
  "scenes/subtember/icons/scene_fox-with-a-skull-mark.png",
  "scenes/subtember/icons/scene_fox-with-a-star.png",
  "scenes/subtember/icons/scene_fox-with-feathers.png",
  "scenes/subtember/icons/scene_fox-with-hooks.png",
  "scenes/subtember/icons/scene_fox-with-many-tails.png",
  "scenes/subtember/icons/scene_green-cat-with-a-headband.png",
  "scenes/subtember/icons/scene_green-cats.png",
  "scenes/subtember/icons/scene_grey-fox-on-purple.png",
  "scenes/subtember/icons/scene_maid-cat.png",
  "scenes/subtember/icons/scene_plain-white-card-fox.png",
  "scenes/subtember/icons/scene_purple-fox-in-the-clouds.png",
  "scenes/subtember/icons/scene_red-fox-with-a-big-sword.png",
  "scenes/subtember/icons/scene_red-fox-with-a-katana.png",
  "scenes/subtember/icons/scene_shiba-in-a-chef-hat.png",
  "scenes/subtember/icons/scene_shiba-tucked-into-bed.png",
  "scenes/subtember/icons/scene_shiba-with-a-banana.png",
  "scenes/subtember/icons/scene_shiba-with-a-forehead-mark.png",
  "scenes/subtember/icons/scene_subtember-art-card.png",
  "scenes/subtember/icons/scene_tongue-sticking-out-fox.png",
  "scenes/subtember/scene.png",
  "scenes/subtember/thumb.png"
];
const PREFIX = 'akis-hidden-objects-';
const CACHE_NAME = PREFIX + BUILD;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))),
    ),
  );
  // No skipWaiting() here: the page decides when to switch (see the message handler).
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fromCache(request));
});

async function fromCache(request) {
  const cache = await caches.open(CACHE_NAME);
  const saved =
    (await cache.match(request, { ignoreSearch: true })) ??
    (request.mode === 'navigate' ? await cache.match('index.html') : undefined);
  return saved ?? fetch(request);
}
