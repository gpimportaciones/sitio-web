/* =====================================================================
   DATOS DEL SITIO — este es el único archivo que hay que editar para
   cambiar correo, WhatsApp, distribuidores, catálogo o recetas.
   ===================================================================== */

window.GPI_CONFIG = {
  // Correo donde llegan las solicitudes del formulario (también se muestra en el sitio)
  email: "ventas@gpimportaciones.mx",
  // WhatsApp de ventas con lada de país, solo números. Ej: "5215512345678". Vacío = no se muestra.
  whatsapp: "525529447109",
  whatsappNombre: "Alan Josué Carrillo",
  // Horario de atención
  horarioEs: "Lunes a viernes, 9:00 a 18:00 h",
  horarioEn: "Monday to Friday, 9 am to 6 pm",
  // Usuario de Instagram sin @. Vacío = no se muestra.
  instagramGPI: "giffardmx",
  instagramGiffard: "giffardmx"
};

/* ---------------------------------------------------------------------
   DISTRIBUIDORES — llena web, telefono, whatsapp, email o instagram de
   cada uno. Lo que quede vacío no se muestra.
   --------------------------------------------------------------------- */
window.GPI_DISTRIBUIDORES = [
  { nombre: "Berima", plazas: [["Playa del Carmen", 20.6296, -87.0739], ["Tulum", 20.2114, -87.4654], ["Bacalar", 18.6779, -88.3953]], region: "Riviera Maya",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" },
  { nombre: "Bebify", plazas: [["Ciudad de México", 19.4326, -99.1332]], region: "CDMX",
    web: "https://bebify.mx", telefono: "56 5092 9066", whatsapp: "", email: "hola@gpbebidas.mx", instagram: "" },
  { nombre: "La Dueña", plazas: [["Ciudad de México", 19.4326, -99.1332], ["Los Cabos", 23.0607, -109.6976]], region: "CDMX · Baja California Sur",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" },
  { nombre: "Cava Sautto", plazas: [["Ciudad de México", 19.4326, -99.1332], ["Querétaro", 20.5888, -100.3899], ["León", 21.1250, -101.6860], ["Los Cabos", 23.0607, -109.6976]], region: "CDMX · Bajío · Baja California Sur",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" },
  { nombre: "The Liquor Store", plazas: [["Ciudad de México", 19.4326, -99.1332]], region: "CDMX",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" },
  { nombre: "Wine Club", plazas: [["Chihuahua", 28.6353, -106.0889], ["Los Cabos", 23.0607, -109.6976]], region: "Chihuahua · Baja California Sur",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" },
  { nombre: "Consuvino", plazas: [["Guadalajara", 20.6597, -103.3496]], region: "Jalisco",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" },
  { nombre: "Wormwood", plazas: [["Monterrey", 25.6866, -100.3161]], region: "Nuevo León",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" },
  { nombre: "La Cubiella", plazas: [["Hermosillo", 29.0729, -110.9559]], region: "Sonora",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" },
  { nombre: "Chaneque", plazas: [["Oaxaca", 17.0732, -96.7266], ["Puerto Escondido", 15.8720, -97.0767]], region: "Oaxaca",
    web: "", telefono: "", whatsapp: "", email: "", instagram: "" }
];

/* ---------------------------------------------------------------------
   CATÁLOGO GIFFARD — grupo: esencial | firma | especialidad
   --------------------------------------------------------------------- */
window.GPI_SKUS = [
  // Esenciales
  { id:"violette", c:"#C9B8E6", ficha:true, grupo:"esencial", es:"Crema de Violeta", en:"Violet Liqueur", fr:"Crème de Violette", abv:16,
    nes:"Floral y delicada, de color violeta intenso. Clave del Aviation.", nen:"Floral and delicate with a deep violet hue. The key to an Aviation." },
  { id:"sureau", c:"#E6E5B8", ficha:true, grupo:"esencial", es:"Flor de Saúco Salvaje", en:"Wild Elderflower", fr:"Fleur de Sureau Sauvage", abv:20,
    nes:"Flor de saúco silvestre, fresca y aromática. Ideal para spritz y highballs.", nen:"Fresh, aromatic wild elderflower. Made for spritzes and highballs." },
  { id:"banane", c:"#F5DE95", ficha:true, grupo:"esencial", es:"Banana de Brasil", en:"Banana from Brazil", fr:"Banane du Brésil", abv:25,
    nes:"Plátano maduro y cremoso. Para daiquiris y cocteles tiki.", nen:"Ripe, creamy banana. For daiquiris and tiki drinks." },
  { id:"rose", c:"#F5BFCD", ficha:true, grupo:"esencial", es:"Crema de Rosa", en:"Rose Liqueur", fr:"Crème de Rose", abv:16,
    nes:"Pétalos de rosa, suave y perfumada. Aporta color y aroma.", nen:"Rose petals, soft and fragrant. Adds colour and perfume." },
  { id:"rhubarbe", c:"#F4B3A4", ficha:true, grupo:"esencial", es:"Ruibarbo", en:"Rhubarb", fr:"Rhubarbe", abv:20,
    nes:"Ácido y vegetal, con final afrutado. Excelente con tequila y gin.", nen:"Tart and green with a fruity finish. Great with tequila and gin." },
  { id:"cacao-blanc", c:"#EDE4D6", ficha:true, grupo:"esencial", es:"Crema de Cacao Blanco", en:"White Crème de Cacao", fr:"Crème de Cacao Blanc", abv:25,
    nes:"Cacao transparente, para cocteles de postre sin alterar el color.", nen:"Clear cacao for dessert cocktails without changing their colour." },
  { id:"marasquin", c:"#DDE4EC", ficha:true, grupo:"esencial", es:"Marrasquino", en:"Maraschino", fr:"Marasquin", abv:25,
    nes:"Cereza marasca destilada, seco y complejo. Indispensable en la barra clásica.", nen:"Distilled marasca cherry, dry and complex. A classic bar staple." },
  { id:"passion", c:"#F8CB7A", ficha:true, grupo:"esencial", es:"Crema de Maracuyá", en:"Passion Fruit Liqueur", fr:"Crème de Fruit de la Passion", abv:16,
    nes:"Maracuyá intenso y tropical. Perfecto para sours con mezcal.", nen:"Intense, tropical passion fruit. Perfect for mezcal sours." },
  { id:"lichi", c:"#F6D6DF", ficha:true, grupo:"esencial", es:"Lichi-Li", en:"Lichi-Li", fr:"Transparente y rosa", frEn:"Clear and pink", abv:18,
    nes:"Lichi fresco y floral, en versión transparente y rosa.", nen:"Fresh, floral lychee, available clear and pink." },
  // Firma
  { id:"cassis-bourgogne", c:"#C98FA6", ficha:true, grupo:"firma", es:"Grosella Negra de Borgoña", en:"Burgundy Blackcurrant", fr:"Cassis Noir de Bourgogne", abv:20,
    nes:"Grosella negra Noir de Bourgogne, profunda y frutal. La base del Kir Royale.", nen:"Noir de Bourgogne blackcurrant, deep and fruity. The base of a Kir Royale." },
  { id:"mandarine", c:"#F8C070", ficha:true, grupo:"firma", es:"Mandarina", en:"Mandarin", fr:"Mandarine", abv:35,
    nes:"Cáscara de mandarina, cítrica y amarga. Gran sustituto del triple seco en margaritas.", nen:"Mandarin peel, citrusy and bitter. A great swap for triple sec in margaritas." },
  { id:"abricot", c:"#F6C793", ficha:true, grupo:"firma", es:"Albaricoque del Rosellón", en:"Roussillon Apricot", fr:"Abricot du Roussillon", abv:25,
    nes:"Albaricoque Rouge du Roussillon, carnoso y aterciopelado.", nen:"Rouge du Roussillon apricot, fleshy and velvety." },
  { id:"gingembre", c:"#EEDDA9", ficha:true, grupo:"firma", es:"Jengibre de las Indias", en:"Ginger of the Indies", fr:"Ginger of the Indies", abv:25,
    nes:"Jengibre fresco y picante. Para mules y highballs con carácter.", nen:"Fresh, spicy ginger. For mules and highballs with a kick." },
  { id:"menthe-pastille", c:"#BFE7DC", ficha:true, grupo:"firma", es:"Menthe-Pastille", en:"Menthe-Pastille", fr:"El original de 1885", frEn:"The 1885 original", abv:24,
    nes:"Menta blanca de Mitcham, el primer licor de Émile Giffard. Solo con hielo o con soda.", nen:"White Mitcham mint, Émile Giffard's first liqueur. On ice or with soda." },
  { id:"vanille", c:"#F2DFB2", ficha:true, grupo:"firma", es:"Vainilla de Madagascar", en:"Madagascar Vanilla", fr:"Vanille de Madagascar", abv:20,
    nes:"Vainilla Bourbon de Madagascar, cálida y redonda.", nen:"Madagascar Bourbon vanilla, warm and rounded." },
  { id:"curacao-triple-sec", c:"#F3E2BF", ficha:true, grupo:"firma", es:"Curaçao Triple Seco", en:"Curaçao Triple Sec", fr:"Curaçao Triple Sec", abv:40,
    nes:"Naranja amarga y dulce, seco y potente. Para margaritas y sidecars de nivel.", nen:"Bitter and sweet orange, dry and powerful. For serious margaritas and sidecars." },
  // Especialidades
  { id:"grenade", c:"#EEA3AC", ficha:true, grupo:"especialidad", es:"Granada", en:"Pomegranate", fr:"Grenade", abv:16,
    nes:"Granada jugosa y ligeramente ácida.", nen:"Juicy, slightly tart pomegranate." },
  { id:"poire", c:"#E3ECC6", ficha:true, grupo:"especialidad", es:"Pera Williams", en:"Williams Pear", fr:"Poire William", abv:25,
    nes:"Pera Williams fresca y elegante.", nen:"Fresh, elegant Williams pear." },
  { id:"ananas", c:"#F6E197", ficha:true, grupo:"especialidad", es:"Piña del Caribe", en:"Caribbean Pineapple", fr:"Caribbean Pineapple", abv:20,
    nes:"Piña tropical, dulce y jugosa.", nen:"Sweet, juicy tropical pineapple." },
  { id:"mangue", c:"#F9C982", ficha:true, grupo:"especialidad", es:"Mango", en:"Mango", fr:"Mangue", abv:20,
    nes:"Mango maduro, dulce y aromático.", nen:"Ripe, sweet and aromatic mango." },
  { id:"espelette", c:"#F0A48C", grupo:"especialidad", es:"Pimiento de Espelette", en:"Espelette Pepper", fr:"Piment d'Espelette", abv:40,
    nes:"Chile AOP del País Vasco, picor amable y afrutado.", nen:"AOP Basque chili, gentle fruity heat." },
  // Nuevo
  { id:"framboise", c:"#EE9DB4", grupo:"esencial", nuevo:true, es:"Crema de Frambuesa", en:"Raspberry Liqueur", fr:"Crème de Framboise", abv:16,
    nes:"Frambuesa intensa y jugosa. La más pedida por nuestros clientes.", nen:"Intense, juicy raspberry. Our customers' most requested flavour." }
];

/* ---------------------------------------------------------------------
   RECETAS — bottle = id del catálogo; tint = color de fondo de la tarjeta
   --------------------------------------------------------------------- */
window.GPI_RECETAS = [
  { id:"margarita-mandarina", bottle:"mandarine", tint:"#F2B35E", home:true,
    es:"Margarita de Mandarina", en:"Mandarin Margarita",
    ses:"Agitado, copa con escarcha de sal", sen:"Shaken, salt-rimmed glass",
    ing:[["45 ml","Tequila blanco","Blanco tequila"],["20 ml","Giffard Mandarina","Giffard Mandarin"],["22 ml","Jugo de limón","Lime juice"]],
    mes:"Agita con hielo y cuela en copa con escarcha de sal. Decora con cáscara de mandarina.", men:"Shake with ice and strain into a salt-rimmed glass. Garnish with mandarin peel." },
  { id:"aviation", bottle:"violette", tint:"#B9A6D8", home:true,
    es:"Aviation", en:"Aviation",
    ses:"Clásico de 1916, copa coupé", sen:"A 1916 classic, coupe glass",
    ing:[["45 ml","Gin","Gin"],["15 ml","Giffard Marrasquino","Giffard Maraschino"],["8 ml","Giffard Crema de Violeta","Giffard Violet Liqueur"],["22 ml","Jugo de limón amarillo","Lemon juice"]],
    mes:"Agita con hielo y cuela doble en copa coupé fría. Decora con una cereza.", men:"Shake with ice and double strain into a chilled coupe. Garnish with a cherry." },
  { id:"mezcal-maracuya", bottle:"passion", tint:"#F0B04A", home:true,
    es:"Sour de Mezcal y Maracuyá", en:"Mezcal Passion Sour",
    ses:"Agitado, vaso old fashioned", sen:"Shaken, old fashioned glass",
    ing:[["45 ml","Mezcal joven","Joven mezcal"],["20 ml","Giffard Crema de Maracuyá","Giffard Passion Fruit"],["22 ml","Jugo de limón","Lime juice"],["15 ml","Clara de huevo (opcional)","Egg white (optional)"]],
    mes:"Agita sin hielo, luego con hielo. Cuela sobre hielo nuevo y decora con media maracuyá.", men:"Dry shake, then shake with ice. Strain over fresh ice and garnish with half a passion fruit." },
  { id:"hugo", bottle:"sureau", tint:"#D9DC9E",
    es:"Hugo Spritz", en:"Hugo Spritz",
    ses:"Construido, copa de vino con hielo", sen:"Built, wine glass over ice",
    ing:[["30 ml","Giffard Flor de Saúco","Giffard Wild Elderflower"],["90 ml","Prosecco","Prosecco"],["30 ml","Agua mineral","Sparkling water"],["6","Hojas de menta","Mint leaves"]],
    mes:"Sirve sobre hielo en copa de vino, mezcla suave y termina con menta y una rodaja de limón.", men:"Build over ice in a wine glass, stir gently and finish with mint and a lime wheel." },
  { id:"paloma-ruibarbo", bottle:"rhubarbe", tint:"#F1A08B",
    es:"Paloma de Ruibarbo", en:"Rhubarb Paloma",
    ses:"Highball, vaso alto", sen:"Highball, tall glass",
    ing:[["45 ml","Tequila blanco","Blanco tequila"],["15 ml","Giffard Ruibarbo","Giffard Rhubarb"],["15 ml","Jugo de limón","Lime juice"],[["Al gusto","To top"],"Refresco de toronja","Grapefruit soda"]],
    mes:"Sirve tequila, ruibarbo y limón sobre hielo, completa con refresco de toronja y escarcha de sal.", men:"Pour tequila, rhubarb and lime over ice, top with grapefruit soda and add a salt rim." },
  { id:"kir-royale", bottle:"cassis-bourgogne", tint:"#9C5A73",
    es:"Kir Royale", en:"Kir Royale",
    ses:"Construido, copa flauta", sen:"Built, flute",
    ing:[["15 ml","Giffard Grosella Negra de Borgoña","Giffard Burgundy Blackcurrant"],["120 ml","Champagne o espumoso","Champagne or sparkling wine"]],
    mes:"Sirve el licor en una flauta fría y completa con champagne.", men:"Pour the liqueur into a chilled flute and top with champagne." },
  { id:"daiquiri-banana", bottle:"banane", tint:"#F0C770",
    es:"Daiquirí de Banana", en:"Banana Daiquiri",
    ses:"Agitado, copa coupé", sen:"Shaken, coupe glass",
    ing:[["50 ml","Ron blanco","White rum"],["20 ml","Giffard Banana de Brasil","Giffard Banana from Brazil"],["20 ml","Jugo de limón","Lime juice"]],
    mes:"Agita con hielo y cuela en copa coupé fría.", men:"Shake with ice and strain into a chilled coupe." },
  { id:"menthe-tonic", bottle:"menthe-pastille", tint:"#A9DCCF",
    es:"Menthe-Pastille Tonic", en:"Menthe-Pastille Tonic",
    ses:"Aperitivo, vaso alto", sen:"Aperitif, tall glass",
    ing:[["40 ml","Giffard Menthe-Pastille","Giffard Menthe-Pastille"],["120 ml","Agua tónica","Tonic water"]],
    mes:"Sirve sobre mucho hielo, completa con tónica y decora con una rodaja de limón amarillo.", men:"Build over plenty of ice, top with tonic and garnish with a lemon wheel." }
];

/* ---------------------------------------------------------------------
   CUENTAS QUE YA SIRVEN GIFFARD — tipo: es / en
   --------------------------------------------------------------------- */
window.GPI_CUENTAS = [
  { nombre: "Rosewood Mayakoba", es: "Hotel, Riviera Maya", en: "Hotel, Riviera Maya" },
  { nombre: "Mauro", es: "Bar", en: "Bar" },
  { nombre: "Kaito del Valle", es: "Bar", en: "Bar" },
  { nombre: "Acre", es: "Restaurante", en: "Restaurant" },
  { nombre: "Gia", es: "Restaurante", en: "Restaurant" },
  { nombre: "Marmota", es: "Restaurante", en: "Restaurant" }
];
