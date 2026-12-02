/* =====================================================================
   CONTENT.JS  -  THIS IS THE FILE YOU EDIT TO CHANGE NAMES AND LISTS
   Each section below is labelled. Keep the quotes "" and commas , in place.
   One name per line. To add a person, copy a line and change the name.
   To remove a person, delete the whole line.
   ===================================================================== */

const WEDDING = {

  /* ---------- 1. COUPLE NAMES (shown on the cover and the top of the page) ---------- */
  groom: "Alvin",
  bride: "Joan",

  /* ---------- 2. DATE AND TIME ----------
     dateText   = the date shown on the page
     countdown  = used by the countdown timer: year, month (1-12), day, hour (0-23), minute
                  (always counted in PHILIPPINE TIME, no matter where the guest is)
     timeText   = leave "" to hide it, or write the ceremony time, e.g. "2:00 PM"          */
  dateText: "Monday, December 28, 2026",
  countdown: { year: 2026, month: 12, day: 28, hour: 0, minute: 0 },
  timeText: "",

  /* ---------- 3. VENUE ---------- */
  venueName: "Tagongtong, Goa",
  venueLine2: "Camarines Sur",
  venueLine3: "Near the Parish Church",
  mapLink: "https://maps.app.goo.gl/W9m8VuKZerpbtLMu6",

  /* ---------- 4. INVITATION MESSAGE (short text under the names) ---------- */
  message: "Together with our families, we joyfully invite you to celebrate our wedding.",

  /* ---------- 5. PARENTS OF THE GROOM ---------- */
  groomParents: [
    "Mr. Father of the Groom",      // <-- replace with real name
    "Mrs. Mother of the Groom"      // <-- replace with real name
  ],

  /* ---------- 6. PARENTS OF THE BRIDE ---------- */
  brideParents: [
    "Mr. Father of the Bride",      // <-- replace with real name
    "Mrs. Mother of the Bride"      // <-- replace with real name
  ],

  /* ---------- 7. PRINCIPAL SPONSORS - MALE (Ninong) ---------- */
  sponsorsMale: [
    "Rev. Jeyoung Jung",
    "Rev. Noel M. Barra",
    "Rev. Jordan Gatacillo",
    "Msg. Ruel M. Caballes",
    "Rev. Ariel Gavarra"
    // add more lines here
  ],

  /* ---------- 8. PRINCIPAL SPONSORS - FEMALE (Ninang) ---------- */
  sponsorsFemale: [
    "Hannah Lee",
    "Zel B. Carinan",
    "Annie A. Parola",
    "Gina T. Atole",
    "Ptr. Generosa P. Fulo"
    // add more lines here
  ],

  /* ---------- 9. SPECIAL GUESTS (one name per line) ---------- */
  guests: [
    "Guest Name One",
    "Guest Name Two",
    "Guest Name Three",
    "Guest Name Four",
    "Guest Name Five",
    "Guest Name Six"
    // add more lines here
  ],

  /* ---------- 10. MAP PICTURE (small map on the "Where" slide) ----------
     Leave "" to hide it. To use another place, open it in Google Maps and use
     Share > Embed a map, then paste only the link that is inside src="...".   */
  mapEmbed: "https://www.google.com/maps?q=13.6946811,123.4790075&z=17&output=embed",

  /* ---------- 11. ENTOURAGE ----------
     Each group has a title and a list of names. Groups with an empty list
     are hidden automatically. Add, rename or delete groups as you like.     */
  entourage: [
    { title: "Best Man",          names: ["Name of Best Man"] },
    { title: "Maid of Honor",     names: ["Name of Maid of Honor"] },
    { title: "Groomsmen",         names: ["Groomsman One", "Groomsman Two", "Groomsman Three"] },
    { title: "Bridesmaids",       names: ["Bridesmaid One", "Bridesmaid Two", "Bridesmaid Three"] },
    { title: "Ring Bearer",       names: ["Name of Ring Bearer"] },
    { title: "Bible Bearer",      names: [] },
    { title: "Coin Bearer",       names: [] },
    { title: "Flower Girls",      names: ["Flower Girl One", "Flower Girl Two"] }
  ],

  /* ---------- 12. SCHEDULE OF THE DAY ----------
     time  = shown on the left
     title = the event
     note  = small text under it (leave "" for none)
     THE TIMES BELOW ARE SAMPLES - replace them with your real program.       */
  schedule: [
    { time: "1:00 PM", title: "Guest arrival",   note: "" },
    { time: "2:00 PM", title: "Wedding ceremony", note: "Parish Church" },
    { time: "4:00 PM", title: "Reception",        note: "" },
    { time: "5:00 PM", title: "Dinner",           note: "" },
    { time: "7:00 PM", title: "Program and dancing", note: "" }
  ],

  /* ---------- 13. RSVP (connected to Supabase) ----------
     Fill these in after you create your Supabase project (see supabase-setup.sql).
       supabaseUrl     = Project URL, e.g. "https://abcdxyz.supabase.co"
       supabaseAnonKey = the "anon public" key (safe to put here)
       deadline        = text shown above the form, "" to hide
       maxGuests       = the most people one RSVP can include
     NEVER put the "service_role" key in this file.                          */
  rsvp: {
    supabaseUrl: "https://rigybbjvyrhhbfylsjzd.supabase.co",
    supabaseAnonKey: "sb_publishable_ALcCHmlERwFszHBy87OGKg_M5S7VU74",
    table: "rsvps",
    deadline: "Kindly reply on or before December 25, 2026",
    maxGuests: 5
  },

  /* ---------- 14. DRESS CODE ----------
     Everything here shows on the "Dress Code" slide.
     palette = the colors guests should wear (name + color code like "#2f5d46").
     Add or delete lines in palette freely.
     THE TEXT BELOW IS A SAMPLE - replace it with your own.                    */
  dressCode: {
    title: "Dress Code",
    intro: "We would love to see you in our wedding colors as we celebrate together.",
    attire: "Semi-Formal / Filipiniana",
    palette: [
      { name: "Forest Green", color: "#1f3d2e" },
      { name: "Emerald",      color: "#2f5d46" },
      { name: "Sage",         color: "#7fa38a" },
      { name: "Mint",         color: "#cfe3d3" },
      { name: "Champagne",    color: "#e8d9b5" }
    ],
    menTitle: "Gentlemen",
    men: "Barong Tagalog or polo with slacks in neutral or green tones.",
    womenTitle: "Ladies",
    women: "Dress, terno or Filipiniana in any of the colors above.",
    note: "Kindly avoid white and ivory so our bride stands out."
  },

  /* ---------- 15. GIFT IDEAS ----------
     ideas    = cards shown on the "Gift Ideas" slide (icon, title, note).
     payments = optional online gift details. Leave the list empty [] to hide it.
                Example line:  { label: "GCash", detail: "0900 000 0000 (Account Name)" }
     THE TEXT BELOW IS A SAMPLE - replace it with your own.                    */
  gifts: {
    title: "Gift Ideas",
    intro: "Your presence is the greatest gift of all. If you wish to bless us further, here are a few ideas.",
    ideas: [
      { icon: "💌", title: "Monetary gift",       note: "Helps us start our new life together." },
      { icon: "🏡", title: "Home essentials",     note: "Kitchenware, linens and appliances." },
      { icon: "🌿", title: "Plants and decor",    note: "Something green for our new home." },
      { icon: "🎁", title: "Gift certificates",   note: "Groceries, home stores or dining." }
    ],
    payTitle: "Send a gift online",
    payments: [
      // { label: "GCash", detail: "0900 000 0000 (Account Name)" }
    ]
  },

  /* ---------- 16. PHOTO GALLERY (slider) ----------
     file    = picture inside the "images" folder
     caption = text shown when the photo is opened (leave "" for none)
     Reorder lines to reorder the gallery. Delete a line to remove a photo.   */
  photos: [
    { file: "prenup-banner.jpg", caption: "" },
    { file: "photo1.jpg",  caption: "" },
    { file: "photo2.jpg",  caption: "" },
    { file: "photo3.jpg",  caption: "" },
    { file: "photo4.jpg",  caption: "" },
    { file: "photo5.jpg",  caption: "" },
    { file: "photo6.jpg",  caption: "" },
    { file: "photo7.jpg",  caption: "" },
    { file: "photo8.jpg",  caption: "" },
    { file: "photo9.jpg",  caption: "" },
    { file: "photo10.jpg", caption: "" },
    { file: "photo11.jpg", caption: "" },
    { file: "photo12.jpg", caption: "" }
  ],

  /* ---------- 17. FOOTER TEXT ---------- */
  footer: "With love and gratitude, Alvin & Joan"
};
