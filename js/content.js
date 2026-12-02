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
     timeText   = leave "" to hide it, or write the ceremony time, e.g. "2:00 PM"          */
  dateText: "Monday, December 28, 2026",
  countdown: { year: 2026, month: 12, day: 28, hour: 0, minute: 0 },
  timeText: "",

  /* ---------- 3. VENUE ---------- */
  venueName: "Tagongtong, Goa",
  venueLine2: "Camarines Sur",
  venueLine3: "Near the Parish Church",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Tagongtong%2C+Goa%2C+Camarines+Sur",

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

  /* ---------- 9. OTHER GUESTS (one name per line) ---------- */
  guests: [
    "Guest Name One",
    "Guest Name Two",
    "Guest Name Three",
    "Guest Name Four",
    "Guest Name Five",
    "Guest Name Six"
    // add more lines here
  ],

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

  /* ---------- 14. PHOTO GALLERY ----------
     file    = picture inside the "images" folder
     caption = text shown when the photo is opened (leave "" for none)
     Reorder lines to reorder the gallery. Delete a line to remove a photo.   */
  photos: [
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

  /* ---------- 15. FOOTER TEXT ---------- */
  footer: "With love and gratitude, Alvin & Joan"
};
