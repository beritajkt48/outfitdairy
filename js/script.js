/* =====================================================
   DATA PRODUK — EDIT BAGIAN INI SAJA
   -----------------------------------------------------
   Cara menambah produk: salin satu blok { ... }, tempel
   di bawahnya (jangan lupa koma), lalu ubah isinya.
   Cara mengubah: edit nilai di dalam blok.
   Cara menghapus: hapus satu blok { ... } beserta komanya.

   id        : angka unik, tidak boleh sama dengan produk lain
   member    : nama member JKT48
   category  : harus salah satu dari: Atasan, Bawahan,
               Aksesoris, Sepatu, Parfum
   name      : nama produk
   image     : URL gambar PNG rasio 1:1 (disarankan 1080x1080),
               atau file lokal di folder img, contoh: "img/indah-parfum.png"
   image2    : (OPSIONAL) gambar kedua. Jika diisi, muncul tombol
               panah di sisi kanan gambar untuk menggeser ke gambar
               kedua. Jika tidak diisi, kartu tampil seperti biasa.
               Contoh: image2: "img/indah-parfum-2.png",
   shopeeUrl : link produk Shopee yang asli
   ===================================================== */
const products = [
  {
    id: 90,
    member: "Daisy",
    category: "Aksesoris",
    name: "PM ORIGINAL RIIZE FLUFFY CLUB SERIES MINI POUCH KEYCHAIN SELECTED & BLIND BOX",
    image: "https://img.digitive.my.id/daisy-9899182.png",
    image2: "https://img.digitive.my.id/daisy-4788276.png",
    shopeeUrl: "https://s.shopee.co.id/4qHqW1BjTL"
  },
   {
    id: 89,
    member: "Indah",
    category: "Aksesoris",
    name: "Samo Ondoh Zipper Shopper Bag L Baked Black",
    image: "https://img.digitive.my.id/indah-1917279.png",
    image2: "https://img.digitive.my.id/indah-8643249.png",
    shopeeUrl: "https://s.shopee.co.id/gSHY1fInV"
  },
   {
    id: 88,
    member: "Oline",
    category: "Aksesoris",
    name: "LeSportsac SNOOPY BACKPACK In SNOOPY BACKPACK L1230E962W23",
    image: "https://img.digitive.my.id/oline-8070915.png",
    image2: "https://img.digitive.my.id/oline-4785063.png",
    shopeeUrl: "https://s.shopee.co.id/6VQ4TxyKxu"
  },
   {
    id: 87,
    member: "Christy",
    category: "Aksesoris",
    name: "OHSOME - Mostorhata Baseball Cap Topi Bisbol Warna Abu Muda Gaya Retro",
    image: "https://img.digitive.my.id/christy-8217161.png",
    image2: "https://img.digitive.my.id/christy-9674365.png",
    shopeeUrl: "https://s.shopee.co.id/70ML4dXQ5x"
  },
   {
    id: 86,
    member: "Fiony",
    category: "Aksesoris",
    name: "Infinix TWS XE05P - ZCLIP 2 Pro - AI ENC Crystal Clear Calls - IP54 - 35 hours total playtime",
    image: "img/fiony-0810264.png",
    image2: "https://img.digitive.my.id/fiony-1996467.png",
    shopeeUrl: "https://s.shopee.co.id/3LT2fRcWLG"
  },
   {
    id: 85,
    member: "Gracie",
    category: "Atasan",
    name: "Mono-Mart Number Embroidery Short Sleeve Track Jacket",
    image: "img/gracie-5541450.png",
    image2: "img/gracie-8690097.png",
    shopeeUrl: "https://s.shopee.co.id/1CUID0RdP"
  },
   {
    id: 84,
    member: "Intan",
    category: "Atasan",
    name: "Outer Batik wanita modern Cardigan Rayon premium allsize",
    image: "img/intan-5359354.png",
    image2: "img/intan-2323543.png",
    shopeeUrl: "https://s.shopee.co.id/AKcgb48fdE"
  },
   {
    id: 83,
    member: "Freya",
    category: "Atasan",
    name: "[HEYSOUL] Y2k Diagonal Neckline Off Shoulder Mesh Top Slim Atasan Crop Wanita Baju Outer Transparan",
    image: "img/freya-2765950.png",
    image2: "img/freya-3760952.png",
    shopeeUrl: "https://s.shopee.co.id/5VXQpzMIGb"
  },
   {
    id: 82,
    member: "Aralie",
    category: "Atasan",
    name: "LILO Walter Blazer | Blazer Wanita | Outer Wanita | Blazer Oversize Autumn Spring Winter | Outer Musim Dingin | Cardigan Blazer Winter",
    image: "img/aralie-9273001.png",
    image2: "img/aralie-2249020.png",
    shopeeUrl: "https://s.shopee.co.id/9Kk9OoDuDI"
  },
   {
    id: 81,
    member: "Gita",
    category: "Atasan",
    name: "LIBBY Tank Top Curly",
    image: "img/gita-4793423.png",
    image2: "img/gita-4168794.png",
    shopeeUrl: "https://s.shopee.co.id/70MEcNLCQ2"
  },
   {
    id: 80,
    member: "Indah",
    category: "Bawahan",
    name: "Mera and Jenar - Dayanara Skirt",
    image: "img/indah-5965636.png",
    image2: "img/indah-8926355.png",
    shopeeUrl: "https://s.shopee.co.id/40id2eGyN0"
  },
   {
    id: 79,
    member: "Indah",
    category: "Atasan",
    name: "Mera and Jenar - Silawarti Top Sleeveless",
    image: "img/indah-2935746.png",
    image2: "img/indah-2623180.png",
    shopeeUrl: "https://s.shopee.co.id/30q5qgJKwG"
  },
   {
    id: 78,
    member: "Gracie",
    category: "Atasan",
    name: "Charlotte Dress / Mini Dress / Dress Wanita",
    image: "img/gracie-9398143.png",
    image2: "img/gracie-3102221.png",
    shopeeUrl: "https://s.shopee.co.id/1LhrrGuhjE"
  },
   {
    id: 77,
    member: "Kathrina",
    category: "Atasan",
    name: "With Love The Brand | Alexie Mini Dress | Halter Neck Fit & Flare Dress | Elegant Feminine Mini Dress",
    image: "img/kathrina-7780781.png",
    image2: "img/kathrina-3080844.png",
    shopeeUrl: "https://s.shopee.co.id/AUw6lyTqKQ"
  },
   {
    id: 76,
    member: "Delynn",
    category: "Atasan",
    name: "With Love The Brand x Shannon | ANGELYN DRESS | Dress Wanita",
    image: "img/delynn-3740964.png",
    image2: "img/delynn-2824308.png",
    shopeeUrl: "https://s.shopee.co.id/6An7br1iRR"
  },
   {
    id: 75,
    member: "Fiony",
    category: "Atasan",
    name: "RUE | CLASSIC TEE | Atasan Kaos Tshirt Tee Offshoulder Assymetric Logo Basic Casual",
    image: "img/fiony-7629086.png",
    image2: "img/fiony-1258158.png",
    shopeeUrl: "https://s.shopee.co.id/8VB27TjGlS"
  },
   {
    id: 74,
    member: "Greesel",
    category: "Atasan",
    name: "With Love The Brand | AMARA TOP | Atasan Wanita Elegan | Blouse Layered Cantik",
    image: "img/greesel-7043148.png",
    image2: "img/greesel-9418524.png",
    shopeeUrl: "https://s.shopee.co.id/2VtoyGk9jd"
  },
   {
    id: 73,
    member: "Fera",
    category: "Parfum",
    name: "Mykonos Monaco Royale Extrait de Parfume",
    image: "img/fera-6202180.png",
    image2: "img/fera-1994641.png",
    shopeeUrl: "https://s.shopee.co.id/9AQiuN1FDt"
  },
   {
    id: 72,
    member: "Lia",
    category: "Atasan",
    name: "Susana Mall - Dress Early Autumn Fairy",
    image: "img/lia-9733000.png",
    image2: "img/lia-6804598.png",
    shopeeUrl: "https://s.shopee.co.id/20xYMzdD43"
  },
   {
    id: 71,
    member: "Nayla",
    category: "Atasan",
    name: "Sweater Rajut Motif Kabel Patchwork Musim Gugur",
    image: "img/Nayla-0672171.png",
    image2: "img/Nayla-9089601.png",
    shopeeUrl: "https://s.shopee.co.id/5VXQXFkxue"
  },
   {
    id: 70,
    member: "Lana",
    category: "Atasan",
    name: "TREPUB T-shirt Oversize Blue Love Baju Kaos Korean",
    image: "img/lana-7822497.png",
    image2: "img/lana-0030711.png",
    shopeeUrl: "https://s.shopee.co.id/60Tg6zV7WC"
  },
    {
    id: 69,
    member: "Indah",
    category: "Parfum",
    name: "HMNS - EoN Infusé de Terra EDP - Parfum",
    image: "img/indah-9857749.png",
    image2: "img/indah-5470964.png",
    shopeeUrl: "https://s.shopee.co.id/5AuZ7JoZsV"
  },
   {
    id: 68,
    member: "Fritzy",
    category: "Atasan",
    name: "Converse - Graphic Wordmark Logo Tee T Shirt",
    image: "img/fritzy-2020365.png",
    image2: "img/fritzy-4177912.png",
    shopeeUrl: "https://s.shopee.co.id/2LaNjwzlA7"
  },
   {
    id: 67,
    member: "Raisha",
    category: "Atasan",
    name: "Old Money - Square Neck Slim Fit Bodysuit",
    image: "img/raisha-4007412.png",
    image2: "img/raisha-6383653.png",
    shopeeUrl: "https://s.shopee.co.id/9AQhsLq1QA"
  },
   {
    id: 66,
    member: "Gita & Delynn",
    category: "Aksesoris",
    name: "Glazed id - Earphone Wrapped DIY",
    image: "img/gitadelynn-9832863.png",
    image2: "img/gitadelynn-0242182.png",
    shopeeUrl: "https://s.shopee.co.id/2gDE8G9XCy"
  },
   {
    id: 65,
    member: "Kathrina",
    category: "Aksesoris",
    name: "Deus Ex Machina - Strata Beanie - Topi",
    image: "img/kathrina-6421965.png",
    image2: "img/kathrina-3553673.png",
    shopeeUrl: "https://s.shopee.co.id/9AQhs3NtC8"
  },
   {
    id: 64,
    member: "Gita",
    category: "Aksesoris",
    name: "moving.onn - Kalung Liontin Berlubang Geometris Pink",
    image: "img/gita-6174806.png",
    image2: "img/gita-5685480.png",
    shopeeUrl: "https://s.shopee.co.id/20xXKcQpxb"
  },
   {
    id: 63,
    member: "Greesel",
    category: "Aksesoris",
    name: "Charm - Kalung Liontin Ikan Berwarna",
    image: "img/greesel-2885013.png",
    image2: "img/greesel-0248467.png",
    shopeeUrl: "https://s.shopee.co.id/5AuZ6GOek5"
  },
   {
    id: 62,
    member: "Olla",
    category: "Aksesoris",
    name: "Samo Ondoh - Belt Mondo Bag - Tas",
    image: "img/olla-9819615.png",
    image2: "img/olla-3772558.png",
    shopeeUrl: "https://s.shopee.co.id/5VXPUfADN5"
  },
   {
    id: 61,
    member: "Gita",
    category: "Aksesoris",
    name: "Flirty - Fish Crossbody Bag - Tas Ikan",
    image: "img/gita-9597746.png",
    image2: "img/gita-1238649.png",
    shopeeUrl: "https://s.shopee.co.id/80EkT6Hrs8"
  },
   {
    id: 60,
    member: "Christy",
    category: "Atasan",
    name: "Bershka - Short Sleeve Sport Print T-Shirt",
    image: "img/christy-8374792.png",
    image2: "img/christy-2719359.png",
    shopeeUrl: "https://s.shopee.co.id/5fqpgJVIX7"
  },
   {
    id: 59,
    member: "Gita",
    category: "Atasan",
    name: "Loyure Store - EDEN Basic Top T-Shirt",
    image: "img/gita-7898369.png",
    image2: "img/gita-7166533.png",
    shopeeUrl: "https://s.shopee.co.id/9V3YFEbk1x"
  },
   {
    id: 58,
    member: "Intan",
    category: "Atasan",
    name: "IWEARGRACIE - Argyle Knit Long Sleeve Top",
    image: "img/intan-9933164.png",
    image2: "img/intan-7837701.png",
    shopeeUrl: "https://s.shopee.co.id/7pvKG0cZPN"
  },
   {
    id: 57,
    member: "Nala",
    category: "Atasan",
    name: "AVICA - Know Who You Are Baby Tee",
    image: "img/nala-1342070.png",
    image2: "img/nala-5705148.png",
    shopeeUrl: "https://s.shopee.co.id/6L6WT4i7NO"
  },
   {
    id: 56,
    member: "Virgi",
    category: "Atasan",
    name: "InKano - Celite Crop Shirt",
    image: "img/virgi-1749578.png",
    image2: "img/virgi-1109811.png",
    shopeeUrl: "https://s.shopee.co.id/1LhqVKpJUf"
  },
   {
    id: 55,
    member: "Lily",
    category: "Atasan",
    name: "SIGNORE - Jaket Chongsam Suede",
    image: "img/lily-2056324.png",
    image2: "img/lily-4298137.png",
    shopeeUrl: "https://s.shopee.co.id/2BGxUhlzFs"
  },
   {
    id: 54,
    member: "Gracie",
    category: "Atasan",
    name: "Thesilversky - Harry Potter T-shirt",
    image: "img/gracie-4561992.png",
    image2: "img/gracie-9450898.png",
    shopeeUrl: "https://s.shopee.co.id/LpJIoVfDO"
  },
    {
    id: 53,
    member: "Freya",
    category: "Atasan",
    name: "Uniqlo - Ribbed Long Sleeve Hoodie",
    image: "img/freya-5499924.png",
    image2: "img/freya-8386053.png",
    shopeeUrl: "https://s.shopee.co.id/2LaNgJSM7k"
  },
   {
    id: 52,
    member: "Levi",
    category: "Atasan",
    name: "Berynette - Colour Block Knit Pullover",
    image: "img/levi-3962901.png",
    image2: "img/levi-5708073.png",
    shopeeUrl: "https://s.shopee.co.id/11505hOLCl"
  },
   {
    id: 51,
    member: "Cynthia",
    category: "Atasan",
    name: "Bershka - Flock Printed Tulle Midi Dress",
    image: "img/cynthia-4198452.png",
    image2: "img/cynthia-9174305.png",
    shopeeUrl: "https://s.shopee.co.id/8fURDcPzpw"
  },
   {
    id: 50,
    member: "Lana",
    category: "Atasan",
    name: "EMITA BLOOM flowers halter flowy - Mini Dress",
    image: "img/lana-6456657.png",
    image2: "img/lana-7468975.png",
    shopeeUrl: "https://s.shopee.co.id/5fqpdCUCbk"
  },
   {
    id: 49,
    member: "Cynthia",
    category: "Atasan",
    name: "She Wears Sugar – Lover Girl Dress - Mini Dress",
    image: "img/cynthia-9800485.png",
    image2: "img/cynthia-4711680.png",
    shopeeUrl: "https://s.shopee.co.id/9AQhnKgDkc"
  },
   {
    id: 48,
    member: "Feni",
    category: "Aksesoris",
    name: "Supreme Denim Camp Cap - Topi",
    image: "img/feni-5422624.png",
    image2: "img/feni-5569469.png",
    shopeeUrl: "https://s.shopee.co.id/40ibdbWU7i"
  },
   {
    id: 47,
    member: "Lyn",
    category: "Aksesoris",
    name: "Longchamp - Le Pliage Green Pouch With Handle - Tas",
    image: "img/lyn-2120805.png",
    image2: "img/lyn-0483781.png",
    shopeeUrl: "https://s.shopee.co.id/907HaX5ow7"
  },
   {
    id: 46,
    member: "Lyn",
    category: "Aksesoris",
    name: "NIKE Futura Washed Cap - Topi",
    image: "img/lyn-8084966.png",
    image2: "img/lyn-4036751.png",
    shopeeUrl: "https://s.shopee.co.id/9Kk7z0MHQ4"
  },
   {
    id: 45,
    member: "Greesel",
    category: "Aksesoris",
    name: "New Era 9FORTY A-Frame Pebble Stone New York Yankees - Topi",
    image: "img/greesel-1589520.png",
    image2: "img/greesel-6951716.png",
    shopeeUrl: "https://s.shopee.co.id/2Vtnq9PFSF"
  },
   {
    id: 44,
    member: "Christy",
    category: "Atasan",
    name: "Wildtime&Co - Fourlane Combine Stripe Shirt Series - Kemeja",
    image: "img/christy-6485017.png",
    image2: "img/christy-8308994.png",
    shopeeUrl: "https://s.shopee.co.id/9fMyN4cwGQ"
  },
   {
    id: 43,
    member: "Erine",
    category: "Atasan",
    name: "Pomelo Embroidered Cardigan",
    image: "img/erine-4610627.png",
    image2: "img/erine-9487505.png",
    shopeeUrl: "https://s.shopee.co.id/5qAFnmbjKr"
  },
   {
    id: 42,
    member: "Lily",
    category: "Atasan",
    name: "COLORBOX Embroidered Long Sleeve Cardigan",
    image: "img/lily-9767873.png",
    image2: "img/lily-7794924.png",
    shopeeUrl: "https://s.shopee.co.id/3qPBPtnMF7"
  },
   {
    id: 41,
    member: "Delynn",
    category: "Aksesoris",
    name: "Kerior Kalung Mata Harimau",
    image: "img/delynn-1227625.png",
    image2: "img/delynn-0422870.png",
    shopeeUrl: "https://s.shopee.co.id/LpJFG7ilM"
  },
   {
    id: 40,
    member: "Ella",
    category: "Aksesoris",
    name: "Miniso x Miffy - Penutup Mata",
    image: "img/ella-iqwehj2.png",
    image2: "img/ella-iqwehj22.png",
    shopeeUrl: "https://s.shopee.co.id/3qPBOpjHzM"
  },
   {
    id: 39,
    member: "Jemima",
    category: "Atasan",
    name: "KEYCLOTHINGLINE - Taylor Dress",
    image: "img/jemima-keyclothingline-taylor-dress.png",
    image2: "img/jemima-keyclothingline-taylor-dress2.png",
    shopeeUrl: "https://s.shopee.co.id/2qVdp9Wtym"
  },
   {
    id: 38,
    member: "Bella",
    category: "Atasan",
    name: "COLORBOX - Oversized Short Sleeve Lace Jersey",
    image: "img/bella-colorbox-oversize-short-sleeve-lace-jersey.png",
    image2: "img/bella-colorbox-oversize-short-sleeve-lace-jersey2.png",
    shopeeUrl: "https://s.shopee.co.id/4VdrniH9Kk"
  },
   {
    id: 37,
    member: "Freya",
    category: "Atasan",
    name: "Vintage Mesh Dress",
    image: "img/freya-vintage-mesh-dress.png",
    image2: "img/freya-vintage-mesh-dress2.png",
    shopeeUrl: "https://s.shopee.co.id/3qO9h1E5Yt"
  },
   {
    id: 36,
    member: "Indah",
    category: "Atasan",
    name: "Lewiish - Kiara Dress",
    image: "img/indah-lewlish-dress.png",
    image2: "img/indah-lewlish-dress2.png",
    shopeeUrl: "https://s.shopee.co.id/1BNOW3CFEl"
  },
   {
    id: 35,
    member: "Michie",
    category: "Atasan",
    name: "MAXI DRESS COQUETTE VIETNAM",
    image: "img/michie-maxi-dress-coquette.png",
    image2: "img/michie-maxi-dress-coquette2.png",
    shopeeUrl: "https://s.shopee.co.id/1BNOVS4qg2"
  },
   {
    id: 34,
    member: "Oline",
    category: "Atasan",
    name: "Classy Blouse",
    image: "img/oline-classy-blouse.png",
    image2: "img/oline-classy-blouse2.png",
    shopeeUrl: "https://s.shopee.co.id/8V9zEYmuQr"
  },
   {
    id: 33,
    member: "Feni",
    category: "Atasan",
    name: "SAVOIR XO Lacey Set Dress",
    image: "img/feni-savoir-xo-dress.png",
    image2: "img/feni-savoir-xo-dress2.png",
    shopeeUrl: "https://s.shopee.co.id/2LZLssNbSB"
  },
   {
    id: 32,
    member: "Erine",
    category: "Atasan",
    name: "Pomelo Denim Peter Pan Collar Ruffle Trim Dress",
    image: "img/erine-denim-peter-van.png",
    // image2: "img/erine-denim-peter-van.png",
    shopeeUrl: "https://s.shopee.co.id/4VdoHi8Bxg"
  },
  {
    id: 31,
    member: "Kimmy",
    category: "Atasan",
    name: "Loose Top with Lace",
    image: "img/kimmy-kaos-lace.png",
    shopeeUrl: "https://s.shopee.co.id/3VlH5kSQhF"
  },
  {
    id: 30,
    member: "Oniel",
    category: "Atasan",
    name: "Knitted Vest in Mint",
    image: "img/oniel-vest-rajut-milkan.png",
    shopeeUrl: "https://s.shopee.co.id/3LRqtHpFiF"
  },
  {
    id: 29,
    member: "Marsha",
    category: "Parfum",
    name: "Marc Jacobs Daisy x Murakami Green EDP",
    image: "img/marsha-marc-jacobs-daisy-murakami-green.png",
    shopeeUrl: "https://s.shopee.co.id/6VOseykHLS"
  },
  {
    id: 28,
    member: "Freya",
    category: "Atasan",
    name: "VRTCL Stripe Boxy Crop - Kemeja",
    image: "img/freya-vrtcl-stripe-boxy-crop.png",
    shopeeUrl: "https://s.shopee.co.id/5q9BrYV2wp"
  },
  {
    id: 27,
    member: "Aralie",
    category: "Parfum",
    name: "HMNS - EoN Infusé de Terra EDP",
    image: "img/aralie-eon-hmns.png",
    shopeeUrl: "https://s.shopee.co.id/6q1j373aFS"
  },
  {
    id: 26,
    member: "Raisha",
    category: "Parfum",
    name: "Bath & Body Works - Into The Night Fragrance Mist",
    image: "img/raisha-bath-body-works-into-the-night.png",
    shopeeUrl: "https://s.shopee.co.id/9V2UDqxTHt"
  },
  {
    id: 25,
    member: "Gita",
    category: "Parfum",
    name: "Versace - Bright Crystal EDT",
    image: "img/gita-versace-bright-edt.png",
    shopeeUrl: "https://s.shopee.co.id/70L9F76QlQ"
  },
  {
    id: 24,
    member: "Marsha",
    category: "Parfum",
    name: "Tamburins - White Darjeeling",
    image: "img/marsha-tamburins-parfume.png",
    shopeeUrl: "https://s.shopee.co.id/7KxzdZ4axv"
  },
  {
    id: 23,
    member: "Christy",
    category: "Atasan",
    name: "COLORBOX x Liunic - Contrast Collar Stripes Shirt",
    image: "img/christy-colorbox-liunic-contrast.png",
    shopeeUrl: "https://s.shopee.co.id/9V2UCpaalt"
  },
  {
    id: 22,
    member: "Freya",
    category: "Aksesoris",
    name: "New Era - 9TWENTY Oakland Athletics Cap - Topi",
    image: "img/freya-newera-9twenty.png",
    shopeeUrl: "https://s.shopee.co.id/LoFHo0Wia"
  },
  {
    id: 21,
    member: "Lana",
    category: "Atasan",
    name: "MAMAMARA - Kardigan Rajut Bordir Tulip",
    image: "img/lana-mamamara-cardingan.png",
    shopeeUrl: "https://s.shopee.co.id/qkVsZBbFo"
  },
  {
    id: 20,
    member: "Lily",
    category: "Aksesoris",
    name: "Longchamp - 3D Handbag XS Leather - Tas",
    image: "img/lily-longchamp-3d-handbag.png",
    shopeeUrl: "https://s.shopee.co.id/4fxERJmg8W"
  },
  {
    id: 19,
    member: "Ribka",
    category: "Atasan",
    name: "sophistix - Seren Assymetrical Blouse",
    image: "img/ribka-sophistix-seren-assymetrical-blouse.png",
    shopeeUrl: "https://s.shopee.co.id/20wTGCFXzs"
  },
  {
    id: 18,
    member: "Cynthia",
    category: "Aksesoris",
    name: "Seiko - Classic SUR523P1 - Jam",
    image: "img/cynthia-seiko-classic-jam.png",
    shopeeUrl: "https://s.shopee.co.id/9fLuOA77fV"
  },
  {
    id: 17,
    member: "Fiony",
    category: "Aksesoris",
    name: "Samo Ondoh - Pocket Utility Bag Veg Pink - Tas",
    image: "img/fiony-samo-ondoh-pocket-utility.png",
    shopeeUrl: "https://s.shopee.co.id/BUp4WeNNM"
  },
  {
    id: 16,
    member: "Erine",
    category: "Atasan",
    name: "Femme - Sweater Bulu V-Neck White",
    image: "img/erine-v-neck-sweeter.png",
    shopeeUrl: "https://s.shopee.co.id/6L5SPbmO2i"
  },
  {
    id: 15,
    member: "Greesel",
    category: "Atasan",
    name: "Studio Rue - Lacy Tee Top Offshoulder Teal - Top Tshirt",
    image: "img/greesel-studio-rue-lacy-tee-top.png",
    shopeeUrl: "https://s.shopee.co.id/2VsjqPnMOV"
  },
  {
    id: 14,
    member: "Intan",
    category: "Sepatu",
    name: "COLORBOX - Sepatu Ballet Lace Cokelat",
    image: "img/intan-colorbox-sepatu-ballet.png",
    shopeeUrl: "https://s.shopee.co.id/9APdmO4F8v"
  },
  {
    id: 13,
    member: "Intan",
    category: "Aksesoris",
    name: "AOZHLI - Tas Selempang",
    image: "img/intan-aozhli-tas-selempang.png",
    shopeeUrl: "https://s.shopee.co.id/2BFtRMDpIG"
  },
  {
    id: 12,
    member: "Indah",
    category: "Atasan",
    name: "Sejauh Mata Memandang - Baju Santai Ayam Hias",
    image: "img/indah-sejauh-mata-memandang-baju-santai.png",
    shopeeUrl: "https://s.shopee.co.id/2BFtQlastE"
  },
  {
    id: 11,
    member: "Kimmy",
    category: "Atasan",
    name: "NUDETHELABEL - Cupid Top Hot Pink",
    image: "img/kimmy-nudethelabel-cupid-top-hot.png",
    shopeeUrl: "https://s.shopee.co.id/AUv1Lua8hk"
  },
  {
    id: 10,
    member: "Anindya",
    category: "Atasan",
    name: "Wearing BENA - Xena - Outer Poncho Rajut Bali",
    image: "img/anindya-wearing-bena-xena-outer.png",
    shopeeUrl: "https://s.shopee.co.id/6VOsaKz4uD"
  },
  {
    id: 9,
    member: "Kathrina",
    category: "Atasan",
    name: "NEULLA - Lunet Suede - Jaket",
    image: "img/kathrina-neulla-lunet-suede.png",
    shopeeUrl: "https://s.shopee.co.id/qkVpiPtz9"
  },
  {
    id: 8,
    member: "Marsha",
    category: "Atasan",
    name: "ADIDAS - SST TRACK TOP Cloud White - Jaket",
    image: "img/marsha-adidas-sst-track-top-cloud-white.png",
    shopeeUrl: "https://s.shopee.co.id/qkVhiSGy2"
  },
  {
    id: 7,
    member: "Freya",
    category: "Aksesoris",
    name: "MARJOUR - EMBROIDERED CAP - Topi",
    image: "img/freya-marjour-embroidered-cap.png",
    shopeeUrl: "https://s.shopee.co.id/1LgmIN7KNd"
  },
  {
    id: 6,
    member: "Cynthia",
    category: "Sepatu",
    name: "ADIDAS Adizero Pacer - Sepatu",
    image: "img/cynthia-adidas-adizero-pacer.png",
    shopeeUrl: "https://s.shopee.co.id/3g4h43CtwO"
  },
  {
    id: 5,
    member: "Jessi",
    category: "Parfum",
    name: "Evangeline Baby Powder",
    image: "img/jessi-parfum-evangeline-baby-powder.png",
    shopeeUrl: "https://s.shopee.co.id/4qGePhF73Q"
  },
  {
    id: 4,
    member: "Jessi",
    category: "Parfum",
    name: "Chloe Narcissus Poeticus",
    image: "img/jessi-parfum-chloe.png",
    shopeeUrl: "https://zh.zalora.com.hk/p/chloe-chloe-atelier-des-fleurs-cedrus-intense-eau-de-parfum-50ml-7498638?productQuery=chloe-chloe-atelier-des-fleurs-cedrus-intense-eau-de-parfum-50ml-7498638"
  },
  {
    id: 3,
    member: "Marsha",
    category: "Parfum",
    name: "Alchemist Fragrance",
    image: "img/marsha-pink-laundry.png",
    shopeeUrl: "https://s.shopee.co.id/6L5SDfhacn"
  },
  {
    id: 2,
    member: "Lia",
    category: "Parfum",
    name: "Crusita",
    image: "img/lia-crusita-es-teh-manis.png",
    shopeeUrl: "https://s.shopee.co.id/6L5SE2z6rR"
  },
  {
    id: 1,
    member: "Raisha",
    category: "Parfum",
    name: "SAFF & Co. XOCOLATL",
    image: "img/raisha-saff-co-xocolatl.png",
    shopeeUrl: "https://s.shopee.co.id/2Vsjf6O8PN"
  }
];
/* ===================== AKHIR DATA PRODUK ===================== */


/* ---------- Kode di bawah ini tidak perlu diubah ---------- */
const CATEGORIES = ["Atasan", "Bawahan", "Aksesoris", "Sepatu", "Parfum"];
const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='#eceef2'/>" +
  "<text x='200' y='210' font-family='sans-serif' font-size='22' fill='#9ca3af' text-anchor='middle'>Gambar tidak tersedia</text></svg>"
);

const state = { category: "Semua Produk", query: "" };
const grid = document.getElementById("grid");
const filtersEl = document.getElementById("filters");
const searchEl = document.getElementById("search");
const emptyEl = document.getElementById("empty");
const countEl = document.getElementById("count");

/* Membuat satu slide (satu gambar) */
function createSlide(src, p, label, eager) {
  const slide = document.createElement("div");
  slide.className = "slide";
  slide.style.flex = "0 0 100%";   // satu slide = selebar kartu
  slide.style.minWidth = "0";
  slide.style.aspectRatio = "1 / 1";

  const img = document.createElement("img");
  // gaya inline supaya tidak bentrok dengan aturan ".thumb img" di CSS lama
  img.style.cssText = "position:static;display:block;width:100%;height:100%;object-fit:contain;";
  img.src = src;
  img.alt = p.name + " rekomendasi " + p.member + " JKT48, kategori " + p.category + label;
  img.width = 1080;
  img.height = 1080;
  img.loading = eager ? "eager" : "lazy"; // gambar di luar layar awal dimuat belakangan
  img.decoding = "async";
  img.onerror = function () { img.onerror = null; img.src = FALLBACK_IMG; };

  slide.appendChild(img);
  return slide;
}

function createCard(p, index) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = p.shopeeUrl;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.setAttribute("aria-label", p.member + " - " + p.name + " (buka di Shopee)");

  const thumb = document.createElement("div");
  thumb.className = "thumb";

  thumb.style.position = "relative";
  thumb.style.overflow = "hidden";

  const track = document.createElement("div");
  track.className = "slides";
  // deretan gambar menyamping (horizontal), digeser dengan translateX
  track.style.cssText = "display:flex;flex-direction:row;flex-wrap:nowrap;width:100%;transition:transform .35s ease;";
  track.appendChild(createSlide(p.image, p, "", index < 5));

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = p.category;

  thumb.append(track, badge);

  // Slide gambar kedua (hanya jika image2 diisi)
  if (p.image2) {
    track.appendChild(createSlide(p.image2, p, " (gambar 2)", false));

    let current = 0;
    const nav = document.createElement("button");
    nav.type = "button";
    nav.className = "slide-nav";
    nav.textContent = "\u203A"; // ›
    nav.setAttribute("aria-label", "Lihat gambar kedua");
    nav.style.cssText =
      "position:absolute;top:50%;right:8px;left:auto;transform:translateY(-50%);" +
      "width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.92);" +
      "color:#4262b2;font-size:24px;line-height:1;cursor:pointer;" +
      "box-shadow:0 2px 6px rgba(0,0,0,.25);display:flex;align-items:center;" +
      "justify-content:center;padding:0;z-index:2;";

    nav.addEventListener("click", function (e) {
      e.preventDefault();   // jangan buka link Shopee
      e.stopPropagation();
      current = current === 0 ? 1 : 0;
      track.style.transform = "translateX(" + (-current * 100) + "%)";
      nav.style.right = current === 1 ? "auto" : "8px";
      nav.style.left = current === 1 ? "8px" : "auto";
      nav.textContent = current === 1 ? "\u2039" : "\u203A"; // ‹ atau ›
      nav.setAttribute("aria-label", current === 1 ? "Kembali ke gambar pertama" : "Lihat gambar kedua");
    });

    thumb.appendChild(nav);
  }

  const info = document.createElement("div");
  info.className = "info";
  const member = document.createElement("span");
  member.className = "member";
  member.textContent = p.member;
  const name = document.createElement("span");
  name.className = "name";
  name.textContent = p.name;
  const cta = document.createElement("span");
  cta.className = "cta";
  cta.textContent = "Lihat Produk di Shopee \u2192";
  info.append(member, name, cta);

  a.append(thumb, info);
  return a;
}

function render() {
  const q = state.query.trim().toLowerCase();
  const list = products.filter(function (p) {
    const okCat = state.category === "Semua Produk" || p.category === state.category;
    const okQuery = !q || p.member.toLowerCase().includes(q) || p.name.toLowerCase().includes(q);
    return okCat && okQuery;
  });

  grid.replaceChildren(...list.map(createCard));
  emptyEl.hidden = list.length > 0;
  countEl.textContent = list.length + " produk ditampilkan";

  filtersEl.querySelectorAll(".chip").forEach(function (btn) {
    const active = btn.dataset.category === state.category;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active);
  });
}

function buildFilters() {
  ["Semua Produk", ...CATEGORIES].forEach(function (cat) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.dataset.category = cat;
    btn.textContent = cat;
    btn.addEventListener("click", function () { state.category = cat; render(); });
    filtersEl.appendChild(btn);
  });
}

searchEl.addEventListener("input", function () { state.query = searchEl.value; render(); });
document.getElementById("reset").addEventListener("click", function () {
  state.category = "Semua Produk";
  state.query = "";
  searchEl.value = "";
  render();
});

document.getElementById("year").textContent = new Date().getFullYear();
buildFilters();
render();
