// iOS Apps (Apps tab), shown as App Store style cards
//
// To add an app: copy one { ... } block below, paste it after the last one
// (with a comma between blocks) and change the values.
// Fields: name, subtitle, link (App Store URL), icon, icon2x,
//         screenshots (3 URLs), screenshots2x (same 3, sharper).
// Image URLs come from the app's App Store page: in a mzstatic.com URL the
// last part sets the size, e.g. .../210x455bb.webp (1x) and .../420x910bb.webp (2x).
// See js/app-card.js for details.

const MZ = "https://is1-ssl.mzstatic.com/image/thumb/";

addIosSection("Henry Harvin Education", [
    {
        name: "Yuva Intern",
        subtitle: "Internships with Certificate",
        link: "https://apps.apple.com/us/app/yuva-intern/id6835332508",
        icon: MZ + "PurpleSource221/v4/f5/fe/d7/f5fed796-3f0e-da96-b591-15eb91e435c9/Placeholder.mill/48x48Icon.ApSiOS01-75.webp",
        icon2x: MZ + "PurpleSource221/v4/f5/fe/d7/f5fed796-3f0e-da96-b591-15eb91e435c9/Placeholder.mill/96x96Icon.ApSiOS01-75.webp",
        screenshots: [
            MZ + "PurpleSource211/v4/fd/5e/a9/fd5ea93a-e910-8a38-bc10-e6c4628e5616/Untitled_Design__U002821_U0029.png/210x455bb.webp",
            MZ + "PurpleSource211/v4/72/60/7a/72607ad3-fceb-fcc1-2b2e-57a5422a1276/Untitled_Design__U002822_U0029.png/210x455bb.webp",
            MZ + "PurpleSource221/v4/41/ce/b5/41ceb5c8-fa77-6865-ee30-0b265aa2159c/Untitled_Design__U002823_U0029.png/210x455bb.webp"
        ],
        screenshots2x: [
            MZ + "PurpleSource211/v4/fd/5e/a9/fd5ea93a-e910-8a38-bc10-e6c4628e5616/Untitled_Design__U002821_U0029.png/420x910bb.webp",
            MZ + "PurpleSource211/v4/72/60/7a/72607ad3-fceb-fcc1-2b2e-57a5422a1276/Untitled_Design__U002822_U0029.png/420x910bb.webp",
            MZ + "PurpleSource221/v4/41/ce/b5/41ceb5c8-fa77-6865-ee30-0b265aa2159c/Untitled_Design__U002823_U0029.png/420x910bb.webp"
        ]
    }
]);
