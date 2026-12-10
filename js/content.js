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

  /* ---------- 4B. OFFICIANT (the pastor who will marry you) ----------
     Shown on the Welcome slide. Leave officiant as "" to hide it.            */
  officiantLabel: "Officiating Minister",
  officiant: "Rev. Barnabas Lee",

  /* ---------- 5. PARENTS OF THE GROOM ---------- */
  groomParents: [
    "MR. DANILO F. ALON",
    "MRS. ADELA C. ALON"
  ],

  /* ---------- 6. PARENTS OF THE BRIDE ---------- */
  brideParents: [
    "MR. MARIO S. ORIAS",
    "MRS. SHIRLEY B. ORIAS"
  ],

  /* ---------- 7. PRINCIPAL SPONSORS - MALE (Ninong) ---------- */
  sponsorsMale: [
    "REV. JE YOUNG JUNG",
    "REV. NOEL M. BARRA",
    "REV. ARIEL GAVARRA",
    "REV. JORDAN GATACILLO",
    "MSG. RUEL M. CABALLES",
     "MR. ALDREN BARANDA"
    // add more lines here
  ],

  /* ---------- 8. PRINCIPAL SPONSORS - FEMALE (Ninang) ---------- */
  sponsorsFemale: [
    "MRS. HANNAH LEE",
    "PTRA. GENEROSA P. FULO",
    "MRS. ANNIE A. PAROLA",
    "MRS. GINA T. ATOLE",
    "MRS. HAZEL B. CARINAN",
     "MRS. LOURDES CARIÑO"
    // add more lines here
  ],

  /* ---------- 10. MAP PICTURE (small map on the "Where" slide) ----------
     Leave "" to hide it. To use another place, open it in Google Maps and use
     Share > Embed a map, then paste only the link that is inside src="...".   */
  mapEmbed: "https://www.google.com/maps?q=13.6946811,123.4790075&z=17&output=embed",

  /* ---------- 11. REST OF THE ENTOURAGE ----------
     Shown in the "Secondary Sponsors" tab, underneath the secondary sponsors.
     Arranged like a printed invitation, from top to bottom, in the order shown.
     Each row has a "left" box (groom's side) and a "right" box (bride's side).
     A row with only "left" (or only "right") is shown in the center.
     A box with an empty names list [] is hidden.
     To add a person: copy a name line and change it. Keep the commas between names.
     "subtitle" is optional small text under the title (leave it out if not needed).  */
  entourage: [
    { left:  { title: "Best Man",    names: ["ALJOHN ALON"] },
      right: { title: "Maid of Honor", names: ["CHRISTINE ORIAS"] } },

    { left:  { title: "Groomsmen",   names: ["KEMUEL ALA", "JABEZ EZRA", "JACOB BABASA", "PRINCE VINCE VARGAS", "ANTHONY TAÑO"] },
      right: { title: "Bridesmaids", names: ["LYSSA MAE DAVID", "AUBREY CAMAGANAKAN", "ROXANE REMODO", "NICA ALON", "KRIEZEL BORROMEO"] } },

    { left:  { title: "Ring Bearer",  names: ["EZEKIEL BAGUS"] },
      right: { title: "Flower Girls", names: ["ZEVIE REMODO", "DINA ALON", "KIM BELLA P. LORILLA"] } },

    { left:  { title: "Bible Bearer", names: ["LIAN DREW TADURAN"] },
      right: { title: "Coin Bearer",  names: ["NATHAN PALACIO"] } },

    { left:  { title: "Emcee", names: ["APRIL JOY FERNANDEZ", "PTR. JANUS GODWIN LIBUT"] } }
  ],

  /* ---------- 11B. SECONDARY SPONSORS ----------
     Same rules as the entourage above. Shown FIRST in the "Secondary Sponsors" tab.   */
  secondarySponsors: [
    { left:  { title: "Candle", subtitle: "To light our path",          names: ["JANINE BORDEOS", "KENNETH BORROMEO"] },
      right: { title: "Veil",   subtitle: "To cloth us as one",         names: ["MAYONE GAVIOLA", "JOHN MARK ORIAS"] } },

    { left:  { title: "Cord",   subtitle: "To bind us together",        names: ["JUVY BINAYA", "JERIC VARGAS"] },
      right: { title: "Ribbon", subtitle: "To add color in our life",   names: ["LEIZEL CANDELARIA", "JOSE LOVITE"] } }
  ],

  /* ---------- 12. SCHEDULE OF THE DAY ----------
     time  = shown on the left
     title = the event
     note  = small text under it (leave "" for none)                          */
  schedule: [
    { time: "2:45 PM", title: "Guest arrival",    note: "" },
    { time: "3:00 PM", title: "Wedding ceremony", note: "" },
    { time: "5:00 PM", title: "Reception",        note: "" },
    { time: "6:00 PM", title: "Dinner",           note: "" }
  ],

  /* ---------- 13. RSVP (connected to Supabase) ----------
       supabaseUrl     = Project URL, e.g. "https://abcdxyz.supabase.co"
       supabaseAnonKey = the "anon public" / publishable key (safe to put here)
       deadline        = text shown above the form, "" to hide
       maxGuests       = the most people one RSVP can include
     NEVER put the "service_role" key in this file.                          */
  rsvp: {
    supabaseUrl: "https://rigybbjvyrhhbfylsjzd.supabase.co",
    supabaseAnonKey: "sb_publishable_ALcCHmlERwFszHBy87OGKg_M5S7VU74",
    table: "rsvps",
    deadline: "Kindly reply on or before December 20, 2026",
    maxGuests: 2,
    // After this date the form stays open, but the line above the form changes to lateText.
    deadlineDate: { year: 2026, month: 12, day: 20 },
    lateText: "Our reply date has passed, but you can still let us know."
  },

  /* ---------- 14. DRESS CODE ----------
     Everything here shows on the "Dress Code" slide.
     palette = the colors guests should wear (name + color code like "#2f5d46").
     Add or delete lines in palette freely.                                    */
  dressCode: {
    title: "Dress Code",
    intro: "We would love to see you in our wedding colors as we celebrate together.",
    attire: "Semi-Formal / Formal",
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
    women: "A dress or terno in any of the colors above.",
    note: "Kindly avoid white and ivory so our bride stands out."
  },

  /* ---------- 15. GIFT IDEAS ----------
     ideas    = cards shown on the "Gift Ideas" slide (icon, title, note).
     payments = optional online gift details. Leave the list empty [] to hide it.
                Example line:  { label: "GCash", detail: "0900 000 0000 (Account Name)" }  */
  gifts: {
    title: "Gift Ideas",
    intro: "Your presence is the greatest gift of all. If you wish to bless us further, here are a few ideas.",
    ideas: [
      { icon: "💰", title: "Monetary gift",   note: "Helps us start our new life together." },
      { icon: "🏡", title: "Home essentials", note: "Kitchenware, linens and appliances." },
      { icon: "🎁", title: "A thoughtful surprise", note: "Anything chosen with love." }
    ],
    payTitle: "Send a gift online",
    payments: [
      // { label: "GCash", detail: "0900 000 0000 (Account Name)" }
    ]
  },

  /* ---------- 16. PHOTO GALLERY (slider) ----------
     file    = picture inside the "images" folder
     caption = text shown on the photo (leave "" for none)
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
  footer: "With love and gratitude, Alvin & Joan",

  /* ---------- 18. VISITOR TRACKING (see who opened the invitation) ----------
     enabled     = true to record visits in your Supabase "visits" table, false to turn it off
     privacyNote = small line shown at the bottom of the page ("" to hide)
     Uses the same Supabase URL and key as the RSVP (section 13).
     To know WHO visited, send each guest their own link made with links.html.
     Guests with the browser setting "Do Not Track" turned on are not recorded.   */
  tracking: {
    enabled: true,
    table: "visits",
    privacyNote: "This invitation keeps a simple record of visits so we know who has seen it."
  }
};
