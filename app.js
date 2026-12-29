const CONTOH = [
  {
    id: "nasgor",
    n: "Nasi Goreng Kampung",
    k: "Nasi & Mie",
    t: 20,
    p: 2,
    waktu: ["pagi", "malam"],
    grup: ["nasi"],
    b: [
      { n: "Nasi putih", g: "Pokok", q: 2, u: "piring", h: 5000 },
      { n: "Telur", g: "Protein", q: 2, u: "butir", h: 6000 },
      { n: "Bawang merah", g: "Bumbu", q: 4, u: "siung", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 2, u: "siung", h: 6000 },
      { n: "Cabai", g: "Bumbu", q: 3, u: "buah", h: 8000 },
      { n: "Kecap manis", g: "Bumbu", q: 1, u: "sdm", h: 7000 },
    ],
    s: [
      ["Iris bawang merah, bawang putih, dan cabai.", 0],
      ["Tumis irisan bumbu dengan sedikit minyak sampai harum.", 2],
      ["Sisihkan bumbu ke tepi, orak-arik telur sampai matang.", 2],
      ["Masukkan nasi, kecap, dan garam. Aduk di api besar sampai rata.", 4],
    ],
  },
  {
    id: "miegor",
    n: "Mie Goreng Sayur",
    k: "Nasi & Mie",
    t: 20,
    p: 2,
    waktu: ["pagi"],
    grup: ["mie"],
    b: [
      { n: "Mie telur", g: "Pokok", q: 2, u: "keping", h: 4000 },
      { n: "Telur", g: "Protein", q: 1, u: "butir", h: 6000 },
      { n: "Sawi hijau", g: "Sayur", q: 1, u: "ikat", h: 4000 },
      { n: "Wortel", g: "Sayur", q: 1, u: "buah", h: 5000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Kecap manis", g: "Bumbu", q: 2, u: "sdm", h: 7000 },
    ],
    s: [
      ["Rebus mie sampai lunak, lalu tiriskan.", 3],
      ["Iris sawi, wortel, dan bawang putih.", 0],
      ["Tumis bawang putih, lalu orak-arik telur.", 2],
      ["Masukkan wortel dan sawi sampai agak layu.", 3],
      ["Tambahkan mie, kecap, dan garam. Aduk rata.", 3],
    ],
  },
  {
    id: "dadar",
    n: "Telur Dadar Daun Bawang",
    k: "Lauk",
    t: 10,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["telur"],
    b: [
      { n: "Telur", g: "Protein", q: 3, u: "butir", h: 6000 },
      { n: "Daun bawang", g: "Sayur", q: 2, u: "batang", h: 3000 },
      { n: "Bawang merah", g: "Bumbu", q: 2, u: "siung", h: 8000 },
    ],
    s: [
      ["Iris halus daun bawang dan bawang merah.", 0],
      ["Kocok telur bersama irisan dan sejumput garam.", 0],
      ["Tuang ke wajan berminyak panas, masak api sedang.", 3],
      ["Balik dan masak sampai kedua sisi kecokelatan.", 2],
    ],
  },
  {
    id: "balado",
    n: "Telur Balado",
    k: "Lauk",
    t: 30,
    p: 2,
    waktu: ["siang", "malam"],
    grup: ["telur"],
    b: [
      { n: "Telur", g: "Protein", q: 4, u: "butir", h: 6000 },
      { n: "Cabai", g: "Bumbu", q: 8, u: "buah", h: 8000 },
      { n: "Bawang merah", g: "Bumbu", q: 5, u: "siung", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 2, u: "siung", h: 6000 },
      { n: "Tomat", g: "Sayur", q: 1, u: "buah", h: 5000 },
    ],
    s: [
      ["Rebus telur, dinginkan, lalu kupas.", 10],
      ["Ulek kasar cabai, bawang, dan tomat.", 0],
      ["Goreng telur sebentar sampai berkulit.", 3],
      ["Tumis bumbu sampai matang dan berminyak.", 7],
      ["Masukkan telur, beri garam dan sedikit gula. Aduk.", 2],
    ],
  },
  {
    id: "bayam",
    n: "Sayur Bening Bayam Jagung",
    k: "Sayur",
    t: 15,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["sayur", "sayur buah"],
    b: [
      { n: "Bayam", g: "Sayur", q: 1, u: "ikat", h: 4000 },
      { n: "Jagung manis", g: "Sayur", q: 1, u: "buah", h: 6000 },
      { n: "Bawang merah", g: "Bumbu", q: 3, u: "siung", h: 8000 },
    ],
    s: [
      ["Petik bayam, potong jagung, iris bawang merah.", 0],
      ["Didihkan 700 ml air bersama bawang merah.", 5],
      ["Masukkan jagung, masak sampai empuk.", 5],
      ["Masukkan bayam, garam, dan sedikit gula. Angkat segera.", 2],
    ],
  },
  {
    id: "kangkung",
    n: "Tumis Kangkung",
    k: "Sayur",
    t: 12,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["sayur", "sayur buah"],
    b: [
      { n: "Kangkung", g: "Sayur", q: 1, u: "ikat", h: 4000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Bawang merah", g: "Bumbu", q: 3, u: "siung", h: 8000 },
      { n: "Cabai", g: "Bumbu", q: 2, u: "buah", h: 8000 },
      { n: "Saus tiram", g: "Bumbu", q: 1, u: "sdm", h: 8000 },
    ],
    s: [
      ["Siangi kangkung dan cuci bersih. Iris bumbu.", 0],
      ["Tumis bawang dan cabai sampai harum.", 2],
      ["Masukkan batang kangkung lebih dulu.", 2],
      ["Tambahkan daun, saus tiram, dan sedikit air. Aduk di api besar.", 2],
    ],
  },
  {
    id: "sop",
    n: "Sop Ayam Sayur",
    k: "Sayur",
    t: 45,
    p: 2,
    waktu: ["siang", "malam"],
    grup: ["ayam", "sayur"],
    b: [
      { n: "Ayam", g: "Protein", q: 300, u: "g", h: 20000 },
      { n: "Wortel", g: "Sayur", q: 2, u: "buah", h: 5000 },
      { n: "Kentang", g: "Pokok", q: 2, u: "buah", h: 8000 },
      { n: "Buncis", g: "Sayur", q: 100, u: "g", h: 5000 },
      { n: "Bawang putih", g: "Bumbu", q: 4, u: "siung", h: 6000 },
      { n: "Daun bawang", g: "Sayur", q: 2, u: "batang", h: 3000 },
    ],
    s: [
      ["Potong ayam dan sayuran. Memarkan bawang putih.", 0],
      ["Rebus ayam dalam 1,2 liter air, buang busanya.", 20],
      ["Tumis bawang putih sampai harum, masukkan ke kuah.", 2],
      ["Masukkan wortel dan kentang.", 10],
      [
        "Tambahkan buncis, daun bawang, garam, dan merica. Pastikan ayam matang sampai tidak merah muda.",
        5,
      ],
    ],
  },
  {
    id: "ayamkecap",
    n: "Ayam Kecap",
    k: "Lauk",
    t: 40,
    p: 2,
    waktu: ["siang", "malam"],
    grup: ["ayam"],
    b: [
      { n: "Ayam", g: "Protein", q: 500, u: "g", h: 20000 },
      { n: "Kecap manis", g: "Bumbu", q: 4, u: "sdm", h: 7000 },
      { n: "Bawang merah", g: "Bumbu", q: 5, u: "siung", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Tomat", g: "Sayur", q: 1, u: "buah", h: 5000 },
      { n: "Jahe", g: "Bumbu", q: 1, u: "ruas", h: 3000 },
    ],
    s: [
      ["Potong ayam, iris bawang dan tomat, memarkan jahe.", 0],
      ["Goreng ayam setengah matang.", 8],
      ["Tumis bawang dan jahe sampai harum.", 3],
      [
        "Masukkan ayam, kecap, tomat, dan 200 ml air. Ungkep sampai bumbu meresap dan ayam matang.",
        20,
      ],
    ],
  },
  {
    id: "ayamkuning",
    n: "Ayam Goreng Kunyit",
    k: "Lauk",
    t: 45,
    p: 2,
    waktu: ["siang"],
    grup: ["ayam"],
    b: [
      { n: "Ayam", g: "Protein", q: 500, u: "g", h: 20000 },
      { n: "Kunyit", g: "Bumbu", q: 3, u: "ruas", h: 3000 },
      { n: "Bawang putih", g: "Bumbu", q: 4, u: "siung", h: 6000 },
      { n: "Jahe", g: "Bumbu", q: 1, u: "ruas", h: 3000 },
    ],
    s: [
      ["Haluskan kunyit, bawang putih, jahe, dan garam.", 0],
      ["Lumuri ayam, lalu ungkep dengan 300 ml air.", 25],
      ["Tiriskan ayam.", 5],
      ["Goreng sampai keemasan dan matang sampai ke tulang.", 10],
    ],
  },
  {
    id: "tempeorek",
    n: "Orek Tempe",
    k: "Lauk",
    t: 25,
    p: 2,
    waktu: ["siang"],
    grup: ["tahu tempe"],
    b: [
      { n: "Tempe", g: "Protein", q: 1, u: "papan", h: 6000 },
      { n: "Kecap manis", g: "Bumbu", q: 3, u: "sdm", h: 7000 },
      { n: "Bawang merah", g: "Bumbu", q: 4, u: "siung", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 2, u: "siung", h: 6000 },
      { n: "Cabai", g: "Bumbu", q: 3, u: "buah", h: 8000 },
    ],
    s: [
      ["Potong tempe kecil-kecil, iris bumbu.", 0],
      ["Goreng tempe sampai agak kering.", 7],
      ["Tumis bumbu sampai harum.", 3],
      ["Masukkan tempe, kecap, sedikit air, dan garam. Masak sampai meresap.", 5],
    ],
  },
  {
    id: "tahu",
    n: "Tahu Cabai Garam",
    k: "Lauk",
    t: 20,
    p: 2,
    waktu: ["pagi", "malam"],
    grup: ["tahu tempe"],
    b: [
      { n: "Tahu", g: "Protein", q: 6, u: "potong", h: 5000 },
      { n: "Tepung terigu", g: "Bumbu", q: 3, u: "sdm", h: 7000 },
      { n: "Bawang putih", g: "Bumbu", q: 4, u: "siung", h: 6000 },
      { n: "Cabai", g: "Bumbu", q: 4, u: "buah", h: 8000 },
      { n: "Daun bawang", g: "Sayur", q: 1, u: "batang", h: 3000 },
    ],
    s: [
      ["Potong dadu tahu, balur tipis dengan tepung.", 0],
      ["Goreng sampai kulitnya renyah.", 8],
      ["Tumis bawang putih, cabai, dan daun bawang.", 2],
      ["Masukkan tahu, taburi garam, aduk cepat.", 1],
    ],
  },
  {
    id: "capcay",
    n: "Capcay Bakso",
    k: "Sayur",
    t: 25,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["sayur"],
    b: [
      { n: "Bakso sapi", g: "Protein", q: 10, u: "butir", h: 12000 },
      { n: "Wortel", g: "Sayur", q: 1, u: "buah", h: 5000 },
      { n: "Sawi hijau", g: "Sayur", q: 1, u: "ikat", h: 4000 },
      { n: "Kol", g: "Sayur", q: 150, u: "g", h: 6000 },
      { n: "Bawang putih", g: "Bumbu", q: 4, u: "siung", h: 6000 },
      { n: "Saus tiram", g: "Bumbu", q: 1, u: "sdm", h: 8000 },
    ],
    s: [
      ["Potong bakso dan sayuran.", 0],
      ["Tumis bawang putih sampai harum.", 2],
      ["Masukkan bakso dan wortel, beri 150 ml air.", 5],
      ["Tambahkan kol, sawi, saus tiram, dan garam.", 4],
    ],
  },
  {
    id: "rendang",
    n: "Semur Daging Kentang",
    k: "Lauk",
    t: 90,
    p: 2,
    waktu: ["siang", "malam"],
    grup: ["daging"],
    b: [
      { n: "Daging sapi", g: "Protein", q: 400, u: "g", h: 40000 },
      { n: "Kentang", g: "Pokok", q: 2, u: "buah", h: 8000 },
      { n: "Kecap manis", g: "Bumbu", q: 4, u: "sdm", h: 7000 },
      { n: "Bawang merah", g: "Bumbu", q: 6, u: "siung", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Tomat", g: "Sayur", q: 1, u: "buah", h: 5000 },
    ],
    s: [
      ["Potong daging melawan serat, potong kentang.", 0],
      ["Haluskan bawang merah dan putih, lalu tumis sampai matang.", 5],
      ["Masukkan daging, aduk sampai berubah warna.", 5],
      ["Beri 700 ml air, kecap, tomat. Masak api kecil sampai empuk.", 60],
      ["Masukkan kentang, masak sampai kuah mengental.", 15],
    ],
  },
  {
    id: "udang",
    n: "Udang Saus Tiram",
    k: "Lauk",
    t: 20,
    p: 2,
    waktu: ["siang", "malam"],
    grup: ["seafood"],
    b: [
      { n: "Udang", g: "Protein", q: 300, u: "g", h: 25000 },
      { n: "Saus tiram", g: "Bumbu", q: 2, u: "sdm", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 4, u: "siung", h: 6000 },
      { n: "Cabai", g: "Bumbu", q: 2, u: "buah", h: 8000 },
      { n: "Jeruk nipis", g: "Bumbu", q: 1, u: "buah", h: 3000 },
    ],
    s: [
      ["Bersihkan udang, lumuri air jeruk nipis.", 5],
      ["Tumis bawang putih dan cabai.", 2],
      ["Masukkan udang sampai berubah jingga.", 3],
      ["Tambahkan saus tiram dan sedikit air, aduk sebentar.", 2],
    ],
  },
  {
    id: "ikan",
    n: "Ikan Kuah Kuning",
    k: "Lauk",
    t: 35,
    p: 2,
    waktu: ["siang", "malam"],
    grup: ["ikan"],
    b: [
      { n: "Ikan", g: "Protein", q: 500, u: "g", h: 20000 },
      { n: "Kunyit", g: "Bumbu", q: 2, u: "ruas", h: 3000 },
      { n: "Jahe", g: "Bumbu", q: 1, u: "ruas", h: 3000 },
      { n: "Bawang merah", g: "Bumbu", q: 5, u: "siung", h: 8000 },
      { n: "Tomat", g: "Sayur", q: 2, u: "buah", h: 5000 },
      { n: "Jeruk nipis", g: "Bumbu", q: 1, u: "buah", h: 3000 },
    ],
    s: [
      ["Lumuri ikan dengan air jeruk dan garam.", 10],
      ["Haluskan kunyit dan bawang merah, tumis dengan jahe.", 4],
      ["Tuang 600 ml air sampai mendidih.", 5],
      ["Masukkan ikan dan tomat, masak tanpa banyak diaduk.", 12],
    ],
  },
  {
    id: "lodeh",
    n: "Sayur Lodeh Tempe",
    k: "Sayur",
    t: 35,
    p: 2,
    waktu: ["siang"],
    grup: ["sayur"],
    b: [
      { n: "Santan", g: "Bumbu", q: 200, u: "ml", h: 7000 },
      { n: "Tempe", g: "Protein", q: 1, u: "papan", h: 6000 },
      { n: "Buncis", g: "Sayur", q: 100, u: "g", h: 5000 },
      { n: "Jagung manis", g: "Sayur", q: 1, u: "buah", h: 6000 },
      { n: "Bawang merah", g: "Bumbu", q: 5, u: "siung", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Cabai", g: "Bumbu", q: 3, u: "buah", h: 8000 },
    ],
    s: [
      ["Potong tempe dan sayur, iris bumbu.", 0],
      ["Tumis bumbu sampai harum.", 3],
      ["Beri 600 ml air, masukkan jagung dan tempe.", 10],
      ["Masukkan buncis.", 5],
      ["Tuang santan, aduk pelan sampai mendidih.", 5],
    ],
  },
  {
    id: "perkedel",
    n: "Perkedel Kentang",
    k: "Camilan",
    t: 40,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["umbi", "daging"],
    b: [
      { n: "Kentang", g: "Pokok", q: 4, u: "buah", h: 8000 },
      { n: "Telur", g: "Protein", q: 1, u: "butir", h: 6000 },
      { n: "Daun bawang", g: "Sayur", q: 2, u: "batang", h: 3000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
    ],
    s: [
      ["Goreng irisan kentang sampai empuk.", 10],
      ["Haluskan kentang bersama bawang putih goreng.", 0],
      ["Campur daun bawang dan garam, bentuk bulat pipih.", 0],
      ["Celup ke telur, goreng sampai cokelat keemasan.", 6],
    ],
  },
  {
    id: "rotibakar",
    n: "Roti Panggang Telur Keju",
    k: "Camilan",
    t: 10,
    p: 2,
    waktu: ["pagi"],
    grup: ["roti"],
    b: [
      { n: "Roti tawar", g: "Pokok", q: 4, u: "lembar", h: 9000 },
      { n: "Telur", g: "Protein", q: 2, u: "butir", h: 6000 },
      { n: "Keju", g: "Bumbu", q: 50, u: "g", h: 13000 },
      { n: "Susu cair", g: "Bumbu", q: 50, u: "ml", h: 7000 },
    ],
    s: [
      ["Kocok telur, susu, dan sejumput garam.", 0],
      ["Celupkan roti sebentar.", 0],
      ["Panggang di wajan api kecil, satu sisi dulu.", 3],
      ["Balik, tabur keju, tutup sampai meleleh.", 2],
    ],
  },
  {
    id: "bubur",
    n: "Bubur Ayam",
    k: "Nasi & Mie",
    t: 40,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["ayam", "nasi"],
    b: [
      { n: "Nasi putih", g: "Pokok", q: 2, u: "piring", h: 5000 },
      { n: "Ayam", g: "Protein", q: 250, u: "g", h: 20000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Jahe", g: "Bumbu", q: 1, u: "ruas", h: 3000 },
      { n: "Daun bawang", g: "Sayur", q: 1, u: "batang", h: 3000 },
    ],
    s: [
      ["Rebus ayam bersama jahe dan bawang putih dalam 1 liter air sampai matang.", 20],
      ["Angkat ayam, lalu suwir-suwir.", 0],
      ["Masak nasi dalam kaldu sambil diaduk sampai jadi bubur.", 15],
      ["Beri garam, sajikan dengan ayam suwir dan daun bawang.", 0],
    ],
  },
  {
    id: "timayam",
    n: "Nasi Tim Ayam",
    k: "Nasi & Mie",
    t: 45,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["ayam", "nasi"],
    b: [
      { n: "Nasi putih", g: "Pokok", q: 2, u: "piring", h: 5000 },
      { n: "Ayam", g: "Protein", q: 250, u: "g", h: 20000 },
      { n: "Kecap manis", g: "Bumbu", q: 2, u: "sdm", h: 7000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Jahe", g: "Bumbu", q: 1, u: "ruas", h: 3000 },
    ],
    s: [
      ["Potong ayam kecil, cincang bawang putih dan jahe.", 0],
      ["Tumis bumbu, masukkan ayam, kecap, dan sedikit air sampai matang.", 10],
      ["Taruh ayam di dasar mangkuk, tutup dengan nasi dan sedikit kaldu.", 0],
      ["Kukus mangkuk, lalu balik saat disajikan.", 20],
    ],
  },
  {
    id: "suwir",
    n: "Ayam Suwir Kecap",
    k: "Lauk",
    t: 35,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["ayam"],
    b: [
      { n: "Ayam", g: "Protein", q: 300, u: "g", h: 20000 },
      { n: "Kecap manis", g: "Bumbu", q: 2, u: "sdm", h: 7000 },
      { n: "Bawang merah", g: "Bumbu", q: 4, u: "siung", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 2, u: "siung", h: 6000 },
      { n: "Jeruk nipis", g: "Bumbu", q: 1, u: "buah", h: 3000 },
    ],
    s: [
      ["Rebus ayam sampai matang.", 20],
      ["Suwir ayam, iris bawang.", 0],
      ["Tumis bawang sampai harum.", 3],
      ["Masukkan ayam, kecap, garam, dan air jeruk. Aduk sampai meresap.", 5],
    ],
  },
  {
    id: "ceplok",
    n: "Telur Ceplok Kecap",
    k: "Lauk",
    t: 12,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["telur"],
    b: [
      { n: "Telur", g: "Protein", q: 3, u: "butir", h: 6000 },
      { n: "Kecap manis", g: "Bumbu", q: 2, u: "sdm", h: 7000 },
      { n: "Bawang merah", g: "Bumbu", q: 3, u: "siung", h: 8000 },
      { n: "Cabai", g: "Bumbu", q: 2, u: "buah", h: 8000 },
    ],
    s: [
      ["Goreng telur ceplok satu per satu, sisihkan.", 5],
      ["Tumis irisan bawang dan cabai.", 2],
      ["Tambahkan kecap dan sedikit air, masukkan telur, lalu siram bumbu.", 2],
    ],
  },
  {
    id: "ikangoreng",
    n: "Ikan Goreng Jeruk",
    k: "Lauk",
    t: 30,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["ikan"],
    b: [
      { n: "Ikan", g: "Protein", q: 500, u: "g", h: 20000 },
      { n: "Jeruk nipis", g: "Bumbu", q: 1, u: "buah", h: 3000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Kunyit", g: "Bumbu", q: 2, u: "ruas", h: 3000 },
    ],
    s: [
      ["Haluskan bawang putih, kunyit, dan garam.", 0],
      ["Lumuri ikan dengan bumbu dan air jeruk.", 15],
      ["Goreng di minyak panas, balik sekali, sampai matang.", 10],
    ],
  },
  {
    id: "ikansuwir",
    n: "Ikan Suwir Pedas",
    k: "Lauk",
    t: 30,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["ikan"],
    b: [
      { n: "Ikan", g: "Protein", q: 400, u: "g", h: 20000 },
      { n: "Cabai", g: "Bumbu", q: 5, u: "buah", h: 8000 },
      { n: "Bawang merah", g: "Bumbu", q: 4, u: "siung", h: 8000 },
      { n: "Tomat", g: "Sayur", q: 1, u: "buah", h: 5000 },
      { n: "Jeruk nipis", g: "Bumbu", q: 1, u: "buah", h: 3000 },
    ],
    s: [
      ["Kukus ikan sampai matang.", 12],
      ["Suwir ikan dan buang durinya. Ulek kasar cabai dan bawang.", 0],
      ["Tumis bumbu dan tomat sampai matang.", 5],
      ["Masukkan ikan, garam, dan air jeruk. Aduk rata.", 4],
    ],
  },
  {
    id: "supikan",
    n: "Sup Ikan Bening",
    k: "Lauk",
    t: 25,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["ikan"],
    b: [
      { n: "Ikan", g: "Protein", q: 400, u: "g", h: 20000 },
      { n: "Tomat", g: "Sayur", q: 2, u: "buah", h: 5000 },
      { n: "Daun bawang", g: "Sayur", q: 2, u: "batang", h: 3000 },
      { n: "Jahe", g: "Bumbu", q: 2, u: "ruas", h: 3000 },
      { n: "Jeruk nipis", g: "Bumbu", q: 1, u: "buah", h: 3000 },
    ],
    s: [
      ["Potong ikan, lumuri air jeruk.", 5],
      ["Didihkan 800 ml air bersama irisan jahe.", 8],
      ["Masukkan ikan, masak tanpa banyak diaduk.", 10],
      ["Tambahkan tomat, daun bawang, dan garam.", 2],
    ],
  },
  {
    id: "nasisapi",
    n: "Nasi Goreng Daging",
    k: "Nasi & Mie",
    t: 25,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["nasi", "daging"],
    b: [
      { n: "Nasi putih", g: "Pokok", q: 2, u: "piring", h: 5000 },
      { n: "Daging sapi", g: "Protein", q: 150, u: "g", h: 40000 },
      { n: "Bawang putih", g: "Bumbu", q: 3, u: "siung", h: 6000 },
      { n: "Kecap manis", g: "Bumbu", q: 2, u: "sdm", h: 7000 },
      { n: "Daun bawang", g: "Sayur", q: 1, u: "batang", h: 3000 },
    ],
    s: [
      ["Iris daging tipis, cincang bawang putih.", 0],
      ["Tumis bawang putih, masukkan daging sampai matang.", 7],
      ["Masukkan nasi, kecap, dan garam. Aduk di api besar.", 5],
      ["Taburi daun bawang.", 0],
    ],
  },
  {
    id: "tumissapi",
    n: "Tumis Daging Sawi",
    k: "Lauk",
    t: 20,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["daging"],
    b: [
      { n: "Daging sapi", g: "Protein", q: 250, u: "g", h: 40000 },
      { n: "Sawi hijau", g: "Sayur", q: 1, u: "ikat", h: 4000 },
      { n: "Bawang putih", g: "Bumbu", q: 4, u: "siung", h: 6000 },
      { n: "Saus tiram", g: "Bumbu", q: 2, u: "sdm", h: 8000 },
    ],
    s: [
      ["Iris tipis daging melawan serat, potong sawi.", 0],
      ["Tumis bawang putih sampai harum.", 2],
      ["Masukkan daging sampai berubah warna dan matang.", 7],
      ["Tambahkan sawi dan saus tiram, aduk sampai layu.", 3],
    ],
  },
  {
    id: "supsapi",
    n: "Sup Daging Sayur",
    k: "Sayur",
    t: 90,
    p: 2,
    waktu: ["siang", "malam"],
    grup: ["daging"],
    b: [
      { n: "Daging sapi", g: "Protein", q: 300, u: "g", h: 40000 },
      { n: "Wortel", g: "Sayur", q: 2, u: "buah", h: 5000 },
      { n: "Kentang", g: "Pokok", q: 2, u: "buah", h: 8000 },
      { n: "Bawang putih", g: "Bumbu", q: 4, u: "siung", h: 6000 },
      { n: "Daun bawang", g: "Sayur", q: 2, u: "batang", h: 3000 },
    ],
    s: [
      ["Potong daging dan sayur.", 0],
      ["Rebus daging dalam 1,5 liter air sampai empuk, buang busanya.", 60],
      ["Tumis bawang putih, masukkan ke kuah.", 2],
      ["Masukkan wortel dan kentang sampai empuk.", 15],
      ["Beri garam, merica, dan daun bawang.", 0],
    ],
  },
  {
    id: "baksokecap",
    n: "Bakso Tumis Kecap",
    k: "Lauk",
    t: 15,
    p: 2,
    waktu: ["pagi", "siang", "malam"],
    grup: ["daging"],
    b: [
      { n: "Bakso sapi", g: "Protein", q: 12, u: "butir", h: 12000 },
      { n: "Kecap manis", g: "Bumbu", q: 2, u: "sdm", h: 7000 },
      { n: "Bawang merah", g: "Bumbu", q: 4, u: "siung", h: 8000 },
      { n: "Cabai", g: "Bumbu", q: 2, u: "buah", h: 8000 },
    ],
    s: [
      ["Kerat bakso, iris bawang dan cabai.", 0],
      ["Tumis bawang dan cabai sampai harum.", 2],
      ["Masukkan bakso, kecap, dan sedikit air. Masak sampai meresap.", 6],
    ],
  },
];
const ISI = "dapurku-isi";
// Pilihan bahan utama tiap waktu makan. Ubah daftarnya di sini.

const WAKTU = {
  pagi: [
    "Breakfast",
    "Sarapan",
    [
      "telur",
      "nasi",
      "roti",
      "mie",
      "umbi",
      "sayur buah"
    ]
  ],

  siang: [
    "Lunch",
    "Makan siang",
    [
      "ayam",
      "ikan",
      "daging",
      "sayur",
      "telur",
      "tahu tempe",
    ]
  ],

  malam: [
    "Dinner",
    "Makan malam",
    [
      "ikan",
      "seafood",
      "ayam",
      "nasi",
      "daging",
      "telur",
    ]
  ]
};

const GRUP = {
  ayam: ["Ayam"],
  telur: ["Telur"],
  ikan: ["Ikan"],
  nasi: ["Nasi"],
  sayur: ["Sayur"],
  daging: ["Daging"],
  roti: ["Roti"],
  mie: ["Mie"],
  umbi: ["Umbi"],
  seafood: ["Seafood"],
  "tahu tempe": ["Tahu Tempe"],
  "sayur buah": ["Sayur Buah"]
};
const KAT = ["Nasi & Mie", "Lauk", "Sayur", "Camilan"],
  KEL = ["Pokok", "Protein", "Sayur", "Bumbu"];
const WARNA = [
  ["#14664a", "#fff"],
  ["#f5b52e", "#2b1d00"],
  ["#c8371f", "#fff"],
  ["#e0ede4", "#15241d"],
];
const clean = (v) =>
  String(v ?? "")
    .replace(/[<>]/g, "")
    .replace(/"/g, "”")
    .trim();
function rapi(r) {
  const b = (r.b || [])
    .map((x) => ({
      i: clean(x.n).toLowerCase(),
      n: clean(x.n),
      g: KEL.includes(x.g) ? x.g : "Bumbu",
      q: +x.q || 0,
      u: clean(x.u),
      h: +x.h || 0,
    }))
    .filter((x) => x.n);
    const contoh = CONTOH.find((c) => c.id === r.id);

const grupSumber =
  r.grup && r.grup.length
    ? r.grup
    : (contoh?.grup || []);
  return {
    id:
      String(r.id || "").replace(/[^a-z0-9]/gi, "") ||
      "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    n: clean(r.n),
    k: KAT.includes(r.k) ? r.k : "Lauk",
    t: +r.t || 30,
    p: +r.p || 2,
    waktu: (r.waktu || []).filter((w) => WAKTU[w]),
   grup: grupSumber.filter((g) => GRUP[g]),
    b,
    s: (r.s || []).map((x) => [clean(x[0]), +x[1] || 0]).filter((x) => x[0]),
  };
}
let R = [],
  I = {};
const susun = () => {
  I = {};
  R.forEach((r) => r.b.forEach((x) => (I[x.i] = [x.n, x.g, x.h])));
};
try {
  R = (JSON.parse(localStorage.getItem(ISI)) || []).map(rapi);
} catch (e) {
  R = [];
}
try {
  if (!R.length && !localStorage.getItem("dapurku-tanpa-contoh")) R = CONTOH.map(rapi);
} catch (e) {
  R = CONTOH.map(rapi);
}
susun();
const simpanIsi = () => {
  susun();
  try {
    localStorage.setItem(ISI, JSON.stringify(R));
    return true;
  } catch (e) {
    return false;
  }
};

const untuk = (w, g) => allowed().filter((r) => r.waktu.includes(w) && r.grup.includes(g));
let muter = null;
const reset = () => {
  clearTimeout(muter);
  muter = null;
  ui.roda = null;
  ui.dapat = null;
  ui.sudut = 0;
};
function roda() {
  const n = ui.roda.length,
    d = 360 / n,
    c = (i) => WARNA[i === n - 1 && n % 4 === 1 ? 1 : i % 4],
    r = ui.dapat && rec(ui.dapat);
  return `<div class="roda"><i class="jarum"></i><div class="piring" id="piring" style="transform:rotate(${ui.sudut || 0}deg);background:conic-gradient(${ui.roda.map((x, i) => `${c(i)[0]} ${i * d}deg ${(i + 1) * d}deg`).join(",")})">
 ${ui.roda.map((x, i) => `<span style="transform:rotate(${(i + 0.5) * d - 90}deg);color:${c(i)[1]}">${((n) => (n.length > 15 ? n.slice(0, 14) + "…" : n))(rec(x).n)}</span>`).join("")}</div></div>
 <div aria-live="polite">${r ? `<h3 style="margin:16px 0 8px">Kamu masak: ${r.n}</h3>${row(r, '<span class="tag">Ketuk untuk lihat resep</span>')}` : ""}</div>`;
}
function ide() {
  const w = ui.waktu,
    g = ui.grup;
  if (!w) return '<p class="sub">Pilih waktu makan dulu.</p>';
  const pilih = `<h3 class="tanya">Mau masak dari apa?</h3><div class="waktu">${WAKTU[w][2].map((k) => `<button class="chip" aria-pressed="${g === k}" data-a="grup" data-v="${k}">${GRUP[k][0]}</button>`).join("")}</div>`;
  if (!g) return pilih;
  const L = untuk(w, g);
  if (!L.length)
    return (
      pilih +
      `<p class="empty" style="margin-top:14px">Belum ada resep ${GRUP[g][0].toLowerCase()} untuk ${WAKTU[w][1].toLowerCase()}.<br><button class="btn w" data-a="baru">Tambah resep</button></p>`
    );
  return (
    pilih +
    `<div class="kepala"><h3>${L.length} resep ${GRUP[g][0].toLowerCase()} untuk ${WAKTU[w][1].toLowerCase()}</h3><button class="btn y" data-a="spin" ${muter ? "disabled" : ""}>${muter ? "Memutar…" : "Spin"}</button></div>
 ${ui.roda ? roda() : ""}<div style="margin-top:12px">${L.map((x) => row(x)).join("")}</div>`
  );
}
function spin() {
  if (muter) return;
  const ids = untuk(ui.waktu, ui.grup).map((r) => r.id);
  if (!ui.roda || ui.roda.join() !== ids.join()) {
    ui.roda = ids;
    ui.sudut = 0;
  }
  const n = ids.length,
    d = 360 / n,
    i = Math.floor(Math.random() * n),
    kini = ui.sudut || 0;
  const tujuan = kini - (kini % 360) + 1800 + 360 - (i + 0.5) * d;
  ui.dapat = null;
  muter = 1;
  render();
  const el = $("piring");
  el.scrollIntoView({ block: "nearest" });
const diam = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
  el.getBoundingClientRect();
  el.style.transform = `rotate(${tujuan}deg)`;
  const id = ui.roda[i];
  muter = setTimeout(
    () => {
      muter = null;
      ui.sudut = tujuan;
      ui.dapat = id;
      if (S.tab === "home") render();
    },
    diam ? 0 : 3600,
  );
}

const KEY = "dapurku-v1";
let S = { tab: "home", have: [], fav: [], log: [], shop: [], porsi: 2, nama: "", diet: [] };
try {
  Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {});
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};
const $ = (x) => document.getElementById(x);
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const rec = (id) => R.find((r) => r.id === id);
const DIET = {
  veg: ["Vegetarian", /ayam|sapi|daging|kambing|udang|ikan|bakso|sosis|teri|tiram|cumi/],
  pedas: ["Tanpa cabai", /cabai|cabe|sambal/],
  telur: ["Alergi telur", /telur/],
  laut: ["Alergi makanan laut", /udang|ikan|tiram|cumi|kerang|teri|terasi|kepiting/],
  susu: ["Alergi susu", /susu|keju|mentega|krim/],
};
const allowed = () =>
  R.filter((r) => !S.diet.some((d) => DIET[d] && r.b.some((x) => DIET[d][1].test(x.i))));
const missing = (r) => r.b.filter((x) => !S.have.includes(x.i));

const FOTO = "dapurku-foto-";

// FOTO KHUSUS RESEP BAWAAN APLIKASI
// Foto hanya bisa diganti oleh pembuat aplikasi melalui VS Code.

const FOTO_BAWAAN = {
  // NASI DAN MIE
  nasgor: "images/nasi goreng kampung (2).jpg",
  nasisapi: "images/nasi goreng daging.jpg",
  timayam: "images/nasi tim ayam.jpg",
  miegor: "images/mie goreng sayur.jpg",

  // TELUR DAN ROTI
  dadar: "images/telur dadar daun bawang.jpg",
  balado: "images/telur balado.jpg",
  eggtoast: "images/egg toast keju.jpg",
  rotibakar: "images/roti panggang telur keju.jpg",
  ceplok: "images/telur ceplok kecap.jpg",


  // AYAM
  ayamkuning: "images/ayam goreng kunyit.jpg",
  ayamkecap: "images/ayam kecap.jpg",
  suwir: "images/ayam suwir kecap.jpg",
  bubur: "images/bubur ayam.jpg",
  sop: "images/supayam.jpg",

  // IKAN
  ikangoreng: "images/ikan goreng jeruk.jpg",
  ikan: "images/ikan kuah kuning.jpg",
  ikansuwir: "images/ikan suwir pedas.jpg",
  supikan: "images/sup ikan bening.jpg",

  // SAYUR
  bayam: "images/sayur bening bayam jagung.jpg",
  capcay: "images/capcay bakso.jpg",
  lodeh: "images/Sayur Lodeh tempe.jpg",
  kangkung: "images/tumis kangkung.jpg",
  supsapi: "images/sup daging sayur.jpg",

  // LAUK DAN LAINNYA
  baksokecap: "images/bakso tumis kecap.jpg",
  tempeorek: "images/orek tempe.jpg",
  perkedel: "images/perkedel kentang.jpg",
  rendang: "images/semur daging kentang.jpg",
  tahu: "images/tahu cabai garam.jpg",
  tumissapi: "images/tumis daging sawi.jpg",
  udang: "images/udang saus tiram.jpg",

};

const foto = {};
try {
  R.forEach((r) => {
    const v = localStorage.getItem(FOTO + r.id);
    if (v && v.startsWith("data:image/")) foto[r.id] = v;
  });
} catch (e) {}

const pic = (r, cls = "") => {
  // Memeriksa apakah resep merupakan resep bawaan
  const resepBawaan = CONTOH.some((c) => c.id === r.id);

  // Resep bawaan memakai foto dari pembuat aplikasi
  // Resep buatan pengguna memakai foto yang diunggah pengguna
  const gambar = resepBawaan
    ? FOTO_BAWAAN[r.id]
    : foto[r.id];

  return gambar
    ? `<img class="pic ${cls}" src="${esc(gambar)}" alt="${esc(r.n)}">`
    : `<span class="pic kosong ${cls}">Foto</span>`;
};

function pasang(file, id) {
  const u = URL.createObjectURL(file),
    im = new Image();
  im.onerror = () => {
    URL.revokeObjectURL(u);
    toast("File itu tidak bisa dibaca. Coba JPG atau PNG.");
  };
  im.onload = () => {
    const k = Math.min(1, 800 / Math.max(im.width, im.height)),
      c = document.createElement("canvas");
    c.width = im.width * k;
    c.height = im.height * k;
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    URL.revokeObjectURL(u);
    foto[id] = c.toDataURL("image/jpeg", 0.8);
    try {
      localStorage.setItem(FOTO + id, foto[id]);
      toast("Foto terpasang");
    } catch (e) {
      toast("Penyimpanan penuh. Foto hanya tampil sampai aplikasi ditutup.");
    }
    render();
    sheet();
  };
  im.src = u;
}
const card = (r) =>
  `<button class="card" data-a="open" data-v="${r.id}">${pic(r)}<h3>${r.n}</h3><small>${r.t} menit · ${r.k}</small></button>`;
const row = (r, extra = "") =>
  `<button class="card row" data-a="open" data-v="${r.id}">${pic(r)}<div><h3>${r.n}</h3><small>${r.t} menit</small>${extra}</div></button>`;
const kosong =
  '<p class="empty">Belum ada resep.<br><button class="btn w" data-a="baru">Tambah resep pertamamu</button><button class="btn o w" data-a="contoh">Isi dengan resep contoh</button></p>';
const none =
  '<p class="empty">Belum ada resep yang cocok. Ubah pencarian atau pantangan di Profile.</p>';

let ui = { q: "", kat: "Semua", hasil: false };
const V = {
  home() {
    const A = allowed(),
      w = ui.waktu,
      cepat = A.filter((r) => r.t <= 20).slice(0, 4);
    return `<h1>${S.nama ? "Halo, " + esc(S.nama) : "Halo, Koki!"}</h1><p class="sub">Mau masak apa hari ini?</p>
 <div class="hero"><h2>Cook With What You Have</h2><p>Pilih isi kulkasmu, kami carikan resepnya.</p><button class="btn y" data-a="tab" data-v="kulkas">Buka kulkasku</button></div>
 <h2 class="judul-section">Ide menu hari ini</h2><div class="waktu">${Object.entries(WAKTU)
 .map(
    ([k, v]) =>
     `<button class="chip" aria-pressed="${w === k}" data-a="waktu" data-v="${k}"><b>${v[0]}</b><small>${v[1]}</small></button>`,
   )
   .join("")}</div>
 ${ide()}
${!R.length
  ? "<h2>Resepmu</h2>" + kosong
  : cepat.length
    ? '<h2 class="judul-section">Cepat jadi, maksimal 20 menit</h2><div class="grid">' +
      cepat.map(card).join("") +
      "</div>"
    : ""}
`;
  },

  kulkas() {
    if (!ui.hasil) {
      const G = ["Pokok", "Protein", "Sayur", "Bumbu"];
      return `<button class="btn o" data-a="tab" data-v="home">‹ Home</button><h1 style="margin-top:14px">Ada bahan apa?</h1><p class="sub">Ketuk semua yang kamu punya.</p>
  ${R.length ? "" : kosong}${G.filter((g) => Object.values(I).some((x) => x[1] === g))
    .map(
      (g) =>
        `<h2>${g}</h2><div class="chips">${Object.keys(I)
          .filter((i) => I[i][1] === g)
          .map(
            (i) =>
              `<button class="chip" aria-pressed="${S.have.includes(i)}" data-a="have" data-v="${i}">${I[i][0]}</button>`,
          )
          .join("")}</div>`,
    )
    .join("")}
  <div class="dock"><button class="btn w" data-a="cari" ${S.have.length ? "" : "disabled"}>Cari resep (${S.have.length} bahan)</button></div>`;
    }
    const m = allowed()
      .map((r) => ({ r, m: missing(r) }))
      .filter((x) => x.m.length < x.r.b.length)
      .sort(
        (a, b) => a.m.length - b.m.length || a.m.length / a.r.b.length - b.m.length / b.r.b.length,
      );
    const item = (x) =>
      row(
        x.r,
        x.m.length
          ? `<span class="tag m">Kurang ${x.m.length}: ${x.m.map((y) => I[y.i][0].toLowerCase()).join(", ")}</span>`
          : '<span class="tag">Semua bahan ada</span>',
      );
    const ok = m.filter((x) => !x.m.length),
      no = m.filter((x) => x.m.length);
    return `<button class="btn o" data-a="ubah">‹ Ubah bahan</button><h1 style="margin-top:14px">Hasil dari kulkasmu</h1>
 ${m.length ? "" : none}${ok.length ? "<h2>Bisa dimasak sekarang</h2>" + ok.map(item).join("") : ""}${no.length ? "<h2>Perlu bahan tambahan</h2>" + no.map(item).join("") : ""}`;
  },
  menu() {
    return `<h1>Menu</h1><input class="field" id="q" type="search" placeholder="Cari nama masakan atau bahan" value="${esc(ui.q)}" aria-label="Cari resep">
 <button class="btn w" data-a="baru" style="margin:0 0 12px">+ Tambah resep</button>
 <div class="chips">${["Semua", "Nasi & Mie", "Lauk", "Sayur", "Camilan"].map((k) => `<button class="chip" aria-pressed="${ui.kat === k}" data-a="kat" data-v="${k}">${k}</button>`).join("")}</div><div id="list" style="margin-top:14px">${list()}</div>`;
  },
  recipe() {
    const f = S.fav.map(rec).filter(Boolean),
      l = S.log.slice(0, 8);
    return `<h1>Resepku</h1><h2>Disimpan</h2>${f.length ? f.map((r) => row(r)).join("") : '<p class="empty">Buka sebuah resep, lalu ketuk “Simpan resep”.<br><button class="btn w" data-a="tab" data-v="menu">Lihat menu</button></p>'}
 <h2>Sudah dimasak</h2>${l.length ? l.map((x) => (rec(x.id) ? row(rec(x.id), `<small>${esc(x.d)}</small>`) : "")).join("") : '<p class="empty">Riwayat masakanmu muncul di sini.</p>'}`;
  },
  shopping() {
    const left = S.shop.filter((x) => !x.ok),
      tot = left.reduce((a, x) => a + (I[x.i] ? I[x.i][2] : 0), 0);
    return `<h1>Belanja</h1><p class="sub">${left.length} barang belum dibeli · perkiraan ${rp(tot)}</p>
 <form id="add"><input class="field" id="item" placeholder="Tambah barang, lalu tekan Enter" aria-label="Tambah barang"></form>
 ${S.shop.length ? S.shop.map((x, n) => `<div class="li ${x.ok ? "done" : ""}"><input type="checkbox" id="c${n}" data-c="${n}" ${x.ok ? "checked" : ""}><span><label for="c${n}">${esc(x.t)}</label></span><button class="x" data-a="del" data-v="${n}" aria-label="Hapus">✕</button></div>`).join("") + '<button class="btn w" data-a="copy">Salin daftar</button><button class="btn o w" data-a="bersih">Hapus yang sudah dibeli</button>' : '<p class="empty">Daftar masih kosong. Bahan yang kurang dari sebuah resep bisa ditambahkan ke sini.</p>'}
 <p class="sub"><small>Harga hanya perkiraan kasar per sekali beli dan bisa berbeda di pasarmu.</small></p>`;
  },
  profile() {
    return `<h1>Profile</h1><input class="field" id="nama" placeholder="Nama panggilanmu" maxlength="20" value="${esc(S.nama)}" aria-label="Nama">
 <h2>Porsi biasa</h2><div class="qty"><button data-a="porsi" data-v="-1" aria-label="Kurangi">−</button><b>${S.porsi} orang</b><button data-a="porsi" data-v="1" aria-label="Tambah">+</button></div>
 <h2>Pantangan</h2><div class="chips">${Object.keys(DIET)
   .map(
     (d) =>
       `<button class="chip" aria-pressed="${S.diet.includes(d)}" data-a="diet" data-v="${d}">${DIET[d][0]}</button>`,
   )
   .join("")}</div>
 <p class="sub"><small>Tetap periksa label kemasan jika kamu punya alergi.</small></p>
 <h2>Isi resepmu</h2><p class="sub">${R.length} resep · ${Object.keys(I).length} bahan</p><button class="btn w" data-a="baru">+ Tambah resep</button>
 <button class="btn o w" data-a="contoh">Isi dengan resep contoh</button>${R.some((r) => CONTOH.some((c) => c.id === r.id)) ? '<button class="btn o w" data-a="buangcontoh">Hapus resep contoh</button>' : ""}
 <button class="btn o w" data-a="salin" ${R.length ? "" : "disabled"}>Salin cadangan isi</button>
 <textarea class="field" id="cadangan" rows="3" placeholder="Tempel cadangan di sini untuk memuatnya kembali" aria-label="Cadangan isi"></textarea><button class="btn o w" data-a="muat">Muat cadangan</button>
 <h2>Catatanmu</h2><p>${S.log.length} kali memasak · ${S.fav.filter(rec).length} resep disimpan</p>`;
  },
};
function list() {
  const q = ui.q.toLowerCase(),
    a = allowed().filter(
      (r) =>
        (ui.kat === "Semua" || r.k === ui.kat) &&
        (r.n + " " + r.b.map((x) => I[x.i][0]).join(" ")).toLowerCase().includes(q),
    );
  return a.length
    ? `<div class="grid">${a.map(card).join("")}</div>`
    : R.length
      ? none
      : '<p class="empty">Belum ada resep.</p>';
}

function render(top) {
  const y = $("main").scrollTop;
  $("main").innerHTML = V[S.tab]();
  $("main").scrollTop = top ? 0 : y;
  const n = S.shop.filter((x) => !x.ok).length;
  $("nav").innerHTML = [
    ["home", "🏠", "Home"],
    ["menu", "🍲", "Menu"],
    ["recipe", "📖", "Recipe"],
    ["shopping", "🛒", "Shopping"],
    ["profile", "👤", "Profile"],
  ]
    .map(
      ([k, e, t]) =>
        `<button data-a="tab" data-v="${k}" ${S.tab === k || (S.tab === "kulkas" && k === "home") ? 'aria-current="page"' : ""}><span aria-hidden="true">${e}</span>${t}${k === "shopping" && n ? `<b>${n}</b>` : ""}</button>`,
    )
    .join("");
}

// Detail resep, mode memasak, hasil akhir
let cur = null,
  step = -1,
  left = 0,
  timer = null,
  end = 0;
const stop = () => {
  clearInterval(timer);
  timer = null;
};
const fmt = (s) =>
  String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
const num = (q) => (q ? (Math.round(((q * S.porsi) / cur.p) * 4) / 4).toLocaleString("id-ID") : "");

function sheet(top) {
  const r = cur,
    el = $("sheet");

  if (!r) {
    el.hidden = true;
    return;
  }

  el.hidden = false;
  const y = el.scrollTop;

  if (step < 0) {
    const m = S.have.length ? missing(r) : r.b;

    // Memeriksa resep bawaan aplikasi
    const resepBawaan = CONTOH.some((c) => c.id === r.id);

    el.innerHTML = `
      <button class="btn o" data-a="close">‹ Kembali</button>

      ${pic(r, "besar")}

      ${!resepBawaan ? `
        <label class="btn o w unggah">
          ${foto[r.id] ? "Ganti foto" : "Tambah foto"}
          <input type="file" accept="image/*" id="file" class="sr">
        </label>

        ${foto[r.id] ? `
          <button class="btn o w" data-a="hapusfoto">
            Hapus foto
          </button>
        ` : ""}
      ` : ""}

      <h1>${r.n}</h1>
      <p class="sub">${r.t} menit · ${r.k}</p>

      <h2>Bahan</h2>

      <div class="qty">
        <button data-a="porsi" data-v="-1" aria-label="Kurangi porsi">−</button>
        <b>${S.porsi} porsi</b>
        <button data-a="porsi" data-v="1" aria-label="Tambah porsi">+</button>
      </div>

      ${r.b.map((x) => `
        <div class="li">
          <span>
            ${I[x.i][0]}
            ${S.have.length
              ? (S.have.includes(x.i)
                  ? ' <span class="tag">ada</span>'
                  : ' <span class="tag m">belum ada</span>')
              : ""}
          </span>
          <b>${num(x.q)} ${x.u}</b>
        </div>
      `).join("")}

      ${m.length ? `
        <button class="btn o w" data-a="beli">
          Masukkan ${m.length} bahan ke daftar belanja
        </button>
      ` : ""}

      <button class="btn o w" data-a="fav">
        ${S.fav.includes(r.id) ? "♥ Tersimpan" : "♡ Simpan resep"}
      </button>

      <button class="btn w" data-a="mulai">
        Mulai memasak
      </button>

      <button class="btn o w" data-a="ubahresep">
        Ubah resep
      </button>

      <button class="btn o w" data-a="hapus">
        Hapus resep
      </button>
    `;

  } else if (step < r.s.length) {

    // TAMPILAN LANGKAH MEMASAK
    const [t, min] = r.s[step];

    el.innerHTML = `
      <button class="btn o" data-a="detail">‹ Lihat bahan</button>

      <div class="bar">
        <i style="width:${((step + 1) / r.s.length) * 100}%"></i>
      </div>

      <p class="sub">
        Langkah ${step + 1} dari ${r.s.length} · ${r.n}
      </p>

      <p class="step">${t}</p>

      ${min ? `
        <div class="timer" id="time">${fmt(left)}</div>
        <button class="btn y w" data-a="timer" id="tbtn">
          ${timer ? "Jeda timer" : left ? "Mulai timer" : "Ulangi timer"}
        </button>
      ` : ""}

      <div class="two">
        <button class="btn o" data-a="prev">Sebelumnya</button>
        <button class="btn" data-a="next">
          ${step === r.s.length - 1 ? "Selesai" : "Lanjut"}
        </button>
      </div>
    `;

  } else {

    // TAMPILAN MASAKAN SELESAI
    el.innerHTML = `
      <div style="text-align:center;padding-top:20px">
        <h1>Matang!</h1>
        <p class="sub">${r.n} siap disajikan.</p>

        ${pic(r, "besar")}

        <button class="btn w" data-a="done">
          Catat di riwayat
        </button>

        <button class="btn o w" data-a="close">
          Tutup
        </button>
      </div>
    `;
  }

  el.scrollTop = top ? 0 : y;
}
function go(n) {
  stop();
  step = n;
  left = (cur.s[n]?.[1] || 0) * 60;
  sheet(true);
}
let edit = null;
const baris = (
  x = {},
) => `<div class="baris"><input class="field penuh" name="bn" placeholder="Nama bahan" aria-label="Nama bahan" value="${x.n || ""}">
<input class="field" name="bq" type="number" min="0" step="any" inputmode="decimal" placeholder="Jumlah" aria-label="Jumlah" value="${x.q || ""}"><input class="field" name="bu" placeholder="Satuan (butir, g)" aria-label="Satuan" value="${x.u || ""}">
<select class="field" name="bg" aria-label="Kelompok bahan">${KEL.map((k) => `<option ${x.g === k ? "selected" : ""}>${k}</option>`).join("")}</select><input class="field" name="bh" type="number" min="0" inputmode="numeric" placeholder="Harga (Rp)" aria-label="Harga" value="${x.h || ""}">
<button type="button" class="btn o penuh" data-a="hapusbaris" style="margin-top:8px">Hapus bahan ini</button></div>`;
const cek = (nama, obj, i, pilih) =>
  `<div class="cek">${Object.entries(obj)
    .map(
      ([k, v]) =>
        `<label><input type="checkbox" name="${nama}" value="${k}" ${pilih.includes(k) ? "checked" : ""}> ${v[i]}</label>`,
    )
    .join("")}</div>`;
function formulir(r) {
  edit = r ? r.id : "";
  const x = r || {
    n: "",
    k: "Lauk",
    t: "",
    p: 2,
    waktu: ui.waktu ? [ui.waktu] : [],
    grup: ui.grup ? [ui.grup] : [],
    b: [{}],
    s: [],
  };
  $("form").innerHTML =
    `<button class="btn o" data-a="batal">‹ Batal</button><h1>${r ? "Ubah resep" : "Resep baru"}</h1><form id="f" novalidate>
 <label for="fn">Nama masakan</label><input class="field" id="fn" name="n" value="${x.n}">
 <label for="fk">Kategori</label><select class="field" id="fk" name="k">${KAT.map((k) => `<option ${x.k === k ? "selected" : ""}>${k}</option>`).join("")}</select>
 <label for="ft">Lama memasak (menit)</label><input class="field" id="ft" name="t" type="number" min="1" value="${x.t}">
 <label for="fp">Untuk berapa porsi</label><input class="field" id="fp" name="p" type="number" min="1" value="${x.p}">
 <label>Waktu makan</label>${cek("waktu", WAKTU, 1, x.waktu)}<label>Bahan utama</label>${cek("grup", GRUP, 0, x.grup)}
 <label>Bahan</label><div id="rows">${x.b.map(baris).join("")}</div><button type="button" class="btn o w" data-a="tambahbaris">+ Tambah bahan</button>
 <label for="fs">Langkah memasak</label><p class="sub">Satu baris untuk satu langkah. Untuk timer, akhiri dengan | dan jumlah menit, contoh: Rebus telur | 10</p>
 <textarea class="field" id="fs" name="s" rows="7">${x.s.map(([t, m]) => (m ? t + " | " + m : t)).join("\n")}</textarea>
 <button class="btn w" type="submit">Simpan resep</button></form>`;
  $("form").hidden = false;
  $("form").scrollTop = 0;
}
function simpanResep(f) {
  const d = new FormData(f),
    a = (k) => d.getAll(k),
    g = a("bg"),
    q = a("bq"),
    u = a("bu"),
    h = a("bh");
  const r = rapi({
    id: edit,
    n: d.get("n"),
    k: d.get("k"),
    t: d.get("t"),
    p: d.get("p"),
    waktu: a("waktu"),
    grup: a("grup"),
    b: a("bn").map((n, i) => ({ n, g: g[i], q: q[i], u: u[i], h: h[i] })),
    s: d
      .get("s")
      .split("\n")
      .map((l) => {
        const m = l.match(/^(.*)\|\s*(\d+)\s*(menit)?\s*$/);
        return m ? [m[1], m[2]] : [l, 0];
      }),
  });
  const kurang = !r.n
    ? "nama masakan"
    : !r.waktu.length
      ? "waktu makan"
      : !r.grup.length
        ? "bahan utama"
        : !r.b.length
          ? "minimal satu bahan"
          : !r.s.length
            ? "minimal satu langkah"
            : "";
  if (kurang) {
    toast("Lengkapi dulu: " + kurang);
    return;
  }
  const n = R.findIndex((x) => x.id === r.id);
  if (n < 0) R.unshift(r);
  else R[n] = r;
  const ok = simpanIsi();
  $("form").hidden = true;
  reset();
  toast(ok ? "Resep tersimpan" : "Penyimpanan penuh. Salin cadangan sekarang.");
  if (cur) {
    cur = r;
    go(-1);
  }
  render();
}

let tt;
function toast(t) {
  $("toast").textContent = t;
  $("toast").hidden = false;
  clearTimeout(tt);
  tt = setTimeout(() => ($("toast").hidden = true), 2200);
}
function addShop(i, t) {
  if (!S.shop.some((x) => x.t === t && !x.ok)) S.shop.push({ i, t, ok: false });
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const a = b.dataset.a,
    v = b.dataset.v;
  if (a === "tab") {
    S.tab = v;
    ui.hasil = false;
    cur = null;
    stop();
    save();
    render(true);
    sheet();
    return;
  }
  if (a === "baru") {
    formulir();
    return;
  }
  if (a === "ubahresep") {
    formulir(cur);
    return;
  }
  if (a === "batal") {
    $("form").hidden = true;
    return;
  }
  if (a === "tambahbaris") {
    $("rows").insertAdjacentHTML("beforeend", baris());
    return;
  }
  if (a === "hapusbaris") {
    b.closest(".baris").remove();
    return;
  }
  if (a === "hapus") {
    if (b.dataset.yakin) {
      R = R.filter((x) => x.id !== cur.id);
      delete foto[cur.id];
      try {
        localStorage.removeItem(FOTO + cur.id);
      } catch (e) {}
      simpanIsi();
      reset();
      cur = null;
      stop();
      sheet();
      render();
      toast("Resep dihapus");
    } else {
      b.dataset.yakin = 1;
      b.textContent = "Ketuk sekali lagi untuk menghapus";
    }
    return;
  }
  if (a === "salin") {
    const t = JSON.stringify(R);
    $("cadangan").value = t;
    Promise.resolve()
      .then(() => navigator.clipboard.writeText(t))
      .then(
        () => toast("Cadangan disalin (tanpa foto)"),
        () => {
          $("cadangan").select();
          toast("Salin teks di kotak secara manual");
        },
      );
    return;
  }
  if (a === "muat") {
    let d;
    try {
      d = JSON.parse($("cadangan").value)
        .map(rapi)
        .filter((r) => r.n && r.b.length && r.s.length);
    } catch (e) {}
    if (!d || !d.length) {
      toast("Teks cadangan tidak dikenali");
      return;
    }
    d.forEach((r) => {
      const n = R.findIndex((x) => x.id === r.id);
      if (n < 0) R.push(r);
      else R[n] = r;
    });
    simpanIsi();
    reset();
    render();
    toast(d.length + " resep dimuat");
    return;
  }
  if (a === "contoh") {
    const baru = CONTOH.filter((c) => !R.some((r) => r.id === c.id)).map(rapi);
    R.push(...baru);
    simpanIsi();
    reset();
    render();
    toast(baru.length ? baru.length + " resep contoh ditambahkan" : "Resep contoh sudah ada");
    return;
  }
  if (a === "buangcontoh") {
    if (!b.dataset.yakin) {
      b.dataset.yakin = 1;
      b.textContent = "Ketuk lagi: resep contoh, termasuk yang sudah diubah, dihapus";
      return;
    }
    R = R.filter((r) => !CONTOH.some((c) => c.id === r.id));
    try {
      localStorage.setItem("dapurku-tanpa-contoh", "1");
    } catch (e) {}
    simpanIsi();
    reset();
    render();
    toast("Resep contoh dihapus");
    return;
  }
  if (a === "open") {
    cur = rec(v);
    go(-1);
    return;
  }
  if (a === "close") {
    cur = null;
    stop();
    sheet();
    return;
  }
  if (a === "mulai") {
    go(0);
    return;
  }
  if (a === "detail") {
    go(-1);
    return;
  }
  if (a === "prev") {
    go(step - 1);
    return;
  }
  if (a === "next") {
    go(step + 1);
    return;
  }
  if (a === "timer") {
    if (timer) {
      stop();
    } else {
      if (!left) left = cur.s[step][1] * 60;
      end = Date.now() + left * 1000;
      timer = setInterval(() => {
        left = Math.max(0, Math.round((end - Date.now()) / 1000));
        if ($("time")) $("time").textContent = fmt(left);
        if (!left) {
          stop();
          sheet();
          toast("Waktu habis! Cek masakanmu.");
        }
      }, 250);
    }
    sheet();
    return;
  }
  if (a === "have") S.have = S.have.includes(v) ? S.have.filter((x) => x !== v) : [...S.have, v];
  if (a === "cari") {
    ui.hasil = true;
    render(true);
    return;
  }
  if (a === "ubah") {
    ui.hasil = false;
    render(true);
    return;
  }
  if (a === "waktu") {
    reset();
    ui.waktu = v;
    ui.grup = null;
  }
  if (a === "grup") {
    reset();
    ui.grup = v;
  }
  if (a === "spin") {
    spin();
    return;
  }
  if (a === "kat") ui.kat = v;
  if (a === "porsi") {
    S.porsi = Math.min(12, Math.max(1, S.porsi + +v));
  }
  if (a === "diet") S.diet = S.diet.includes(v) ? S.diet.filter((x) => x !== v) : [...S.diet, v];
  if (a === "fav") {
    S.fav = S.fav.includes(cur.id) ? S.fav.filter((x) => x !== cur.id) : [cur.id, ...S.fav];
  }
  if (a === "beli") {
    (S.have.length ? missing(cur) : cur.b).forEach((x) => addShop(x.i, I[x.i][0]));
    toast("Sudah masuk daftar belanja");
  }
  if (a === "hapusfoto") {
    delete foto[cur.id];
    try {
      localStorage.removeItem(FOTO + cur.id);
    } catch (e) {}
  }
  if (a === "done") {
    S.log.unshift({
      id: cur.id,
      d: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long" }),
    });
    cur = null;
    S.tab = "recipe";
    toast("Tercatat. Selamat makan!");
  }
  if (a === "del") S.shop.splice(+v, 1);
  if (a === "bersih") S.shop = S.shop.filter((x) => !x.ok);
  if (a === "copy") {
    const t = S.shop
      .filter((x) => !x.ok)
      .map((x) => "- " + x.t)
      .join("\n");
    Promise.resolve()
      .then(() => navigator.clipboard.writeText(t))
      .then(
        () => toast("Daftar disalin"),
        () => toast("Tidak bisa menyalin di perangkat ini"),
      );
    return;
  }
  save();
  render();
  sheet();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "q") {
    ui.q = e.target.value;
    $("list").innerHTML = list();
  }
  if (e.target.id === "nama") {
    S.nama = e.target.value;
    save();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "file") {
    if (e.target.files[0]) pasang(e.target.files[0], cur.id);
    return;
  }
  const c = e.target.dataset.c;
  if (c !== undefined) {
    S.shop[c].ok = e.target.checked;
    save();
    render();
  }
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id === "f") {
    simpanResep(e.target);
    return;
  }
  const t = $("item")?.value.trim();
  if (t) {
    addShop("", t);
    save();
    render();
    $("item").focus();
  }
});

render(true);
sheet(true);
