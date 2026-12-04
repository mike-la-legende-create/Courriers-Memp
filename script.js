window.addEventListener("error", function (e) {
  alert("Erreur JS (" + (e.filename || "script") + ":" + e.lineno + ") : " + e.message);
});

function updateDate() {
  const el = document.getElementById("date-heure");
  if (el)
    el.textContent =
      new Date().toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }) +
      " - " +
      new Date().toLocaleTimeString("fr-FR");
}
setInterval(updateDate, 1000);
updateDate();

const dataBenin = {
  ALIBORI: [
    "Banikoara",
    "Gogounou",
    "Kandi",
    "Karimama",
    "Malanville",
    "Ségbana",
  ],
  ATACORA: [
    "Boukoumbé",
    "Cobly",
    "Kérou",
    "Kouandé",
    "Matéri",
    "Natitingou",
    "Péhunco",
    "Tanguiéta",
    "Toucountouna",
  ],
  ATLANTIQUE: [
    "Abomey-Calavi",
    "Allada",
    "Kpomassè",
    "Ouidah",
    "Sô-Ava",
    "Toffo",
    "Tori-Bossito",
    "Zè",
  ],
  BORGOU: [
    "Bembèrèkè",
    "Kalalé",
    "N'Dali",
    "Nikki",
    "Parakou",
    "Pèrèrè",
    "Sinendé",
    "Tchaourou",
  ],
  COLLINES: ["Bantè", "Dassa-Zoumè", "Glazoué", "Ouèssè", "Savalou", "Savè"],
  COUFFO: ["Aplahoué", "Djakotomey", "Dogbo", "Klouékanmè", "Lalo", "Toviklin"],
  DONGA: ["Bassila", "Copargo", "Djougou", "Ouaké"],
  LITTORAL: ["Cotonou"],
  MONO: ["Athiémé", "Bopa", "Comè", "Grand-Popo", "Houéyogbé", "Lokossa"],
  OUEME: [
    "Adjarra",
    "Adjohoun",
    "Aguégués",
    "Akpro-Missérété",
    "Avrankou",
    "Bonou",
    "Dangbo",
    "Porto-Novo",
    "Sèmè-Kpodji",
  ],
  PLATEAU: ["Adja-Ouèrè", "Ifangni", "Kétou", "Pobè", "Sakété"],
  ZOU: [
    "Abomey",
    "Agbangnizoun",
    "Bohicon",
    "Covè",
    "Djidja",
    "Ouinhi",
    "Za-Kpota",
    "Zangnanado",
    "Zogbodomey",
  ],
};

const circonscriptionsParCommune = {
  // 1. ALIBORI (8 CS)
  "Banikoara": ["CS Banikoara 1", "CS Banikoara 2"],
  "Gogounou": ["CS Gogounou"],
  "Kandi": ["CS Kandi 1", "CS Kandi 2"],
  "Karimama": ["CS Karimama"],
  "Malanville": ["CS Malanville"],
  "Ségbana": ["CS Ségbana"],

  // 2. ATACORA (10 CS)
  "Boukombé": ["CS Boukombé"],
  "Cobly": ["CS Cobly"],
  "Kérou": ["CS Kérou"],
  "Kouandé": ["CS Kouandé"],
  "Matéri": ["CS Matéri"],
  "Natitingou": ["CS Natitingou 1", "CS Natitingou 2"],
  "Péhunco": ["CS Ouassa-Péhunco"],
  "Tanguiéta": ["CS Tanguiéta"],
  "Toucountouna": ["CS Toucountouna"],

  // 3. ATLANTIQUE (15 CS)
  "Abomey-Calavi": [
    "CS Abomey-Calavi 1",
    "CS Abomey-Calavi 2",
    "CS Abomey-Calavi 3",
    "CS Abomey-Calavi 4",
    "CS Abomey-Calavi 5",
    "CS Abomey-Calavi 6"
  ],
  "Allada": ["CS Allada 1", "CS Allada 2"],
  "Kpomassè": ["CS Kpomassè"],
  "Ouidah": ["CS Ouidah 1", "CS Ouidah 2"],
  "Sô-Ava": ["CS Sô-Ava"],
  "Toffo": ["CS Toffo"],
  "Tori-Bossito": ["CS Tori-Bossito"],
  "Zè": ["CS Zè"],

  // 4. BORGOU (12 CS)
  "Bembèrèkè": ["CS Bembèrèkè 1", "CS Bembèrèkè 2"],
  "Kalalé": ["CS Kalalé"],
  "N'Dali": ["CS N'Dali"],
  "Nikki": ["CS Nikki"],
  "Parakou": ["CS Parakou 1", "CS Parakou 2", "CS Parakou 3"],
  "Pèrèrè": ["CS Pèrèrè"],
  "Sinendé": ["CS Sinendé"],
  "Tchaourou": ["CS Tchaourou 1", "CS Tchaourou 2"],

  // 5. COLLINES (8 CS)
  "Bantè": ["CS Bantè"],
  "Dassa-Zoumè": ["CS Dassa-Zoumè 1*", "CS Dassa-Zoumè 2*"],
  "Glazoué": ["CS Glazoué"],
  "Ouèssè": ["CS Ouèssè"],
  "Savalou": ["CS Savalou 1*", "CS Savalou 2*"],
  "Savè": ["CS Savè"],

  // 6. COUFFO (7 CS)
  "Aplahoué": ["CS Aplahoué 1", "CS Aplahoué 2*"],
  "Djakotomey": ["CS Djakotomey"],
  "Dogbo": ["CS Dogbo"],
  "Klouékanmè": ["CS Klouékanmè"],
  "Lalo": ["CS Lalo"],
  "Toviklin": ["CS Toviklin"],

  // 7. DONGA (6 CS)
  "Bassila": ["CS Bassila 1", "CS Bassila 2*"],
  "Copargo": ["CS Copargo"],
  "Djougou": ["CS Djougou 1", "CS Djougou 2"],
  "Ouaké": ["CS Ouaké"],

  // 8. LITTORAL (6 CS)
  "Cotonou": [
    "CS Cotonou 1",
    "CS Cotonou 2",
    "CS Cotonou 3",
    "CS Cotonou 4",
    "CS Cotonou 5",
    "CS Cotonou 6"
  ],

  // 9. MONO (7 CS)
  "Athiémé": ["CS Athiémé"],
  "Bopa": ["CS Bopa"],
  "Comé": ["CS Comé"],
  "Grand-Popo": ["CS Grand-Popo"],
  "Houéyogbé": ["CS Houéyogbé"],
  "Lokossa": ["CS Lokossa 1*", "CS Lokossa 2*"],

  // 10. OUÉMÉ (15 CS)
  "Adjarra": ["CS Adjarra 1*", "CS Adjarra 2*"],
  "Adjohoun": ["CS Adjohoun"],
  "Aguégués": ["CS Aguégués"],
  "Akpro-Missérété": ["CS Akpro-Missérété 1*", "CS Akpro-Missérété 2*"],
  "Avrankou": ["CS Avrankou 1*", "CS Avrankou 2*"],
  "Bonou": ["CS Bonou"],
  "Dangbo": ["CS Dangbo"],
  "Porto-Novo": ["CS Porto-Novo 1", "CS Porto-Novo 2", "CS Porto-Novo 3"],
  "Sèmè-Podji": ["CS Sèmè-Podji 1*", "CS Sèmè-Podji 2*"],

  // 11. PLATEAU (8 CS)
  "Adja-Ouèrè": ["CS Adja-Ouèrè"],
  "Ifangni": ["CS Ifangni"],
  "Kétou": ["CS Kétou 1*", "CS Kétou 2*"],
  "Pobè": ["CS Pobè 1*", "CS Pobè 2*"],
  "Sakété": ["CS Sakété 1*", "CS Sakété 2*"],

  // 12. ZOU (16 CS)
  "Abomey": ["CS Abomey 1*", "CS Abomey 2*"],
  "Agbangnizoun": ["CS Agbangnizoun"],
  "Bohicon": ["CS Bohicon 1", "CS Bohicon 2"],
  "Covè": ["CS Covè"],
  "Djidja": ["CS Djidja 1*", "CS Djidja 2*"],
  "Ouinhi": ["CS Ouinhi"],
  "Za-Kpota": ["CS Za-Kpota 1*", "CS Za-Kpota 2*"],
  "Zagnanado": ["CS Zagnanado 1*", "CS Zagnanado 2*"],
  "Zogbodomey": ["CS Zogbodomey 1*", "CS Zogbodomey 2*", "CS Zogbodomey 3*"]
};

const ecolesParCirconscription = {
  // ALIBORI
  "CS de Kandi": [
    "EPP Kandi Centre (Groupes A, B, C, D)",
    "EPP Kandi-Gare (Groupes A, B)",
    "EPP Kossarou (Groupes A, B)",
    "EPP Thuya (Groupes A, B)",
    "EPP Alibori-Kandi",
    "EPP Kassakou Centre (Groupes A, B)",
    "EPP Saah Centre (Groupes A, B)",
    "EPP Béroubouay-Kandi",
    "EM Kandi Centre",
    "EM Kossarou",
    "EM Thuya",
    "EPPr Catholique Saint-Jean de Kandi",
    "EPPr Protestante Méthodiste de Kandi",
    "Complexe Scolaire Privé Notre-Dame de Kandi",
    "Complexe Scolaire Privé Les Étoiles de l'Alibori",
    "Complexe Scolaire Privé Le Savoir de Kandi",
    "Complexe Scolaire Privé La Réussite",
    "Complexe Scolaire Privé Saint-Augustin de Kandi",
    "Complexe Scolaire Privé Les Lauriers",
    "EPP Angaradébou Centre (Groupes A, B, C)",
    "EPP Wora",
    "EPP Bensékou Centre (Groupes A, B)",
    "EPP Donwari Centre (Groupes A, B)",
    "EPP Sam Centre (Groupes A, B)",
    "EPP Sonsoro Centre (Groupes A, B)",
    "EPP Banikoara-Route / Périphérie",
    "EM Angaradébou",
    "EM Bensékou",
    "EM Sonsoro",
    "EPPr Catholique d'Angaradébou",
    "Complexe Scolaire Privé La Grâce d'Angaradébou",
    "Complexe Scolaire Privé L'Avenir de Sonsoro",
    "Complexe Scolaire Privé Saint-Joseph de Bensékou"
  ],
  "CS de Malanville": [
    "EPP Malanville Centre (Groupes A, B, C, D)",
    "EPP Bodjécali (Groupes A, B)",
    "EPP Galiel (Groupes A, B)",
    "EPP Toumboutou Centre (Groupes A, B)",
    "EPP Tassi",
    "EPP Koara-Téji",
    "EPP Moulé",
    "EM Malanville Centre",
    "EM Bodjécali",
    "EM Galiel",
    "EPPr Catholique Saint-Pierre de Malanville",
    "EPPr Protestante Méthodiste de Malanville",
    "Complexe Scolaire Privé Le Fleuve Niger",
    "Complexe Scolaire Privé La Lumière de Malanville",
    "Complexe Scolaire Privé Les Palmiers de Malanville",
    "Complexe Scolaire Privé Notre-Dame du Niger",
    "EPP Garou Centre (Groupes A, B, C)",
    "EPP Tchanté",
    "EPP Guéné Centre (Groupes A, B, C)",
    "EPP Monkassa",
    "EPP Madécali Centre (Groupes A, B)",
    "EPP Torré",
    "EM Garou",
    "EM Guéné",
    "EM Madécali",
    "EPPr Catholique de Guéné",
    "Complexe Scolaire Privé L'Espoir de Garou",
    "Complexe Scolaire Privé Le Progrès de Guéné"
  ],
  "CS de Banikoara": [
    "EPP Banikoara Centre (Groupes A, B, C, D)",
    "EPP Banikoara-Est (Groupes A, B)",
    "EPP Founougo Centre (Groupes A, B, C)",
    "EPP Gomparou Centre (Groupes A, B)",
    "EPP Kokey Centre (Groupes A, B)",
    "EPP Gah",
    "EM Banikoara Centre",
    "EM Founougo",
    "EM Gomparou",
    "EPPr Catholique Saint-Joseph de Banikoara",
    "EPPr Protestante Méthodiste de Banikoara",
    "Complexe Scolaire Privé Le Cotonnier de Banikoara",
    "Complexe Scolaire Privé Sainte-Thérèse de Banikoara",
    "Complexe Scolaire Privé Les Étoiles de Founougo",
    "EPP Goumori Centre (Groupes A, B)",
    "EPP Kokiborou Centre (Groupes A, B)",
    "EPP Ounet Centre (Groupes A, B)",
    "EPP Sompérékou Centre (Groupes A, B, C)",
    "EPP Soroko Centre (Groupes A, B)",
    "EPP Toura Centre (Groupes A, B)",
    "EM Goumori",
    "EM Sompérékou",
    "EM Soroko",
    "EPPr Catholique de Sompérékou",
    "Complexe Scolaire Privé La Grâce de Sompérékou",
    "Complexe Scolaire Privé L'Éveil de Soroko"
  ],
  "CS de Gogounou": [
    "EPP Gogounou Centre (Groupes A, B, C)",
    "EPP Gogounou-Nord (Groupes A, B)",
    "EPP Gounarou Centre (Groupes A, B)",
    "EPP Zoungou-Pantrossi Centre (Groupes A, B)",
    "EPP Kérou-Gogounou",
    "EM Gogounou Centre",
    "EM Gounarou",
    "EM Zoungou-Pantrossi",
    "EPPr Catholique de Gogounou",
    "EPPr Protestante Méthodiste de Gogounou",
    "Complexe Scolaire Privé Le Mérite de Gogounou",
    "Complexe Scolaire Privé Les Leaders de Gogounou",
    "EPP Bagou Centre (Groupes A, B)",
    "EPP Ouara Centre (Groupes A, B)",
    "EPP Sori Centre (Groupes A, B)",
    "EPP Gbessou",
    "EM Bagou",
    "EM Ouara",
    "EM Sori",
    "EPPr Catholique de Bagou",
    "Complexe Scolaire Privé L'Avenir de Sori"
  ],
  "CS de Karimama": [
    "EPP Karimama Centre (Groupes A, B, C)",
    "EPP Birni-Lafia Centre (Groupes A, B)",
    "EPP Bogo-Bogo Centre (Groupes A, B)",
    "EPP Kozougourou",
    "EM Karimama Centre",
    "EM Birni-Lafia",
    "EM Bogo-Bogo",
    "EPPr Catholique de Karimama",
    "Complexe Scolaire Privé La Source de Karimama",
    "Complexe Scolaire Privé Le Progrès de Birni-Lafia",
    "EPP Kompa Centre (Groupes A, B)",
    "EPP Monsey Centre (Groupes A, B)",
    "EPP Mamassy-Peulh",
    "EPP Kara",
    "EM Kompa",
    "EM Monsey",
    "EPPr Catholique de Monsey",
    "Complexe Scolaire Privé L'Espoir de Kompa"
  ],
  "CS de Ségbana": [
    "EPP Ségbana Centre (Groupes A, B, C)",
    "EPP Ségbana-Sud (Groupes A, B)",
    "EPP Libantè Centre (Groupes A, B)",
    "EPP Lougou Centre (Groupes A, B)",
    "EM Ségbana Centre",
    "EM Libantè",
    "EM Lougou",
    "EPPr Catholique de Ségbana",
    "EPPr Protestante Méthodiste de Ségbana",
    "Complexe Scolaire Privé La Grâce de Ségbana",
    "Complexe Scolaire Privé Les Lauriers de Ségbana",
    "EPP Liboussou Centre (Groupes A, B)",
    "EPP Sokotindji Centre (Groupes A, B)",
    "EPP Guéné-Ségbana",
    "EM Liboussou",
    "EM Sokotindji",
    "EPPr Catholique de Sokotindji",
    "Complexe Scolaire Privé L'Avenir de Liboussou"
  ],

  // ATACORA
  "CS de Natitingou": [
    "EPP Natitingou Centre (Groupes A, B, C, D)",
    "EPP Ourbouga (Groupes A, B, C)",
    "EPP Yimporima (Groupes A, B)",
    "EPP Kantaborifa",
    "EPP Kouaba Centre (Groupes A, B)",
    "EPP Kouandata Centre (Groupes A, B)",
    "EM Natitingou Centre",
    "EM Ourbouga",
    "EM Yimporima",
    "EPPr Catholique Saint-Michel de Natitingou",
    "EPPr Protestante Méthodiste de Natitingou",
    "Complexe Scolaire Privé Notre-Dame de l'Atacora",
    "Complexe Scolaire Privé Les Étoiles de Natitingou",
    "Complexe Scolaire Privé Le Savoir de Natitingou",
    "Complexe Scolaire Privé Sainte-Thérèse",
    "EPP Kotopounga Centre (Groupes A, B, C)",
    "EPP Perma Centre (Groupes A, B, C)",
    "EPP Tchoumi-Tchoumi Centre (Groupes A, B)",
    "EPP Moupemou",
    "EM Kotopounga",
    "EM Perma",
    "EM Tchoumi-Tchoumi",
    "EPPr Catholique de Perma",
    "Complexe Scolaire Privé La Grâce de Perma",
    "Complexe Scolaire Privé L'Avenir de Kotopounga"
  ],
  "CS de Boukombé": [
    "EPP Boukombé Centre / Urbaine Centre (Groupes A, B, C)",
    "EPP Dipoli Centre (Groupes A, B)",
    "EPP Kossoucoingou Centre (Groupes A, B)",
    "EPP Tabota Centre (Groupes A, B)",
    "EPP Koudogou",
    "EM Boukombé Centre",
    "EM Dipoli",
    "EM Kossoucoingou",
    "EPPr Catholique Saint-Joseph de Boukombé",
    "EPPr Protestante Méthodiste de Boukombé",
    "Complexe Scolaire Privé Le Progrès de Boukombé",
    "Complexe Scolaire Privé Les Lauriers de Boukombé",
    "EPP Korontière Centre (Groupes A, B)",
    "EPP Manta Centre (Groupes A, B, C)",
    "EPP Natta Centre (Groupes A, B)",
    "EPP Koupotou",
    "EM Korontière",
    "EM Manta",
    "EM Natta",
    "EPPr Catholique de Manta",
    "Complexe Scolaire Privé La Lumière de Manta",
    "Complexe Scolaire Privé L'Espoir de Natta"
  ],
  "CS de Cobly": [
    "EPP Cobly Centre (Groupes A, B, C)",
    "EPP Cobly-Nord (Groupes A, B)",
    "EPP Kountori Centre (Groupes A, B)",
    "EM Cobly Centre",
    "EM Kountori",
    "EPPr Catholique de Cobly",
    "Complexe Scolaire Privé La Grâce de Cobly",
    "Complexe Scolaire Privé Le Mérite de Cobly",
    "EPP Datori Centre (Groupes A, B)",
    "EPP Tapoga Centre (Groupes A, B)",
    "EPP Kantouri-Datori",
    "EM Datori",
    "EM Tapoga",
    "EPPr Catholique de Tapoga",
    "Complexe Scolaire Privé L'Avenir de Tapoga"
  ],
  "CS de Kérou": [
    "EPP Kérou Centre (Groupes A, B, C)",
    "EPP Kérou-Est (Groupes A, B)",
    "EPP Kaobagou Centre (Groupes A, B)",
    "EM Kérou Centre",
    "EM Kaobagou",
    "EPPr Catholique de Kérou",
    "Complexe Scolaire Privé Les Étoiles de Kérou",
    "Complexe Scolaire Privé Le Savoir de Kérou",
    "EPP Brignamaro Centre (Groupes A, B)",
    "EPP Firou Centre (Groupes A, B)",
    "EPP Koara-Kérou",
    "EM Brignamaro",
    "EM Firou",
    "EPPr Catholique de Brignamaro",
    "Complexe Scolaire Privé L'Espoir de Brignamaro"
  ],
  "CS de Kouandé": [
    "EPP Kouandé Centre (Groupes A, B, C, D)",
    "EPP Kouandé-Nord (Groupes A, B)",
    "EPP Birni Centre (Groupes A, B)",
    "EPP Oroukayo Centre (Groupes A, B)",
    "EM Kouandé Centre",
    "EM Birni",
    "EM Oroukayo",
    "EPPr Catholique Saint-Pierre de Kouandé",
    "EPPr Protestante Méthodiste de Kouandé",
    "Complexe Scolaire Privé Notre-Dame de Kouandé",
    "Complexe Scolaire Privé La Réussite de Kouandé",
    "EPP Chabi-Couma Centre (Groupes A, B)",
    "EPP Fô-Tancé Centre (Groupes A, B)",
    "EPP Guilmaro Centre (Groupes A, B, C)",
    "EM Chabi-Couma",
    "EM Fô-Tancé",
    "EM Guilmaro",
    "EPPr Catholique de Guilmaro",
    "Complexe Scolaire Privé La Grâce de Guilmaro",
    "Complexe Scolaire Privé L'Avenir de Fô-Tancé"
  ],
  "CS de Matéri": [
    "EPP Matéri Centre (Groupes A, B, C, D)",
    "EPP Matéri-Est (Groupes A, B)",
    "EPP Nodi Centre (Groupes A, B)",
    "EPP Tchianhoun-Cossi Centre (Groupes A, B)",
    "EM Matéri Centre",
    "EM Nodi",
    "EM Tchianhoun-Cossi",
    "EPPr Catholique Saint-Joseph de Matéri",
    "EPPr Protestante Méthodiste de Matéri",
    "Complexe Scolaire Privé Les Palmiers de Matéri",
    "Complexe Scolaire Privé Le Progrès de Matéri",
    "EPP Dassari Centre (Groupes A, B, C)",
    "EPP Gouandé Centre (Groupes A, B)",
    "EPP Tantéga Centre (Groupes A, B)",
    "EPP Porga",
    "EM Dassari",
    "EM Gouandé",
    "EM Tantéga",
    "EPPr Catholique de Dassari",
    "Complexe Scolaire Privé La Lumière de Dassari",
    "Complexe Scolaire Privé L'Espoir de Tantéga"
  ],
  "CS de Péhunco": [
    "EPP Péhunco Centre (Groupes A, B, C)",
    "EPP Péhunco-Ouest (Groupes A, B)",
    "EPP Tobré Centre (Groupes A, B)",
    "EM Péhunco Centre",
    "EM Tobré",
    "EPPr Catholique de Péhunco",
    "Complexe Scolaire Privé Le Mérite de Péhunco",
    "Complexe Scolaire Privé Les Leaders de Péhunco",
    "EPP Gnémasson Centre (Groupes A, B)",
    "EPP Soroko-Péhunco",
    "EM Gnémasson",
    "EPPr Catholique de Gnémasson",
    "Complexe Scolaire Privé L'Avenir de Gnémasson"
  ],
  "CS de Tanguiéta": [
    "EPP Tanguiéta Centre (Groupes A, B, C, D)",
    "EPP Tanguiéta-Nord (Groupes A, B)",
    "EPP N'Dahonta Centre (Groupes A, B)",
    "EPP Tanongou Centre (Groupes A, B)",
    "EM Tanguiéta Centre",
    "EM N'Dahonta",
    "EM Tanongou",
    "EPPr Catholique Saint-Michel de Tanguiéta",
    "EPPr Protestante Méthodiste de Tanguiéta",
    "Complexe Scolaire Privé Notre-Dame de Tanguiéta",
    "Complexe Scolaire Privé Les Étoiles de Tanguiéta",
    "EPP Cotiakou Centre (Groupes A, B)",
    "EPP Taiacou Centre (Groupes A, B)",
    "EPP Kouatou",
    "EM Cotiakou",
    "EM Taiacou",
    "EPPr Catholique de Cotiakou",
    "Complexe Scolaire Privé La Grâce de Cotiakou",
    "Complexe Scolaire Privé L'Espoir de Taiacou"
  ],
  "CS de Toucountouna": [
    "EPP Toucountouna Centre (Groupes A, B, C)",
    "EPP Toucountouna-Est (Groupes A, B)",
    "EPP Tampégré Centre (Groupes A, B)",
    "EM Toucountouna Centre",
    "EM Tampégré",
    "EPPr Catholique de Toucountouna",
    "Complexe Scolaire Privé Le Savoir de Toucountouna",
    "Complexe Scolaire Privé La Réussite de Toucountouna",
    "EPP Kouarfa Centre (Groupes A, B)",
    "EPP Koumagou",
    "EM Kouarfa",
    "EPPr Catholique de Kouarfa",
    "Complexe Scolaire Privé L'Avenir de Kouarfa"
  ],

  // ATLANTIQUE
  "CS d'Abomey-Calavi 1": [
    "EPP Abomey-Calavi Centre (Groupes A, B, C, D)",
    "EPP Tankpè (Groupes A, B, C)",
    "EPP Togoudo-Calavi (Groupes A, B)",
    "EPP Agamadin",
    "EPP Yénawa",
    "EM Abomey-Calavi Centre",
    "EM Tankpè",
    "EPPr Catholique Saint-Jean d'Abomey-Calavi",
    "EPPr Protestante Méthodiste d'Abomey-Calavi",
    "Complexe Scolaire Privé Notre-Dame de Calavi",
    "Complexe Scolaire Privé Les Étoiles de Calavi",
    "Complexe Scolaire Privé Le Savoir de Calavi",
    "EPP Akassato Centre (Groupes A, B, C)",
    "EPP Glo-Djigbé Centre (Groupes A, B, C)",
    "EPP Hêvié Centre (Groupes A, B, C)",
    "EPP Tokan",
    "EM Akassato",
    "EM Glo-Djigbé",
    "EM Hêvié",
    "EPPr Catholique de Hêvié",
    "Complexe Scolaire Privé La Grâce de Hêvié",
    "Complexe Scolaire Privé Les Lauriers d'Akassato"
  ],
  "CS d'Abomey-Calavi 2": [
    "EPP Godomey Centre (Groupes A, B, C, D)",
    "EPP Godomey-Nord (Groupes A, B, C)",
    "EPP Togbin (Groupes A, B, C)",
    "EPP Cocotomey",
    "EPP Cadjèhoun-Extension / Zopah",
    "EM Godomey Centre",
    "EM Togbin",
    "EPPr Catholique Saint-Joseph de Godomey",
    "EPPr Protestante Méthodiste de Godomey",
    "Complexe Scolaire Privé Le Progrès de Godomey",
    "Complexe Scolaire Privé Sainte-Thérèse de Godomey",
    "Complexe Scolaire Privé La Réussite",
    "EPP Kpanroun Centre (Groupes A, B)",
    "EPP Ouèdo Centre (Groupes A, B, C)",
    "EPP Zinvié Centre (Groupes A, B)",
    "EPP Sègbeya-Ouèdo",
    "EM Ouèdo",
    "EM Zinvié",
    "EPPr Catholique d'Ouèdo",
    "Complexe Scolaire Privé L'Avenir d'Ouèdo",
    "Complexe Scolaire Privé Saint-Augustin de Zinvié"
  ],
  "CS d'Allada": [
    "EPP Allada Centre (Groupes A, B, C, D)",
    "EPP Agbanou Centre (Groupes A, B)",
    "EPP Ahouannonzoun Centre (Groupes A, B)",
    "EPP Avakpa Centre (Groupes A, B)",
    "EPP Tokpa-Avagoudo Centre (Groupes A, B)",
    "EM Allada Centre",
    "EM Agbanou",
    "EM Tokpa-Avagoudo",
    "EPPr Catholique Saint-Pierre d'Allada",
    "EPPr Protestante Méthodiste d'Allada",
    "Complexe Scolaire Privé Notre-Dame d'Allada",
    "Complexe Scolaire Privé Les Palmiers d'Allada",
    "Complexe Scolaire Privé Le Mérite d'Allada",
    "EPP Attogon Centre (Groupes A, B)",
    "EPP Hinvi Centre (Groupes A, B)",
    "EPP Lissègazoun Centre (Groupes A, B)",
    "EPP Lon-Agbamè Centre (Groupes A, B)",
    "EPP Sekou Centre (Groupes A, B, C)",
    "EPP Togon Centre (Groupes A, B)",
    "EM Sekou",
    "EM Attogon",
    "EPPr Catholique de Sekou",
    "Complexe Scolaire Privé La Lumière de Sekou",
    "Complexe Scolaire Privé L'Espoir d'Attogon"
  ],
  "CS de Kpomassè": [
    "EPP Kpomassè Centre (Groupes A, B, C)",
    "EPP Agbanto Centre (Groupes A, B)",
    "EPP Agonkanmè Centre (Groupes A, B)",
    "EPP Ahozon Centre (Groupes A, B)",
    "EPP Tokpa-Domè Centre (Groupes A, B)",
    "EM Kpomassè Centre",
    "EM Agonkanmè",
    "EPPr Catholique de Kpomassè",
    "EPPr Protestante Méthodiste de Kpomassè",
    "Complexe Scolaire Privé Les Étoiles de Kpomassè",
    "Complexe Scolaire Privé Le Savoir de Kpomassè",
    "EPP Dédomè Centre (Groupes A, B)",
    "EPP Dékanmè Centre (Groupes A, B)",
    "EPP Ségbèya Centre (Groupes A, B)",
    "EPP Séhouè Centre (Groupes A, B, C)",
    "EM Séhouè",
    "EM Dékanmè",
    "EPPr Catholique de Séhouè",
    "Complexe Scolaire Privé La Grâce de Séhouè",
    "Complexe Scolaire Privé L'Avenir de Dékanmè"
  ],
  "CS de Ouidah": [
    "EPP Ouidah Centre (Groupes A, B, C, D)",
    "EPP Ouidah-Nord (Groupes A, B)",
    "EPP Avlékété Centre (Groupes A, B)",
    "EPP Djègbadji Centre (Groupes A, B)",
    "EPP Tovè-Ouidah",
    "EM Ouidah Centre",
    "EM Avlékété",
    "EM Djègbadji",
    "EPPr Catholique Saint-Michel de Ouidah",
    "EPPr Protestante Méthodiste de Ouidah",
    "Complexe Scolaire Privé Notre-Dame de Ouidah",
    "Complexe Scolaire Privé Les Lauriers de Ouidah",
    "Complexe Scolaire Privé Sainte-Thérèse de Ouidah",
    "EPP Pahou Centre (Groupes A, B, C, D)",
    "EPP Savi Centre (Groupes A, B)",
    "EPP Gakpé Centre (Groupes A, B)",
    "EPP Houakpè-Daho Centre (Groupes A, B)",
    "EM Pahou",
    "EM Savi",
    "EPPr Catholique de Pahou",
    "EPPr Catholique de Savi",
    "Complexe Scolaire Privé Le Progrès de Pahou",
    "Complexe Scolaire Privé La Réussite de Pahou"
  ],
  "CS de Sô-Ava": [
    "EPP Sô-Ava Centre (Groupes A, B, C)",
    "EPP Ahomey-Lokpo Centre (Groupes A, B)",
    "EPP Dékanmè-Sô-Ava Centre (Groupes A, B)",
    "EPP Houédo-Aguékon Centre (Groupes A, B)",
    "EM Sô-Ava Centre",
    "EM Ahomey-Lokpo",
    "EPPr Catholique de Sô-Ava",
    "Complexe Scolaire Privé La Grâce de Sô-Ava",
    "Complexe Scolaire Privé Le Mérite de Sô-Ava",
    "EPP Ganvié Centre (Groupes A, B, C)",
    "EPP Ganvié II (Groupes A, B)",
    "EPP Vekky Centre (Groupes A, B)",
    "EM Ganvié",
    "EM Vekky",
    "EPPr Catholique de Ganvié",
    "Complexe Scolaire Privé L'Avenir de Ganvié"
  ],
  "CS de Toffo": [
    "EPP Toffo Centre (Groupes A, B, C)",
    "EPP Colli Centre (Groupes A, B)",
    "EPP Damè Centre (Groupes A, B)",
    "EPP Houègbo Centre (Groupes A, B, C)",
    "EM Toffo Centre",
    "EM Houègbo",
    "EPPr Catholique Saint-Joseph de Toffo",
    "EPPr Protestante Méthodiste de Toffo",
    "Complexe Scolaire Privé Les Palmiers de Toffo",
    "Complexe Scolaire Privé Le Savoir de Houègbo",
    "EPP Coussi Centre (Groupes A, B)",
    "EPP Kpomey Centre (Groupes A, B)",
    "EPP Sé Centre (Groupes A, B)",
    "EM Kpomey",
    "EM Sé",
    "EPPr Catholique de Kpomey",
    "Complexe Scolaire Privé La Lumière de Kpomey",
    "Complexe Scolaire Privé L'Espoir de Sé"
  ],
  "CS de Tori-Bossito": [
    "EPP Tori-Bossito Centre (Groupes A, B, C)",
    "EPP Tori-Gare Centre (Groupes A, B, C)",
    "EPP Tori-Bossito-Nord (Groupes A, B)",
    "EM Tori-Bossito Centre",
    "EM Tori-Gare",
    "EPPr Catholique de Tori-Bossito",
    "EPPr Protestante Méthodiste de Tori-Bossito",
    "Complexe Scolaire Privé Les Étoiles de Tori",
    "Complexe Scolaire Privé Le Progrès de Tori-Gare",
    "EPP Tori-Cada Centre (Groupes A, B)",
    "EPP Avamé Centre (Groupes A, B)",
    "EM Tori-Cada",
    "EM Avamé",
    "EPPr Catholique d'Avamé",
    "Complexe Scolaire Privé La Grâce d'Avamé",
    "Complexe Scolaire Privé L'Avenir de Tori-Cada"
  ],
  "CS de Zè": [
    "EPP Zè Centre (Groupes A, B, C)",
    "EPP Djigbé Centre (Groupes A, B)",
    "EPP Tangbo-Djèvié Centre (Groupes A, B)",
    "EPP Yokpo Centre (Groupes A, B)",
    "EM Zè Centre",
    "EM Tangbo-Djèvié",
    "EM Yokpo",
    "EPPr Catholique Saint-Pierre de Zè",
    "EPPr Protestante Méthodiste de Zè",
    "Complexe Scolaire Privé Notre-Dame de Zè",
    "Complexe Scolaire Privé Les Leaders de Zè",
    "EPP Adjan Centre (Groupes A, B)",
    "EPP Dawé Centre (Groupes A, B)",
    "EPP Dodji-Bata Centre (Groupes A, B)",
    "EPP Koundokpoé Centre (Groupes A, B)",
    "EPP Sèdjè-Dénou Centre (Groupes A, B)",
    "EPP Sèdjè-Houégoudo Centre (Groupes A, B)",
    "EM Sèdjè-Dénou",
    "EM Dodji-Bata",
    "EPPr Catholique de Sèdjè-Dénou",
    "Complexe Scolaire Privé La Réussite de Sèdjè",
    "Complexe Scolaire Privé L'Espoir de Dodji-Bata"
  ],

  // BORGOU
  "CS de Parakou 1": [
    "EPP Albarika (Groupes A, B, C, D)",
    "EPP Banikanni (Groupes A, B, C)",
    "EPP Baparapé",
    "EPP Gah",
    "EPP Kandé",
    "EM Albarika",
    "EM Banikanni",
    "EPPr Catholique Saint-François Xavier de Parakou",
    "EPPr Protestante Méthodiste de Parakou",
    "Complexe Scolaire Privé Les Étoiles du Borgou",
    "Complexe Scolaire Privé Notre-Dame de Parakou",
    "Complexe Scolaire Privé Le Savoir de Parakou",
    "EPP Tourou Centre (Groupes A, B, C)",
    "EPP Kpébié (Groupes A, B)",
    "EPP Siké-Parakou",
    "EPP Wénou",
    "EM Tourou",
    "EM Kpébié",
    "EPPr Catholique de Tourou",
    "Complexe Scolaire Privé La Grâce de Tourou",
    "Complexe Scolaire Privé Les Lauriers de Parakou"
  ],
  "CS de Parakou 2": [
    "EPP Zongo-Parakou (Groupes A, B, C, D)",
    "EPP Guéma (Groupes A, B, C)",
    "EPP Ladjifarani",
    "EPP Madina-Parakou",
    "EPP Arafat",
    "EM Zongo-Parakou",
    "EM Guéma",
    "EPPr Catholique de Zongo",
    "Complexe Scolaire Privé Le Progrès de Parakou",
    "Complexe Scolaire Privé Sainte-Thérèse",
    "Complexe Scolaire Privé La Réussite",
    "EPP Titirou (Groupes A, B, C)",
    "EPP Amarou",
    "EPP Sokounon",
    "EPP Bakpérou",
    "EM Titirou",
    "EPPr Catholique de Titirou",
    "Complexe Scolaire Privé Saint-Joseph de Parakou",
    "Complexe Scolaire Privé L'Avenir de Guéma"
  ],
  "CS de Parakou 3": [
    "EPP Tranza (Groupes A, B, C, D)",
    "EPP Ganou (Groupes A, B, C)",
    "EPP Camp-Adagbè",
    "EPP Wansirou",
    "EM Tranza",
    "EM Ganou",
    "EPPr Catholique de Tranza",
    "Complexe Scolaire Privé Le Mérite du Borgou",
    "Complexe Scolaire Privé Les Palmiers de Parakou",
    "Complexe Scolaire Privé Saint-Augustin",
    "EPP Kabo",
    "EPP Yarakérou",
    "EPP Sinagourou-Parakou",
    "EM Kabo",
    "Complexe Scolaire Privé La Lumière de Parakou",
    "Complexe Scolaire Privé Les Leaders"
  ],
  "CS de Nikki": [
    "EPP Nikki Centre (Groupes A, B, C, D)",
    "EPP Nikki-Nord (Groupes A, B)",
    "EPP Gnonkourakali Centre (Groupes A, B)",
    "EPP Tasso Centre (Groupes A, B)",
    "EPP Gbégourou-Nikki",
    "EM Nikki Centre",
    "EM Gnonkourakali",
    "EM Tasso",
    "EPPr Catholique Saint-Pierre de Nikki",
    "EPPr Protestante Méthodiste de Nikki",
    "Complexe Scolaire Privé Notre-Dame de Nikki",
    "Complexe Scolaire Privé Les Étoiles de Nikki",
    "Complexe Scolaire Privé Le Savoir de Nikki",
    "EPP Biro Centre (Groupes A, B, C)",
    "EPP Ouénou Centre (Groupes A, B)",
    "EPP Sérékalé Centre (Groupes A, B)",
    "EPP Suya Centre (Groupes A, B)",
    "EM Biro",
    "EM Sérékalé",
    "EM Suya",
    "EPPr Catholique de Biro",
    "Complexe Scolaire Privé La Grâce de Biro",
    "Complexe Scolaire Privé L'Avenir de Sérékalé"
  ],
  "CS de Bembèrèkè": [
    "EPP Bembèrèkè Centre (Groupes A, B, C, D)",
    "EPP Bembèrèkè-Sud (Groupes A, B)",
    "EPP Bouanri Centre (Groupes A, B)",
    "EPP Gamia Centre (Groupes A, B)",
    "EM Bembèrèkè Centre",
    "EM Bouanri",
    "EM Gamia",
    "EPPr Catholique de Bembèrèkè",
    "EPPr Protestante Méthodiste de Bembèrèkè",
    "Complexe Scolaire Privé Le Progrès de Bembèrèkè",
    "Complexe Scolaire Privé Les Lauriers de Bembèrèkè",
    "EPP Béroubouay Centre (Groupes A, B, C)",
    "EPP Ina Centre (Groupes A, B, C)",
    "EPP Gando",
    "EM Béroubouay",
    "EM Ina",
    "EPPr Catholique d'Ina",
    "Complexe Scolaire Privé La Lumière d'Ina",
    "Complexe Scolaire Privé L'Espoir de Béroubouay"
  ],
  "CS de Kalalé": [
    "EPP Kalalé Centre (Groupes A, B, C)",
    "EPP Basso Centre (Groupes A, B)",
    "EPP Péonga Centre (Groupes A, B)",
    "EPP Kpétou",
    "EM Kalalé Centre",
    "EM Basso",
    "EM Péonga",
    "EPPr Catholique de Kalalé",
    "Complexe Scolaire Privé La Grâce de Kalalé",
    "Complexe Scolaire Privé Le Mérite de Kalalé",
    "EPP Bouka Centre (Groupes A, B)",
    "EPP Dérassi Centre (Groupes A, B)",
    "EPP Dunkassa Centre (Groupes A, B)",
    "EPP Kpébié-Kalalé",
    "EM Bouka",
    "EM Dunkassa",
    "EPPr Catholique de Dunkassa",
    "Complexe Scolaire Privé L'Avenir de Dunkassa"
  ],
  "CS de N'Dali": [
    "EPP N'Dali Centre (Groupes A, B, C, D)",
    "EPP N'Dali-Nord (Groupes A, B)",
    "EPP Bori Centre (Groupes A, B)",
    "EPP Sirarou Centre (Groupes A, B)",
    "EM N'Dali Centre",
    "EM Bori",
    "EM Sirarou",
    "EPPr Catholique Saint-Joseph de N'Dali",
    "EPPr Protestante Méthodiste de N'Dali",
    "Complexe Scolaire Privé Sainte-Thérèse de N'Dali",
    "Complexe Scolaire Privé Les Étoiles de N'Dali",
    "EPP Gbégourou Centre (Groupes A, B)",
    "EPP Ouénou Centre (Groupes A, B)",
    "EPP Gomparou-N'Dali",
    "EM Gbégourou",
    "EM Ouénou",
    "EPPr Catholique de Gbégourou",
    "Complexe Scolaire Privé La Réussite de Gbégourou"
  ],
  "CS de Pèrèrè": [
    "EPP Pèrèrè Centre (Groupes A, B, C)",
    "EPP Guinagourou Centre (Groupes A, B)",
    "EPP Sontou Centre (Groupes A, B)",
    "EM Pèrèrè Centre",
    "EM Guinagourou",
    "EPPr Catholique de Pèrèrè",
    "Complexe Scolaire Privé Le Savoir de Pèrèrè",
    "Complexe Scolaire Privé La Grâce de Pèrèrè",
    "EPP Gninsy Centre (Groupes A, B)",
    "EPP Kpané Centre (Groupes A, B)",
    "EPP Pébié Centre (Groupes A, B)",
    "EM Gninsy",
    "EM Pébié",
    "EPPr Catholique de Gninsy",
    "Complexe Scolaire Privé L'Avenir de Gninsy"
  ],
  "CS de Sinendé": [
    "EPP Sinendé Centre (Groupes A, B, C)",
    "EPP Sinendé-Est (Groupes A, B)",
    "EPP Sikki Centre (Groupes A, B)",
    "EM Sinendé Centre",
    "EM Sikki",
    "EPPr Catholique de Sinendé",
    "Complexe Scolaire Privé Le Progrès de Sinendé",
    "Complexe Scolaire Privé Les Leaders de Sinendé",
    "EPP Fô-Bourè Centre (Groupes A, B)",
    "EPP Sèkèrè Centre (Groupes A, B)",
    "EPP Yarra",
    "EM Fô-Bourè",
    "EM Sèkèrè",
    "EPPr Catholique de Sèkèrè",
    "Complexe Scolaire Privé L'Espoir de Sèkèrè"
  ],
  "CS de Tchaourou": [
    "EPP Tchaourou Centre (Groupes A, B, C, D)",
    "EPP Tchaourou-Gare (Groupes A, B)",
    "EPP Alafiarou Centre (Groupes A, B)",
    "EPP Goro Centre (Groupes A, B)",
    "EPP Sanson Centre (Groupes A, B)",
    "EM Tchaourou Centre",
    "EM Alafiarou",
    "EM Sanson",
    "EPPr Catholique Saint-Joseph de Tchaourou",
    "EPPr Protestante Méthodiste de Tchaourou",
    "Complexe Scolaire Privé La Grâce de Tchaourou",
    "Complexe Scolaire Privé Les Palmiers de Tchaourou",
    "Complexe Scolaire Privé Le Mérite de Tchaourou",
    "EPP Bétérou Centre (Groupes A, B, C)",
    "EPP Kika Centre (Groupes A, B)",
    "EPP Tchatchou Centre (Groupes A, B, C)",
    "EPP Woré",
    "EM Bétérou",
    "EM Kika",
    "EM Tchatchou",
    "EPPr Catholique de Bétérou",
    "EPPr Catholique de Tchatchou",
    "Complexe Scolaire Privé L'Avenir de Bétérou",
    "Complexe Scolaire Privé La Lumière de Tchatchou"
  ],

  // COLLINES
  "CS de Dassa-Zoumè": [
    "EPP Dassa-Zoumè Centre (Groupes A, B, C, D)",
    "EPP Dassa-Gare (Groupes A, B)",
    "EPP Kpingni Centre (Groupes A, B)",
    "EPP Lèma Centre (Groupes A, B)",
    "EPP Paouignan Centre (Groupes A, B, C)",
    "EPP Fignon",
    "EM Dassa-Zoumè Centre",
    "EM Kpingni",
    "EM Paouignan",
    "EPPr Catholique Saint-Pierre de Dassa-Zoumè",
    "EPPr Protestante Méthodiste de Dassa-Zoumè",
    "Complexe Scolaire Privé Notre-Dame de Dassa",
    "Complexe Scolaire Privé Les Étoiles des Collines",
    "Complexe Scolaire Privé Le Savoir de Paouignan",
    "Complexe Scolaire Privé La Grâce de Dassa",
    "EPP Akofodjoulè Centre (Groupes A, B)",
    "EPP Gbaffo Centre (Groupes A, B)",
    "EPP Kerè Centre (Groupes A, B)",
    "EPP Soclogbo Centre (Groupes A, B, C)",
    "EPP Tré Centre (Groupes A, B)",
    "EM Soclogbo",
    "EM Tré",
    "EPPr Catholique de Soclogbo",
    "Complexe Scolaire Privé L'Avenir de Soclogbo",
    "Complexe Scolaire Privé Le Progrès de Tré"
  ],
  "CS de Savalou": [
    "EPP Savalou Centre (Groupes A, B, C, D)",
    "EPP Savalou-Aga (Groupes A, B)",
    "EPP Doumè Centre (Groupes A, B, C)",
    "EPP Kpataba Centre (Groupes A, B)",
    "EPP Lahotan Centre (Groupes A, B)",
    "EPP Ottola Centre (Groupes A, B)",
    "EM Savalou Centre",
    "EM Doumè",
    "EM Kpataba",
    "EPPr Catholique Saint-Michel de Savalou",
    "EPPr Protestante Méthodiste de Savalou",
    "Complexe Scolaire Privé Notre-Dame de Savalou",
    "Complexe Scolaire Privé Les Lauriers de Savalou",
    "Complexe Scolaire Privé Le Mérite de Doumè",
    "EPP Djaloukou Centre (Groupes A, B)",
    "EPP Gobada Centre (Groupes A, B)",
    "EPP Lèma-Savalou Centre (Groupes A, B)",
    "EPP Logozohè Centre (Groupes A, B)",
    "EPP Monkpa Centre (Groupes A, B)",
    "EPP Tchetti Centre (Groupes A, B, C)",
    "EM Logozohè",
    "EM Tchetti",
    "EPPr Catholique de Tchetti",
    "EPPr Catholique de Logozohè",
    "Complexe Scolaire Privé La Lumière de Tchetti",
    "Complexe Scolaire Privé L'Espoir de Monkpa"
  ],
  "CS de Savè": [
    "EPP Savè Centre / Plateau (Groupes A, B, C, D)",
    "EPP Savè-Gare (Groupes A, B)",
    "EPP Adido Centre (Groupes A, B)",
    "EPP Okpara Centre (Groupes A, B)",
    "EPP Sakin Centre (Groupes A, B)",
    "EM Savè Centre",
    "EM Adido",
    "EM Okpara",
    "EPPr Catholique Saint-Joseph de Savè",
    "EPPr Protestante Méthodiste de Savè",
    "Complexe Scolaire Privé Les Étoiles de Savè",
    "Complexe Scolaire Privé Le Savoir de Savè",
    "Complexe Scolaire Privé La Réussite de Savè",
    "EPP Bèssè Centre (Groupes A, B)",
    "EPP Boni Centre (Groupes A, B)",
    "EPP Kaboua Centre (Groupes A, B, C)",
    "EPP Ofè Centre (Groupes A, B)",
    "EM Kaboua",
    "EM Bèssè",
    "EPPr Catholique de Kaboua",
    "Complexe Scolaire Privé La Grâce de Kaboua",
    "Complexe Scolaire Privé L'Avenir de Bèssè"
  ],
  "CS de Bantè": [
    "EPP Bantè Centre (Groupes A, B, C, D)",
    "EPP Agoua Centre (Groupes A, B)",
    "EPP Akpassi Centre (Groupes A, B)",
    "EPP Koko Centre (Groupes A, B)",
    "EPP Lougba Centre (Groupes A, B)",
    "EM Bantè Centre",
    "EM Agoua",
    "EM Lougba",
    "EPPr Catholique Saint-Pierre de Bantè",
    "EPPr Protestante Méthodiste de Bantè",
    "Complexe Scolaire Privé Le Progrès de Bantè",
    "Complexe Scolaire Privé Les Palmiers de Bantè",
    "EPP Atokolibé Centre (Groupes A, B)",
    "EPP Bobè Centre (Groupes A, B)",
    "EPP Gouka Centre (Groupes A, B, C)",
    "EPP Pira Centre (Groupes A, B, C)",
    "EM Gouka",
    "EM Pira",
    "EPPr Catholique de Pira",
    "EPPr Catholique de Gouka",
    "Complexe Scolaire Privé La Lumière de Pira",
    "Complexe Scolaire Privé L'Espoir de Gouka"
  ],
  "CS de Glazoué": [
    "EPP Glazoué Centre (Groupes A, B, C, D)",
    "EPP Glazoué-Gare (Groupes A, B)",
    "EPP Gomè Centre (Groupes A, B)",
    "EPP Sokponta Centre (Groupes A, B, C)",
    "EPP Thio Centre (Groupes A, B)",
    "EPP Zaffé Centre (Groupes A, B)",
    "EM Glazoué Centre",
    "EM Sokponta",
    "EM Zaffé",
    "EPPr Catholique Notre-Dame de Glazoué",
    "EPPr Protestante Méthodiste de Glazoué",
    "Complexe Scolaire Privé Les Lauriers de Glazoué",
    "Complexe Scolaire Privé Le Mérite de Glazoué",
    "Complexe Scolaire Privé Sainte-Thérèse de Glazoué",
    "EPP Aklankpa Centre (Groupes A, B)",
    "EPP Assanté Centre (Groupes A, B)",
    "EPP Kpakpaza Centre (Groupes A, B)",
    "EPP Magoumi Centre (Groupes A, B)",
    "EPP Ouèdèmè-Glazoué Centre (Groupes A, B)",
    "EM Assanté",
    "EM Magoumi",
    "EPPr Catholique d'Assanté",
    "Complexe Scolaire Privé La Grâce d'Assanté",
    "Complexe Scolaire Privé L'Avenir de Magoumi"
  ],
  "CS d'Ouèssè1": [
    "EPP Ouèssè Centre (Groupes A, B, C)",
    "EPP Challa-Ogoi Centre (Groupes A, B)",
    "EPP Djègbè-Ouèssè Centre (Groupes A, B)",
    "EPP Gbanlin Centre (Groupes A, B)",
    "EPP Laminou Centre (Groupes A, B)",
    "EM Ouèssè Centre",
    "EM Challa-Ogoi",
    "EM Gbanlin",
    "EPPr Catholique Saint-Joseph d'Ouèssè",
    "EPPr Protestante Méthodiste d'Ouèssè",
    "Complexe Scolaire Privé Le Savoir d'Ouèssè",
    "Complexe Scolaire Privé Les Étoiles d'Ouèssè",
    "EPP Kémon Centre (Groupes A, B)",
    "EPP Kilibo Centre (Groupes A, B, C)",
    "EPP Odougba Centre (Groupes A, B)",
    "EPP Toui Centre (Groupes A, B)",
    "EM Kilibo",
    "EM Toui",
    "EPPr Catholique de Kilibo",
    "Complexe Scolaire Privé La Réussite de Kilibo",
    "Complexe Scolaire Privé L'Espoir de Toui"
  ],

  // COUFFO
  "CS d'Aplahoué 1": [
    "EPP Aplahoué Centre (Groupes A, B, C)",
    "EPP Gbowimè",
    "EPP Lagbavé",
    "EPP Tchikpè-Aplahoué",
    "EPP Houédogli-Aplahoué",
    "EPP Kpohoudjè",
    "EM Aplahoué Centre",
    "EM Gbowimè",
    "EPPr Catholique Saint-Pierre d'Aplahoué",
    "EPPr Protestante Méthodiste d'Aplahoué",
    "Complexe Scolaire Privé Le Flambeau d'Aplahoué",
    "Complexe Scolaire Privé La Réussite",
    "Complexe Scolaire Privé Les Étoiles du Couffo",
    "EPP Dekpo Centre (Groupes A, B)",
    "EPP Dékandji-Dekpo",
    "EPP Zoungbonou-Dekpo",
    "EPP Godohou Centre (Groupes A, B)",
    "EPP Kpakpahoué",
    "EPP Gnidjazoun-Godohou",
    "EM Dekpo",
    "EM Godohou",
    "EPPr Catholique de Dekpo",
    "Complexe Scolaire Privé Saint-Joseph de Godohou"
  ],
  "CS d'Aplahoué 2": [
    "EPP Azovè Centre (Groupes A, B, C, D)",
    "EPP Azovè-Gare (Groupes A, B)",
    "EPP Eglimè",
    "EPP Kinkinhoué-Azovè",
    "EPP Atomè Centre (Groupes A, B)",
    "EPP Houngbèzanmè",
    "EM Azovè Centre",
    "EM Azovè-Gare",
    "EM Atomè",
    "EPPr Catholique Saint-Michel d'Azovè",
    "EPPr Protestante Méthodiste d'Azovè",
    "Complexe Scolaire Privé Notre-Dame d'Azovè",
    "Complexe Scolaire Privé La Grâce d'Azovè",
    "Complexe Scolaire Privé Le Savoir d'Azovè",
    "Complexe Scolaire Privé L'Avenir d'Atomè",
    "EPP Kissamey Centre (Groupes A, B)",
    "EPP Kpodji-Kissamey",
    "EPP Djihami",
    "EPP Lonkly Centre (Groupes A, B)",
    "EPP Dévé-Lonkly",
    "EPP Touvou",
    "EM Kissamey",
    "EM Lonkly",
    "EPPr Catholique de Kissamey",
    "Complexe Scolaire Privé La Lumière de Lonkly"
  ],
  "CS de Djakotomey": [
    "EPP Djakotomey Centre (Groupes A, B, C)",
    "EPP Djakotomey II",
    "EPP Kpoba Centre (Groupes A, B)",
    "EPP Tokpohoué",
    "EPP Sokouhoué Centre (Groupes A, B)",
    "EPP Adjintimey",
    "EPP Bètoumey",
    "EM Djakotomey Centre",
    "EM Kpoba",
    "EM Sokouhoué",
    "EPPr Catholique de Djakotomey",
    "EPPr Protestante Méthodiste de Djakotomey",
    "Complexe Scolaire Privé Les Leaders de Djakotomey",
    "Complexe Scolaire Privé Le Progrès de Kpoba",
    "EPP Gohomey Centre (Groupes A, B)",
    "EPP Zouvou",
    "EPP Houègamey Centre (Groupes A, B)",
    "EPP Kinkinhoué Centre (Groupes A, B)",
    "EPP Kokohoué Centre (Groupes A, B)",
    "EPP Gnidjazoun-Kokohoué",
    "EM Gohomey",
    "EM Kinkinhoué",
    "EPPr Catholique de Gohomey",
    "Complexe Scolaire Privé Sainte-Thérèse de Kinkinhoué",
    "Complexe Scolaire Privé L'Espoir de Kokohoué"
  ],
  "CS de Dogbo": [
    "EPP Dogbo-Tota Centre (Groupes A, B, C, D)",
    "EPP Foncomè (Groupes A, B)",
    "EPP Zaphi",
    "EPP Totchangni Centre (Groupes A, B)",
    "EPP Lokogohoué Centre (Groupes A, B)",
    "EPP Kpodji-Lokogohoué",
    "EM Dogbo-Tota Centre",
    "EM Foncomè",
    "EM Totchangni",
    "EPPr Catholique Saint-Jean Baptiste de Dogbo",
    "EPPr Protestante Méthodiste de Dogbo",
    "Complexe Scolaire Privé Notre-Dame de Dogbo",
    "Complexe Scolaire Privé Les Lauriers de Tota",
    "Complexe Scolaire Privé La Source du Savoir",
    "Complexe Scolaire Privé Saint-Augustin de Dogbo",
    "EPP Ayomi Centre (Groupes A, B)",
    "EPP Dékandji-Ayomi",
    "EPP Dèvè Centre (Groupes A, B)",
    "EPP Honton Centre (Groupes A, B)",
    "EPP Madjrè Centre (Groupes A, B)",
    "EPP Koutimè-Madjrè",
    "EM Ayomi",
    "EM Dèvè",
    "EM Madjrè",
    "EPPr Catholique d'Ayomi",
    "EPPr Catholique de Dèvè",
    "Complexe Scolaire Privé La Renaissance de Madjrè"
  ],
  "CS de Klouékanmè": [
    "EPP Klouékanmè Centre (Groupes A, B, C)",
    "EPP Sawamè",
    "EPP Adjanhonmè Centre (Groupes A, B)",
    "EPP Djotto Centre (Groupes A, B)",
    "EPP Lanta Centre (Groupes A, B)",
    "EPP Kpodji-Lanta",
    "EM Klouékanmè Centre",
    "EM Adjanhonmè",
    "EM Lanta",
    "EPPr Catholique de Klouékanmè",
    "EPPr Protestante Méthodiste de Klouékanmè",
    "Complexe Scolaire Privé Le Mérite de Klouékanmè",
    "Complexe Scolaire Privé L'Éveil de Lanta",
    "EPP Ahogbèya Centre (Groupes A, B)",
    "EPP Aya-Hohoué Centre (Groupes A, B)",
    "EPP Hondjin Centre (Groupes A, B)",
    "EPP Tchikpé Centre (Groupes A, B)",
    "EPP Gnikpè-Tchikpé",
    "EM Ahogbèya",
    "EM Hondjin",
    "EM Tchikpé",
    "EPPr Catholique d'Ahogbèya",
    "Complexe Scolaire Privé Saint-Paul de Tchikpé"
  ],
  "CS de Lalo": [
    "EPP Lalo Centre (Groupes A, B, C)",
    "EPP Tandji",
    "EPP Banigbé Centre (Groupes A, B)",
    "EPP Tchito Centre (Groupes A, B)",
    "EPP Tohou Centre (Groupes A, B)",
    "EPP Zalli Centre (Groupes A, B)",
    "EM Lalo Centre",
    "EM Banigbé",
    "EM Tchito",
    "EPPr Catholique de Lalo",
    "EPPr Protestante Méthodiste de Lalo",
    "Complexe Scolaire Privé La Persévérance de Lalo",
    "Complexe Scolaire Privé Les Hirondelles de Banigbé",
    "EPP Adoukandji Centre (Groupes A, B)",
    "EPP Ahondjinnako",
    "EPP Ahomadégbé Centre (Groupes A, B)",
    "EPP Gnizounmè Centre (Groupes A, B)",
    "EPP Hlassamè Centre (Groupes A, B)",
    "EPP Lokogba Centre (Groupes A, B)",
    "EM Adoukandji",
    "EM Hlassamè",
    "EM Lokogba",
    "EPPr Catholique d'Adoukandji",
    "EPPr Catholique de Hlassamè",
    "Complexe Scolaire Privé L'Avenir de Lokogba"
  ],
  "CS de Toviklin": [
    "EPP Toviklin Centre (Groupes A, B, C)",
    "EPP Kpodji-Toviklin",
    "EPP Adjido Centre (Groupes A, B)",
    "EPP Houédogli Centre (Groupes A, B)",
    "EPP Zoungbonou-Houédogli",
    "EM Toviklin Centre",
    "EM Adjido",
    "EM Houédogli",
    "EPPr Catholique de Toviklin",
    "EPPr Protestante Méthodiste de Toviklin",
    "Complexe Scolaire Privé La Grâce de Toviklin",
    "Complexe Scolaire Privé Le Succès d'Adjido",
    "EPP Avédjin Centre (Groupes A, B)",
    "EPP Doko Centre (Groupes A, B)",
    "EPP Missinko Centre (Groupes A, B)",
    "EPP Tannou-Gola Centre (Groupes A, B)",
    "EPP Gnikpè-Doko",
    "EM Avédjin",
    "EM Doko",
    "EM Missinko",
    "EPPr Catholique de Doko",
    "Complexe Scolaire Privé Saint-Pierre de Missinko"
  ],

  // DONGA
  "CS de Djougou 1": [
    "EPP Djougou Centre (Groupes A, B, C, D)",
    "EPP Zongo-Djougou (Groupes A, B)",
    "EPP Madina (Groupes A, B)",
    "EPP Lom-Lom (Groupes A, B)",
    "EPP Kpébié-Djougou",
    "EPP Angaradébou-Djougou / Quartier",
    "EM Djougou Centre",
    "EM Zongo-Djougou",
    "EM Madina",
    "EPPr Catholique Saint-Pierre Claver de Djougou",
    "EPPr Protestante Méthodiste de Djougou",
    "Complexe Scolaire Privé Notre-Dame de Djougou",
    "Complexe Scolaire Privé Les Étoiles de la Donga",
    "Complexe Scolaire Privé Le Savoir de Djougou",
    "Complexe Scolaire Privé La Réussite",
    "Complexe Scolaire Privé Saint-Augustin de Djougou",
    "Complexe Scolaire Privé Les Lauriers",
    "EPP Barei Centre (Groupes A, B)",
    "EPP Bariénou Centre (Groupes A, B)",
    "EPP Onklou Centre (Groupes A, B)",
    "EPP Kpélinga",
    "EM Barei",
    "EM Bariénou",
    "EM Onklou",
    "EPPr Catholique de Bariénou",
    "Complexe Scolaire Privé La Grâce de Bariénou",
    "Complexe Scolaire Privé L'Avenir d'Onklou"
  ],
  "CS de Djougou 2": [
    "EPP Bélléfoungou Centre (Groupes A, B, C)",
    "EPP Bougou Centre (Groupes A, B)",
    "EPP Kolokondé Centre (Groupes A, B)",
    "EPP Tébou",
    "EM Bélléfoungou",
    "EM Bougou",
    "EM Kolokondé",
    "EPPr Catholique de Bélléfoungou",
    "Complexe Scolaire Privé Le Progrès de Bélléfoungou",
    "Complexe Scolaire Privé Saint-Joseph de Kolokondé",
    "EPP Patargo Centre (Groupes A, B)",
    "EPP Pélébina Centre (Groupes A, B)",
    "EPP Sérou Centre (Groupes A, B)",
    "EPP Kpéssou",
    "EM Patargo",
    "EM Pélébina",
    "EM Sérou",
    "EPPr Catholique de Sérou",
    "Complexe Scolaire Privé L'Espoir de Sérou",
    "Complexe Scolaire Privé La Lumière de Pélébina"
  ],
  "CS de Bassila": [
    "EPP Bassila Centre (Groupes A, B, C, D)",
    "EPP Bassila-Nord (Groupes A, B)",
    "EPP Alédjo Centre (Groupes A, B, C)",
    "EPP Alédjo-Koura",
    "EPP Kodowari",
    "EM Bassila Centre",
    "EM Alédjo",
    "EPPr Catholique Saint-Joseph de Bassila",
    "EPPr Protestante Méthodiste de Bassila",
    "Complexe Scolaire Privé Notre-Dame de Bassila",
    "Complexe Scolaire Privé Le Mérite de Bassila",
    "Complexe Scolaire Privé Les Étoiles d'Alédjo",
    "EPP Manigri Centre (Groupes A, B, C)",
    "EPP Manigri-Sud (Groupes A, B)",
    "EPP Pénéssoulou Centre (Groupes A, B, C)",
    "EPP Aoro",
    "EPP Guémé",
    "EM Manigri",
    "EM Pénéssoulou",
    "EPPr Catholique de Manigri",
    "EPPr Catholique de Pénéssoulou",
    "Complexe Scolaire Privé La Grâce de Manigri",
    "Complexe Scolaire Privé L'Avenir de Pénéssoulou"
  ],
  "CS de Copargo": [
    "EPP Copargo Centre (Groupes A, B, C)",
    "EPP Copargo-Est (Groupes A, B)",
    "EPP Anandana Centre (Groupes A, B)",
    "EPP Tarékpé",
    "EM Copargo Centre",
    "EM Anandana",
    "EPPr Catholique de Copargo",
    "EPPr Protestante Méthodiste de Copargo",
    "Complexe Scolaire Privé Le Savoir de Copargo",
    "Complexe Scolaire Privé La Réussite d'Anandana",
    "EPP Pabégou Centre (Groupes A, B)",
    "EPP Singré Centre (Groupes A, B)",
    "EPP Kpassa",
    "EPP Tchalingo",
    "EM Pabégou",
    "EM Singré",
    "EPPr Catholique de Pabégou",
    "Complexe Scolaire Privé L'Espoir de Pabégou",
    "Complexe Scolaire Privé Saint-Pierre de Singré"
  ],
  "CS d'Ouaké": [
    "EPP Ouaké Centre (Groupes A, B, C)",
    "EPP Ouaké-Ouest (Groupes A, B)",
    "EPP Badjoudè Centre (Groupes A, B)",
    "EPP Kondé Centre (Groupes A, B)",
    "EM Ouaké Centre",
    "EM Badjoudè",
    "EM Kondé",
    "EPPr Catholique d'Ouaké",
    "EPPr Protestante Méthodiste d'Ouaké",
    "Complexe Scolaire Privé La Grâce d'Ouaké",
    "Complexe Scolaire Privé Les Leaders d'Ouaké",
    "EPP Sèmèrè Centre (Groupes A, B, C)",
    "EPP Sèmèrè II (Groupes A, B)",
    "EPP Tchalinga Centre (Groupes A, B)",
    "EPP Kpéssou-Sèmèrè",
    "EM Sèmèrè",
    "EM Tchalinga",
    "EPPr Catholique de Sèmèrè",
    "Complexe Scolaire Privé L'Avenir de Sèmèrè",
    "Complexe Scolaire Privé Le Progrès de Tchalinga"
  ],

  // LITTORAL
  "CS de Cotonou 1": [
    "EPP Agla (Groupes A, B, C, D)",
    "EPP Agla-Sud (Groupes A, B)",
    "EPP Saint-Jean (Groupes A, B)",
    "EM Agla",
    "EM Saint-Jean",
    "EPPr Catholique Saint-Jean d'Agla",
    "Complexe Scolaire Privé Les Étoiles d'Agla",
    "Complexe Scolaire Privé Le Savoir d'Agla",
    "Complexe Scolaire Privé Notre-Dame d'Agla",
    "EPP Gbèdjromédé (Groupes A, B, C, D)",
    "EPP Kouhounou (Groupes A, B)",
    "EPP Houénoussou-Extension",
    "EM Gbèdjromédé",
    "EM Kouhounou",
    "EPPr Protestante Méthodiste de Gbèdjromédé",
    "Complexe Scolaire Privé La Grâce de Gbèdjromédé",
    "Complexe Scolaire Privé Les Lauriers de Cotonou"
  ],
  "CS de Cotonou 2": [
    "EPP Cadjèhoun (Groupes A, B, C, D)",
    "EPP Haie-Vive (Groupes A, B)",
    "EPP Les Cocotiers (Groupes A, B)",
    "EM Cadjèhoun",
    "EM Haie-Vive",
    "EPPr Catholique Notre-Dame de Lourdes de Cadjèhoun",
    "Complexe Scolaire Privé Sainte-Thérèse de Cadjèhoun",
    "Complexe Scolaire Privé Le Progrès de Cadjèhoun",
    "Complexe Scolaire Privé Saint-Exupéry",
    "EPP Fidjrossè Centre (Groupes A, B, C, D)",
    "EPP Fidjrossè-Plage (Groupes A, B)",
    "EPP Ahouansori (Groupes A, B)",
    "EM Fidjrossè",
    "EM Ahouansori",
    "EPPr Catholique Saint-Michel de Fidjrossè",
    "Complexe Scolaire Privé La Lumière de Fidjrossè",
    "Complexe Scolaire Privé Les Palmiers de Fidjrossè"
  ],
  "CS de Cotonou 3": [
    "EPP Sainte-Rita (Groupes A, B, C, D)",
    "EPP Sikècodji (Groupes A, B, C)",
    "EPP Tokpa-Hoho",
    "EM Sainte-Rita",
    "EM Sikècodji",
    "EPPr Catholique Sainte-Rita",
    "EPPr Protestante Méthodiste de Sikècodji",
    "Complexe Scolaire Privé Le Mérite de Sainte-Rita",
    "Complexe Scolaire Privé La Réussite de Sikècodji",
    "EPP Jéricho (Groupes A, B, C, D)",
    "EPP Gbégamey Centre (Groupes A, B, C)",
    "EPP Gbégamey-Nord (Groupes A, B)",
    "EM Jéricho",
    "EM Gbégamey",
    "EPPr Catholique Saint-Joseph de Gbégamey",
    "Complexe Scolaire Privé Saint-Augustin de Gbégamey",
    "Complexe Scolaire Privé L'Avenir de Jéricho"
  ],
  "CS de Cotonou 4": [
    "EPP Aïdjèdo (Groupes A, B, C, D)",
    "EPP Dandji (Groupes A, B)",
    "EPP Fifadji (Groupes A, B, C)",
    "EM Aïdjèdo",
    "EM Fifadji",
    "EPPr Catholique d'Aïdjèdo",
    "Complexe Scolaire Privé Les Étoiles de Fifadji",
    "Complexe Scolaire Privé Le Savoir d'Aïdjèdo",
    "Complexe Scolaire Privé La Grâce de Fifadji",
    "EPP Yagbé (Groupes A, B)",
    "EPP Djomèhlandé (Groupes A, B)",
    "EPP Houéyiho",
    "EM Yagbé",
    "EM Djomèhlandé",
    "EPPr Protestante Méthodiste de Houéyiho",
    "Complexe Scolaire Privé Les Leaders de Cotonou",
    "Complexe Scolaire Privé L'Espoir de Yagbé"
  ],
  "CS de Cotonou 5": [
    "EPP Vossa (Groupes A, B, C)",
    "EPP Agontinkon (Groupes A, B, C)",
    "EPP Gbèdjromédé-Est",
    "EM Vossa",
    "EM Agontinkon",
    "EPPr Catholique d'Agontinkon",
    "Complexe Scolaire Privé Notre-Dame d'Agontinkon",
    "Complexe Scolaire Privé Le Progrès d'Agontinkon",
    "EPP Mènontin (Groupes A, B, C, D)",
    "EPP Houénoussou (Groupes A, B, C)",
    "EPP Sodjèatinmè",
    "EM Mènontin",
    "EM Houénoussou",
    "EPPr Catholique Saint-Pierre de Mènontin",
    "EPPr Protestante Méthodiste de Mènontin",
    "Complexe Scolaire Privé Les Lauriers de Mènontin",
    "Complexe Scolaire Privé La Réussite de Houénoussou"
  ],
  "CS de Cotonou 6": [
    "EPP Akpakpa Centre (Groupes A, B, C, D)",
    "EPP Dodomey (Groupes A, B, C)",
    "EPP Avotrou",
    "EM Akpakpa Centre",
    "EM Dodomey",
    "EPPr Catholique Saint-Paul d'Akpakpa",
    "EPPr Protestante Méthodiste d'Akpakpa",
    "Complexe Scolaire Privé Notre-Dame d'Akpakpa",
    "Complexe Scolaire Privé Le Mérite d'Akpakpa",
    "EPP Minonkpo (Groupes A, B, C)",
    "EPP Placodji (Groupes A, B)",
    "EPP Tokpa-Traoré",
    "EM Minonkpo",
    "EM Placodji",
    "EPPr Catholique de Placodji",
    "Complexe Scolaire Privé La Lumière d'Akpakpa",
    "Complexe Scolaire Privé L'Avenir de Minonkpo"
  ],

  // MONO
  "CS de Lokossa 1": [
    "EPP Lokossa Centre (Groupes A, B, C, D)",
    "EPP Agnivedji (Groupes A, B)",
    "EPP Gendarmerie d'Agnivedji",
    "EPP Zongo (Groupes A, B)",
    "EPP Zongo II Quartier",
    "EPP Fongba (Groupes A, B)",
    "EPP Guinkomey",
    "EPP Tchicomey",
    "EPP Madjrè",
    "EPP Vèha",
    "EPP Coopaha",
    "EM Lokossa Centre",
    "EM Agnivedji",
    "EM Zongo",
    "EPPr Catholique Saint-Pierre Claver de Lokossa",
    "EPPr Protestante Méthodiste de Lokossa",
    "Complexe Scolaire Privé Notre-Dame de l'Espérance",
    "Complexe Scolaire Privé Les Hibiscus",
    "Complexe Scolaire Privé La Source",
    "Complexe Scolaire Privé Le Phare",
    "Complexe Scolaire Privé de Fongba",
    "Complexe Scolaire Privé Guéhounkon",
    "Complexe Scolaire Privé Saint-Augustin",
    "Complexe Scolaire Privé La Plume",
    "EPP Houin Centre (Groupes A, B)",
    "EPP Logbo",
    "EPP Sazoué",
    "EPP Dévé",
    "EPP Adohoun",
    "EM Houin",
    "EPPr Catholique de Houin",
    "Complexe Scolaire Privé L'Avenir de Houin"
  ],
  "CS de Lokossa 2": [
    "EPP Agamè Centre (Groupes A, B)",
    "EPP Agamè Quartier",
    "EPP Adrogbo",
    "EPP Agonkanmè",
    "EPP Tovè",
    "EPP Gbèdji",
    "EM Agamè",
    "EPPr Catholique d'Agamè",
    "Complexe Scolaire Privé Le Succès d'Agamè",
    "Complexe Scolaire Privé Les Leaders",
    "EPP Gandjazounmè",
    "EPP Alligoudo",
    "EPP Tinou",
    "EPP Koudo Centre (Groupes A, B)",
    "EPP Koutimè",
    "EPP Tozounmè",
    "EPP Adjohoun-Koudo",
    "EPP Tchanvèdji",
    "EM Koudo",
    "EPP Ouèdèmè-Adja Centre (Groupes A, B)",
    "EPP Hlassamè",
    "EPP Dékandji",
    "EPP Tédji",
    "EPP Kpodji",
    "EM Ouèdèmè-Adja",
    "EPPr / Complexe Scolaire La Joie",
    "EPPr Catholique de Koudo",
    "EPPr Catholique d'Ouèdèmè-Adja",
    "Complexe Scolaire Privé La Grâce de Koudo"
  ],
  "CS d'Athiémé": [
    "EPP Athiémé Centre (Groupes A, B)",
    "EPP Athiémé Quartier",
    "EPP Kpinnou (Groupes A, B)",
    "EPP Zoungbo",
    "EPP Hounkpon",
    "EPP Sazoué-Athiémé",
    "EM Athiémé Centre",
    "EM Kpinnou",
    "EPPr Catholique d'Athiémé",
    "EPPr Protestante Méthodiste d'Athiémé",
    "Complexe Scolaire Privé La Renaissance d'Athiémé",
    "Complexe Scolaire Privé Le Progrès de Kpinnou",
    "EPP Adohoun-Athiémé (Groupes A, B)",
    "EPP Don-Condji",
    "EPP Atchannou (Groupes A, B)",
    "EPP Condji-Agnamè",
    "EPP Dedekpoé",
    "EPP Goudon",
    "EPP Awamè",
    "EM Adohoun",
    "EM Atchannou",
    "EPPr Catholique d'Adohoun",
    "Complexe Scolaire Privé Saint-Joseph d'Atchannou"
  ],
  "CS de Bopa": [
    "EPP Bopa Centre (Groupes A, B)",
    "EPP Hounguèmè (Groupes A, B)",
    "EPP Possotomè (Groupes A, B)",
    "EPP Oumako-Bopa",
    "EPP Agbodji",
    "EPP Djekian",
    "EPP Médétogbo",
    "EM Bopa Centre",
    "EM Possotomè",
    "EPPr Catholique de Bopa",
    "EPPr Catholique de Possotomè",
    "Complexe Scolaire Privé Lac Ahémé",
    "Complexe Scolaire Privé Les Étoiles de Bopa",
    "EPP Lobogo Centre (Groupes A, B, C)",
    "EPP Djofoun",
    "EPP Djakplamè",
    "EPP Badazouin (Groupes A, B)",
    "EPP Gbakpodji (Groupes A, B)",
    "EPP Yégodoe (Groupes A, B)",
    "EPP Kpodaha",
    "EM Lobogo",
    "EM Badazouin",
    "EPPr Catholique de Lobogo",
    "Complexe Scolaire Privé La Lumière de Lobogo",
    "Complexe Scolaire Privé L'Espoir de Badazouin"
  ],
  "CS de Comè": [
    "EPP Comè Centre (Groupes A, B, C, D)",
    "EPP Comè-Gare (Groupes A, B)",
    "EPP Hongodé",
    "EPP Gadomè (Groupes A, B)",
    "EPP Kpodji-Comè",
    "EPP Agatogbo (Groupes A, B)",
    "EPP Dohi",
    "EPP Cocotomey-Agatogbo",
    "EM Comè Centre",
    "EM Comè-Gare",
    "EM Agatogbo",
    "EPPr Catholique Saint-Michel de Comè",
    "EPPr Protestante Méthodiste de Comè",
    "Complexe Scolaire Privé Notre-Dame de Comè",
    "Complexe Scolaire Privé Les Lauriers",
    "Complexe Scolaire Privé Le Savoir",
    "Complexe Scolaire Privé La Réussite",
    "Complexe Scolaire Privé Saint-Jean Baptiste",
    "Complexe Scolaire Privé Les Palmiers",
    "EPP Akodéha Centre (Groupes A, B)",
    "EPP Mongnonwi",
    "EPP Tossouhon",
    "EPP Oumako (Groupes A, B)",
    "EPP Zoungbonou-Oumako",
    "EPP Ouèdèmè-Pédah (Groupes A, B)",
    "EPP Totchon",
    "EM Akodéha",
    "EM Oumako",
    "EM Ouèdèmè-Pédah",
    "EPPr Catholique d'Akodéha",
    "Complexe Scolaire Privé Sainte-Thérèse d'Akodéha",
    "Complexe Scolaire Privé L'Éveil d'Oumako"
  ],
  "CS de Grand-Popo": [
    "EPP Grand-Popo Centre (Groupes A, B)",
    "EPP Hêvê (Groupes A, B)",
    "EPP Onkuihoué",
    "EPP Avloh (Groupes A, B)",
    "EPP Nicoué-Condji",
    "EPP Gbéhoué-Ouatchi",
    "EPP Gbéhoué-Pédah",
    "EM Grand-Popo Centre",
    "EM Hêvê",
    "EM Avloh",
    "EPPr Catholique Saint-Joseph de Grand-Popo",
    "EPPr Protestante Méthodiste de Grand-Popo",
    "Complexe Scolaire Privé L'Océan",
    "Complexe Scolaire Privé La Bouche du Roy",
    "EPP Agoué Centre (Groupes A, B, C)",
    "EPP Hillacondji (Groupes A, B)",
    "EPP Zogbédji-Agoué",
    "EPP Adjaha (Groupes A, B)",
    "EPP Cotonou-Kpanou",
    "EPP Djanglanmey (Groupes A, B)",
    "EPP Tolèbèkpa",
    "EPP Sazoué-Grand-Popo",
    "EM Agoué",
    "EM Hillacondji",
    "EM Djanglanmey",
    "EPPr Catholique d'Agoué",
    "EPPr Catholique de Hillacondji",
    "Complexe Scolaire Privé Les Cocotiers d'Agoué",
    "Complexe Scolaire Privé Saint-Paul de Hillacondji"
  ],
  "CS de Houéyogbé": [
    "EPP Houéyogbé Centre (Groupes A, B)",
    "EPP Tohonou",
    "EPP Gabo",
    "EPP Doutou Centre (Groupes A, B, C)",
    "EPP Gnikpè",
    "EPP Koutimè-Doutou",
    "EPP Dahé Centre (Groupes A, B)",
    "EPP Hlassamè-Dahé",
    "EPP Kpinnou-Dahé",
    "EM Houéyogbé Centre",
    "EM Doutou",
    "EM Dahé",
    "EPPr Catholique de Houéyogbé",
    "EPPr Catholique de Doutou",
    "Complexe Scolaire Privé Le Mérite de Houéyogbé",
    "Complexe Scolaire Privé La Grâce de Doutou",
    "EPP Sè Centre (Groupes A, B, C)",
    "EPP Sè-Gare",
    "EPP Dédékpoé-Sè",
    "EPP Honhoué Centre (Groupes A, B)",
    "EPP Gbakpodji-Honhoué",
    "EPP Zoungbonou Centre (Groupes A, B)",
    "EPP Davihoué",
    "EM Sè Centre",
    "EM Honhoué",
    "EM Zoungbonou",
    "EPPr Catholique de Sè",
    "EPPr Protestante Méthodiste de Sè",
    "Complexe Scolaire Privé Les Artisans de Sè",
    "Complexe Scolaire Privé L'Avenir de Zoungbonou"
  ],

  // OUÉMÉ
  "CS de Porto-Novo 1": [
    "EPP Attakè (Groupes A, B, C, D)",
    "EPP Centre / Ahouangbo (Groupes A, B, C)",
    "EPP Lokpodji (Groupes A, B)",
    "EPP Agbokou",
    "EM Attakè",
    "EM Ahouangbo",
    "EPPr Catholique Notre-Dame de Lourdes",
    "EPPr Protestante Méthodiste d'Attakè",
    "Complexe Scolaire Privé Saint-Jean Baptiste",
    "Complexe Scolaire Privé Les Lauriers de Porto-Novo",
    "Complexe Scolaire Privé Le Savoir",
    "EPP Djassin (Groupes A, B, C)",
    "EPP Kandévié (Groupes A, B)",
    "EPP Louho (Groupes A, B)",
    "EPP Dowa",
    "EM Djassin",
    "EM Kandévié",
    "EPPr Catholique de Djassin",
    "Complexe Scolaire Privé La Grâce de Djassin",
    "Complexe Scolaire Privé Sainte-Thérèse",
    "Complexe Scolaire Privé L'Espoir de Louho"
  ],
  "CS de Porto-Novo 2": [
    "EPP Ouando (Groupes A, B, C, D)",
    "EPP Avakpa-Ouando (Groupes A, B)",
    "EPP Dowa-Ouando",
    "EPP Hounsougbo",
    "EM Ouando",
    "EM Avakpa-Ouando",
    "EPPr Catholique Saint-Joseph de Ouando",
    "EPPr Protestante Méthodiste de Ouando",
    "Complexe Scolaire Privé Le Progrès de Ouando",
    "Complexe Scolaire Privé Les Étoiles de Porto-Novo",
    "Complexe Scolaire Privé Notre-Dame de la Paix",
    "EPP Tokpota (Groupes A, B, C)",
    "EPP Anavié (Groupes A, B)",
    "EPP Gbèkon",
    "EPP Dodji-Porto-Novo",
    "EM Tokpota",
    "EM Anavié",
    "EPPr Catholique de Tokpota",
    "Complexe Scolaire Privé La Réussite de Tokpota",
    "Complexe Scolaire Privé Les Palmiers"
  ],
  "CS de Porto-Novo 3": [
    "EPP Djégan-Kpèvi (Groupes A, B, C)",
    "EPP Akonaboè (Groupes A, B)",
    "EPP Houinmè (Groupes A, B)",
    "EPP Sodjéatinmè",
    "EM Djégan-Kpèvi",
    "EM Akonaboè",
    "EPPr Catholique d'Akonaboè",
    "Complexe Scolaire Privé Le Mérite de Porto-Novo",
    "Complexe Scolaire Privé Saint-Augustin",
    "Complexe Scolaire Privé La Lumière",
    "EPP Avassa (Groupes A, B)",
    "EPP Gbodjè",
    "EPP Ayimè",
    "EM Houinmè",
    "Complexe Scolaire Privé L'Avenir de Porto-Novo",
    "Complexe Scolaire Privé Les Leaders"
  ],
  "CS de Sèmè-Podji 1": [
    "EPP Sèmè-Podji Centre (Groupes A, B, C, D)",
    "EPP Krake-Plage (Groupes A, B)",
    "EPP Tohouè-Sèmè (Groupes A, B)",
    "EPP Djègbadji-Sèmè",
    "EM Sèmè-Podji Centre",
    "EM Krake-Plage",
    "EPPr Catholique Saint-Pierre de Sèmè-Podji",
    "EPPr Protestante Méthodiste de Sèmè-Podji",
    "Complexe Scolaire Privé La Frontière",
    "Complexe Scolaire Privé Les Étoiles de Sèmè",
    "Complexe Scolaire Privé Notre-Dame de Sèmè-Podji",
    "EPP Ekpè Centre (Groupes A, B, C)",
    "EPP Ekpè-Plage (Groupes A, B)",
    "EPP Djèrègbé-Ekpè",
    "EPP Vakon-Ekpè",
    "EM Ekpè Centre",
    "EM Ekpè-Plage",
    "EPPr Catholique d'Ekpè",
    "Complexe Scolaire Privé La Grâce d'Ekpè",
    "Complexe Scolaire Privé Le Savoir d'Ekpè"
  ],
  "CS de Sèmè-Podji 2": [
    "EPP Agblangandan Centre (Groupes A, B, C, D)",
    "EPP Djeffa (Groupes A, B, C)",
    "EPP Avamè-Agblangandan (Groupes A, B)",
    "EPP Bidossessi",
    "EM Agblangandan Centre",
    "EM Djeffa",
    "EPPr Catholique d'Agblangandan",
    "Complexe Scolaire Privé Les Lauriers d'Agblangandan",
    "Complexe Scolaire Privé Le Progrès de Djeffa",
    "Complexe Scolaire Privé Sainte-Thérèse d'Agblangandan",
    "EPP Aholouyèmè Centre (Groupes A, B)",
    "EPP Djèrègbé Centre (Groupes A, B, C)",
    "EPP Agonkanmè-Djèrègbé",
    "EPP Tokpa-Djèrègbé",
    "EM Aholouyèmè",
    "EM Djèrègbé",
    "EPPr Catholique de Djèrègbé",
    "Complexe Scolaire Privé L'Espoir de Djèrègbé",
    "Complexe Scolaire Privé La Réussite d'Aholouyèmè"
  ],
  "CS d'Adjarra": [
    "EPP Adjarra Centre (Groupes A, B, C)",
    "EPP Adjarra II (Groupes A, B)",
    "EPP Aglogbè Centre (Groupes A, B)",
    "EPP Honvié Centre (Groupes A, B)",
    "EPP Dogbo-Adjarra",
    "EM Adjarra Centre",
    "EM Aglogbè",
    "EM Honvié",
    "EPPr Catholique Saint-Michel d'Adjarra",
    "EPPr Protestante Méthodiste d'Adjarra",
    "Complexe Scolaire Privé La Grâce d'Adjarra",
    "Complexe Scolaire Privé Les Artisans d'Adjarra",
    "EPP Malanhoui Centre (Groupes A, B)",
    "EPP Médédjonou Centre (Groupes A, B)",
    "EPP Kpodji-Malanhoui",
    "EPP Lokogba-Médédjonou",
    "EM Malanhoui",
    "EM Médédjonou",
    "EPPr Catholique de Malanhoui",
    "Complexe Scolaire Privé L'Avenir de Malanhoui",
    "Complexe Scolaire Privé Saint-Joseph de Médédjonou"
  ],
  "CS d'Adjohoun": [
    "EPP Adjohoun Centre (Groupes A, B, C)",
    "EPP Akpadanou Centre (Groupes A, B)",
    "EPP Azowlissè Centre (Groupes A, B)",
    "EPP Togbota Centre (Groupes A, B)",
    "EPP Ouémé-Adjohoun",
    "EM Adjohoun Centre",
    "EM Akpadanou",
    "EM Azowlissè",
    "EPPr Catholique d'Adjohoun",
    "EPPr Protestante Méthodiste d'Adjohoun",
    "Complexe Scolaire Privé Le Savoir d'Adjohoun",
    "Complexe Scolaire Privé Les Palmiers d'Akpadanou",
    "EPP Awonou Centre (Groupes A, B)",
    "EPP Dèmè Centre (Groupes A, B)",
    "EPP Gangban Centre (Groupes A, B)",
    "EPP Kodè Centre (Groupes A, B)",
    "EM Awonou",
    "EM Dèmè",
    "EM Gangban",
    "EPPr Catholique de Gangban",
    "Complexe Scolaire Privé La Lumière de Dèmè",
    "Complexe Scolaire Privé L'Espoir de Kodè"
  ],
  "CS des Aguégués": [
    "EPP Avagbodji Centre (Groupes A, B)",
    "EPP Houédomè Centre (Groupes A, B)",
    "EPP Zoungamè-Avagbodji",
    "EPP Hinké",
    "EM Avagbodji",
    "EM Houédomè",
    "EPPr Catholique des Aguégués",
    "Complexe Scolaire Privé Lac Nokoué",
    "EPP Zoungamè Centre (Groupes A, B)",
    "EPP Bamè",
    "EPP Dékanmey-Aguégués",
    "EM Zoungamè",
    "Complexe Scolaire Privé L'Avenir des Aguégués"
  ],
  "CS d'Akpro-Missérété": [
    "EPP Akpro-Missérété Centre (Groupes A, B, C)",
    "EPP Missérété (Groupes A, B)",
    "EPP Katagon Centre (Groupes A, B)",
    "EPP Zoungbomè Centre (Groupes A, B)",
    "EM Akpro-Missérété Centre",
    "EM Katagon",
    "EM Zoungbomè",
    "EPPr Catholique d'Akpro-Missérété",
    "EPPr Protestante Méthodiste d'Akpro-Missérété",
    "Complexe Scolaire Privé Sainte-Thérèse d'Akpro-Missérété",
    "Complexe Scolaire Privé Les Étoiles d'Akpro",
    "EPP Gomè-Sota Centre (Groupes A, B)",
    "EPP Vakon Centre (Groupes A, B, C)",
    "EPP Agongbo",
    "EPP Kpèvi-Vakon",
    "EM Gomè-Sota",
    "EM Vakon",
    "EPPr Catholique de Vakon",
    "Complexe Scolaire Privé La Grâce de Vakon",
    "Complexe Scolaire Privé Le Progrès de Gomè-Sota"
  ],
  "CS d'Avrankou": [
    "EPP Avrankou Centre (Groupes A, B, C)",
    "EPP Kouti Centre (Groupes A, B)",
    "EPP Ouanho Centre (Groupes A, B)",
    "EPP Sado Centre (Groupes A, B)",
    "EM Avrankou Centre",
    "EM Kouti",
    "EM Ouanho",
    "EPPr Catholique d'Avrankou",
    "EPPr Protestante Méthodiste d'Avrankou",
    "Complexe Scolaire Privé Le Mérite d'Avrankou",
    "Complexe Scolaire Privé Les Lauriers d'Avrankou",
    "EPP Atchoukpa Centre (Groupes A, B)",
    "EPP Djomon Centre (Groupes A, B)",
    "EPP Gbozounmè Centre (Groupes A, B)",
    "EPP Lokogba-Djomon",
    "EM Atchoukpa",
    "EM Djomon",
    "EM Gbozounmè",
    "EPPr Catholique de Djomon",
    "Complexe Scolaire Privé La Réussite de Djomon",
    "Complexe Scolaire Privé Saint-Joseph d'Atchoukpa"
  ],
  "CS de Bonou": [
    "EPP Bonou Centre (Groupes A, B, C)",
    "EPP Atchonsa Centre (Groupes A, B)",
    "EPP Houinviguè Centre (Groupes A, B)",
    "EPP Agonkanmè-Bonou",
    "EM Bonou Centre",
    "EM Atchonsa",
    "EPPr Catholique de Bonou",
    "Complexe Scolaire Privé La Grâce de Bonou",
    "Complexe Scolaire Privé L'Avenir de Bonou",
    "EPP Affamè Centre (Groupes A, B)",
    "EPP Damè-Wogon Centre (Groupes A, B)",
    "EPP Kpohoudjè-Affamè",
    "EM Affamè",
    "EM Damè-Wogon",
    "EPPr Catholique d'Affamè",
    "Complexe Scolaire Privé Le Progrès d'Affamè"
  ],
  "CS de Dangbo": [
    "EPP Dangbo Centre (Groupes A, B, C)",
    "EPP Gbéko Centre (Groupes A, B)",
    "EPP Houédomey Centre (Groupes A, B)",
    "EPP Zounguè Centre (Groupes A, B)",
    "EM Dangbo Centre",
    "EM Gbéko",
    "EM Houédomey",
    "EPPr Catholique de Dangbo",
    "EPPr Protestante Méthodiste de Dangbo",
    "Complexe Scolaire Privé Le Savoir de Dangbo",
    "Complexe Scolaire Privé Les Étoiles de Dangbo",
    "EPP Dèkin Centre (Groupes A, B)",
    "EPP Hozin Centre (Groupes A, B)",
    "EPP Késsounou Centre (Groupes A, B)",
    "EPP Lokogba-Hozin",
    "EM Dèkin",
    "EM Hozin",
    "EM Késsounou",
    "EPPr Catholique de Hozin",
    "Complexe Scolaire Privé La Lumière de Késsounou",
    "Complexe Scolaire Privé L'Espoir de Dèkin"
  ],

  // PLATEAU
  "CS de Pobè": [
    "EPP Pobè Centre (Groupes A, B, C, D)",
    "EPP Pobè-Est (Groupes A, B)",
    "EPP Agbédi",
    "EPP Ahoyéyé Centre (Groupes A, B)",
    "EPP Lokokpa",
    "EM Pobè Centre",
    "EM Ahoyéyé",
    "EPPr Catholique Saint-Jean de Pobè",
    "EPPr Protestante Méthodiste de Pobè",
    "Complexe Scolaire Privé Notre-Dame de Pobè",
    "Complexe Scolaire Privé Les Étoiles du Plateau",
    "Complexe Scolaire Privé Le Savoir de Pobè",
    "Complexe Scolaire Privé La Réussite",
    "EPP Igana Centre (Groupes A, B)",
    "EPP Issaba Centre (Groupes A, B)",
    "EPP Towé Centre (Groupes A, B)",
    "EPP Onigbolo-Pobè",
    "EM Igana",
    "EM Issaba",
    "EM Towé",
    "EPPr Catholique d'Issaba",
    "Complexe Scolaire Privé La Grâce d'Issaba",
    "Complexe Scolaire Privé L'Avenir d'Igana"
  ],
  "CS de Kétou": [
    "EPP Kétou Centre (Groupes A, B, C, D)",
    "EPP Kétou-Nord (Groupes A, B)",
    "EPP Odomèta Centre (Groupes A, B)",
    "EPP Okpomèta Centre (Groupes A, B)",
    "EPP Ilara-Kétou",
    "EM Kétou Centre",
    "EM Odomèta",
    "EM Okpomèta",
    "EPPr Catholique Saint-Pierre de Kétou",
    "EPPr Protestante Méthodiste de Kétou",
    "Complexe Scolaire Privé Notre-Dame de Kétou",
    "Complexe Scolaire Privé Les Lauriers de Kétou",
    "Complexe Scolaire Privé Le Progrès de Kétou",
    "Complexe Scolaire Privé Saint-Augustin",
    "EPP Adakplamè Centre (Groupes A, B, C)",
    "EPP Idigny Centre (Groupes A, B)",
    "EPP Kpankou Centre (Groupes A, B)",
    "EPP Mogon",
    "EM Adakplamè",
    "EM Idigny",
    "EM Kpankou",
    "EPPr Catholique d'Adakplamè",
    "Complexe Scolaire Privé La Lumière d'Adakplamè",
    "Complexe Scolaire Privé L'Espoir d'Idigny"
  ],
  "CS d'Ifangni": [
    "EPP Ifangni Centre (Groupes A, B, C, D)",
    "EPP Ifangni-Gare (Groupes A, B)",
    "EPP Banigbé Centre (Groupes A, B)",
    "EPP Lagbè Centre (Groupes A, B)",
    "EPP Kpogba",
    "EM Ifangni Centre",
    "EM Banigbé",
    "EM Lagbè",
    "EPPr Catholique Saint-Joseph d'Ifangni",
    "EPPr Protestante Méthodiste d'Ifangni",
    "Complexe Scolaire Privé Le Mérite d'Ifangni",
    "Complexe Scolaire Privé Les Étoiles d'Ifangni",
    "Complexe Scolaire Privé La Grâce d'Ifangni",
    "EPP Daagbé Centre (Groupes A, B)",
    "EPP Ko-Koumolou Centre (Groupes A, B)",
    "EPP Tchaada Centre (Groupes A, B)",
    "EPP Agonkanmè-Ifangni",
    "EM Daagbé",
    "EM Ko-Koumolou",
    "EM Tchaada",
    "EPPr Catholique de Daagbé",
    "Complexe Scolaire Privé L'Avenir de Tchaada",
    "Complexe Scolaire Privé Saint-Paul de Ko-Koumolou"
  ],
  "CS de Sakété": [
    "EPP Sakété Centre (Groupes A, B, C, D)",
    "EPP Sakété II (Groupes A, B)",
    "EPP Aguidi Centre (Groupes A, B)",
    "EPP Yoko Centre (Groupes A, B)",
    "EPP Kpogbo-Sakété",
    "EM Sakété Centre",
    "EM Aguidi",
    "EM Yoko",
    "EPPr Catholique de Sakété",
    "EPPr Protestante Méthodiste de Sakété",
    "Complexe Scolaire Privé Sainte-Thérèse de Sakété",
    "Complexe Scolaire Privé Les Leaders de Sakété",
    "Complexe Scolaire Privé La Réussite de Sakété",
    "EPP Ita-Djèbou Centre (Groupes A, B, C)",
    "EPP Takon Centre (Groupes A, B)",
    "EPP Igbéré",
    "EPP Lokogba-Takon",
    "EM Ita-Djèbou",
    "EM Takon",
    "EPPr Catholique d'Ita-Djèbou",
    "Complexe Scolaire Privé Le Progrès d'Ita-Djèbou",
    "Complexe Scolaire Privé L'Espoir de Takon"
  ],
  "CS d'Adja-Ouèrè": [
    "EPP Adja-Ouèrè Centre (Groupes A, B, C)",
    "EPP Adja-Ouèrè-Est (Groupes A, B)",
    "EPP Kpoulou Centre (Groupes A, B)",
    "EPP Totonnoukon Centre (Groupes A, B)",
    "EM Adja-Ouèrè Centre",
    "EM Kpoulou",
    "EM Totonnoukon",
    "EPPr Catholique d'Adja-Ouèrè",
    "EPPr Protestante Méthodiste d'Adja-Ouèrè",
    "Complexe Scolaire Privé La Grâce d'Adja-Ouèrè",
    "Complexe Scolaire Privé Les Palmiers d'Adja-Ouèrè",
    "EPP Ikpinlè Centre (Groupes A, B, C)",
    "EPP Massè Centre (Groupes A, B)",
    "EPP Oko-Akarè Centre (Groupes A, B)",
    "EPP Kpodji-Ikpinlè",
    "EM Ikpinlè",
    "EM Massè",
    "EM Oko-Akarè",
    "EPPr Catholique d'Ikpinlè",
    "Complexe Scolaire Privé L'Avenir d'Ikpinlè",
    "Complexe Scolaire Privé Le Savoir de Massè"
  ],

  // ZOU
  "CS d'Abomey": [
    "EPP Djègbé Centre (Groupes A, B, C, D)",
    "EPP Agbokpa Centre (Groupes A, B, C)",
    "EPP Hounli Centre (Groupes A, B)",
    "EPP Vidolé Centre (Groupes A, B)",
    "EPP Goho",
    "EPP Houawé",
    "EM Djègbé Centre",
    "EM Agbokpa",
    "EM Hounli",
    "EPPr Catholique Saint-Pierre d'Abomey",
    "EPPr Protestante Méthodiste d'Abomey",
    "Complexe Scolaire Privé Notre-Dame d'Abomey",
    "Complexe Scolaire Privé Les Étoiles du Zou",
    "Complexe Scolaire Privé Le Savoir d'Abomey",
    "Complexe Scolaire Privé La Réussite",
    "EPP Dètohou Centre (Groupes A, B)",
    "EPP Sèhoun Centre (Groupes A, B, C)",
    "EPP Zounzonmè Centre (Groupes A, B)",
    "EPP Gbèconhoué",
    "EM Dètohou",
    "EM Sèhoun",
    "EM Zounzonmè",
    "EPPr Catholique de Sèhoun",
    "Complexe Scolaire Privé La Grâce de Sèhoun",
    "Complexe Scolaire Privé L'Avenir de Dètohou"
  ],
  "CS de Bohicon 1": [
    "EPP Bohicon Centre (Groupes A, B, C, D)",
    "EPP Bohicon-Gare (Groupes A, B, C)",
    "EPP Adingnigon (Groupes A, B)",
    "EPP Houngbèzanmè-Bohicon",
    "EPP Tohouè-Bohicon",
    "EM Bohicon Centre",
    "EM Bohicon-Gare",
    "EM Adingnigon",
    "EPPr Catholique Saint-Joseph de Bohicon",
    "EPPr Protestante Méthodiste de Bohicon",
    "Complexe Scolaire Privé Notre-Dame de Bohicon",
    "Complexe Scolaire Privé Les Lauriers de Bohicon",
    "Complexe Scolaire Privé Le Progrès de Bohicon",
    "Complexe Scolaire Privé Saint-Augustin",
    "EPP Agongointo Centre (Groupes A, B, C)",
    "EPP Lissazounmè Centre (Groupes A, B)",
    "EPP Sodohomè Centre (Groupes A, B)",
    "EPP Dodji-Bohicon",
    "EM Agongointo",
    "EM Lissazounmè",
    "EM Sodohomè",
    "EPPr Catholique d'Agongointo",
    "Complexe Scolaire Privé La Lumière d'Agongointo",
    "Complexe Scolaire Privé L'Espoir de Lissazounmè"
  ],
  "CS de Bohicon 2": [
    "EPP Avogbanna Centre (Groupes A, B)",
    "EPP Gnidjazoun Centre (Groupes A, B, C)",
    "EPP Saclo Centre (Groupes A, B)",
    "EPP Djidja-Route / Périphérie",
    "EM Avogbanna",
    "EM Gnidjazoun",
    "EM Saclo",
    "EPPr Catholique de Gnidjazoun",
    "Complexe Scolaire Privé Le Mérite de Gnidjazoun",
    "Complexe Scolaire Privé Sainte-Thérèse de Saclo",
    "EPP Lissezoun Centre (Groupes A, B)",
    "EPP Ouassaho Centre (Groupes A, B)",
    "EPP Passagon Centre (Groupes A, B)",
    "EPP Kpozoun-Passagon",
    "EM Lissezoun",
    "EM Ouassaho",
    "EM Passagon",
    "EPPr Catholique de Passagon",
    "Complexe Scolaire Privé La Grâce de Passagon",
    "Complexe Scolaire Privé L'Avenir de Ouassaho"
  ],
  "CS d'Agbangnizoun": [
    "EPP Agbangnizoun Centre (Groupes A, B, C)",
    "EPP Kpota Centre (Groupes A, B)",
    "EPP Sahè Centre (Groupes A, B)",
    "EPP Siwé Centre (Groupes A, B)",
    "EPP Zoungoudo Centre (Groupes A, B)",
    "EM Agbangnizoun Centre",
    "EM Kpota",
    "EM Sahè",
    "EPPr Catholique d'Agbangnizoun",
    "EPPr Protestante Méthodiste d'Agbangnizoun",
    "Complexe Scolaire Privé Les Étoiles d'Agbangnizoun",
    "Complexe Scolaire Privé Le Savoir d'Agbangnizoun",
    "EPP Adahondjigon Centre (Groupes A, B)",
    "EPP Adingningon Centre (Groupes A, B)",
    "EPP Kinta Centre (Groupes A, B)",
    "EPP Lissazounmè-Agbangnizoun",
    "EPP Tanvè Centre (Groupes A, B, C)",
    "EM Adingningon",
    "EM Kinta",
    "EM Tanvè",
    "EPPr Catholique de Tanvè",
    "Complexe Scolaire Privé La Réussite de Tanvè",
    "Complexe Scolaire Privé L'Espoir de Kinta"
  ],
  "CS de Covè": [
    "EPP Covè Centre / Adogbé (Groupes A, B, C, D)",
    "EPP Gounli Centre (Groupes A, B)",
    "EPP Houéko Centre (Groupes A, B)",
    "EPP Houin-Hounso Centre (Groupes A, B)",
    "EM Covè Centre",
    "EM Gounli",
    "EM Houéko",
    "EPPr Catholique Saint-Michel de Covè",
    "EPPr Protestante Méthodiste de Covè",
    "Complexe Scolaire Privé Notre-Dame de Covè",
    "Complexe Scolaire Privé Les Palmiers de Covè",
    "EPP Lainta-Cogbè Centre (Groupes A, B)",
    "EPP Naogon Centre (Groupes A, B)",
    "EPP Soli Centre (Groupes A, B)",
    "EPP Zogba Centre (Groupes A, B)",
    "EM Naogon",
    "EM Soli",
    "EM Zogba",
    "EPPr Catholique de Naogon",
    "Complexe Scolaire Privé La Grâce de Naogon",
    "Complexe Scolaire Privé L'Avenir de Soli"
  ],
  "CS de Djidja": [
    "EPP Djidja Centre (Groupes A, B, C, D)",
    "EPP Agondji Centre (Groupes A, B)",
    "EPP Dan Centre (Groupes A, B, C)",
    "EPP Dohouimè Centre (Groupes A, B)",
    "EPP Mougnon Centre (Groupes A, B)",
    "EPP Oungbègamè Centre (Groupes A, B)",
    "EM Djidja Centre",
    "EM Dan",
    "EM Mougnon",
    "EPPr Catholique Saint-Pierre de Djidja",
    "EPPr Protestante Méthodiste de Djidja",
    "Complexe Scolaire Privé Le Progrès de Djidja",
    "Complexe Scolaire Privé Les Leaders de Djidja",
    "EPP Agouna Centre (Groupes A, B, C)",
    "EPP Gobaix Centre (Groupes A, B)",
    "EPP Monsourou Centre (Groupes A, B)",
    "EPP Outo Centre (Groupes A, B)",
    "EPP Setto Centre (Groupes A, B, C)",
    "EPP Zoukon Centre (Groupes A, B)",
    "EM Agouna",
    "EM Setto",
    "EM Zoukon",
    "EPPr Catholique d'Agouna",
    "EPPr Catholique de Setto",
    "Complexe Scolaire Privé La Lumière d'Agouna",
    "Complexe Scolaire Privé L'Espoir de Setto"
  ],
  "CS d'Ouinhi": [
    "EPP Ouinhi Centre (Groupes A, B, C)",
    "EPP Dasso Centre (Groupes A, B)",
    "EPP Ouémé-Ouinhi",
    "EM Ouinhi Centre",
    "EM Dasso",
    "EPPr Catholique d'Ouinhi",
    "Complexe Scolaire Privé La Grâce d'Ouinhi",
    "Complexe Scolaire Privé Le Mérite d'Ouinhi",
    "EPP Sagon Centre (Groupes A, B)",
    "EPP Tohoué Centre (Groupes A, B)",
    "EPP Lokogba-Sagon",
    "EM Sagon",
    "EM Tohoué",
    "EPPr Catholique de Sagon",
    "Complexe Scolaire Privé L'Avenir de Sagon"
  ],
  "CS de Za-Kpota": [
    "EPP Za-Kpota Centre (Groupes A, B, C)",
    "EPP Allahé Centre (Groupes A, B)",
    "EPP Assalin Centre (Groupes A, B)",
    "EPP Za-Tanta Centre (Groupes A, B)",
    "EM Za-Kpota Centre",
    "EM Allahé",
    "EM Za-Tanta",
    "EPPr Catholique de Za-Kpota",
    "EPPr Protestante Méthodiste de Za-Kpota",
    "Complexe Scolaire Privé Le Savoir de Za-Kpota",
    "Complexe Scolaire Privé Les Étoiles de Za-Kpota",
    "EPP Houngomey Centre (Groupes A, B)",
    "EPP Kpakpamè Centre (Groupes A, B)",
    "EPP Kpozoun Centre (Groupes A, B)",
    "EPP Zèko Centre (Groupes A, B)",
    "EM Houngomey",
    "EM Kpozoun",
    "EM Zèko",
    "EPPr Catholique de Zèko",
    "Complexe Scolaire Privé La Réussite de Zèko",
    "Complexe Scolaire Privé L'Espoir de Kpozoun"
  ],
  "CS de Zagnanado": [
    "EPP Zagnanado Centre (Groupes A, B, C)",
    "EPP Agonli-Houégbo Centre (Groupes A, B)",
    "EPP Don-Tan Centre (Groupes A, B)",
    "EM Zagnanado Centre",
    "EM Agonli-Houégbo",
    "EPPr Catholique de Zagnanado",
    "EPPr Protestante Méthodiste de Zagnanado",
    "Complexe Scolaire Privé Notre-Dame de Zagnanado",
    "Complexe Scolaire Privé La Grâce de Zagnanado",
    "EPP Banamè Centre (Groupes A, B, C)",
    "EPP Dovi Centre (Groupes A, B)",
    "EPP Kpédékpo Centre (Groupes A, B)",
    "EM Banamè",
    "EM Dovi",
    "EPPr Catholique de Banamè",
    "Complexe Scolaire Privé L'Avenir de Banamè",
    "Complexe Scolaire Privé Le Progrès de Dovi"
  ],
  "CS de Zogbodomey": [
    "EPP Zogbodomey Centre (Groupes A, B, C)",
    "EPP Akiza Centre (Groupes A, B)",
    "EPP Avlamè Centre (Groupes A, B)",
    "EPP Domè Centre (Groupes A, B)",
    "EPP Zoukou Centre (Groupes A, B)",
    "EM Zogbodomey Centre",
    "EM Domè",
    "EM Zoukou",
    "EPPr Catholique de Zogbodomey",
    "EPPr Protestante Méthodiste de Zogbodomey",
    "Complexe Scolaire Privé Les Lauriers de Zogbodomey",
    "Complexe Scolaire Privé Le Mérite de Zogbodomey",
    "EPP Cana Centre (Groupes A, B, C)",
    "EPP Cana II (Groupes A, B)",
    "EPP Koussoukpa Centre (Groupes A, B)",
    "EPP Kpokissa Centre (Groupes A, B)",
    "EPP Massi Centre (Groupes A, B)",
    "EPP Tanwé-Hessou Centre (Groupes A, B)",
    "EM Cana",
    "EM Massi",
    "EM Tanwé-Hessou",
    "EPPr Catholique de Cana",
    "Complexe Scolaire Privé La Lumière de Cana",
    "Complexe Scolaire Privé L'Espoir de Massi"
  ]
};

function normaliserNomCS(nom) {
  return String(nom || "")
    .replace(/\*+$/g, "")
    .replace(/^CS\s+(de\s+|d'|des\s+)?/i, "")
    .replace(/\s+\d+$/g, "")
    .trim()
    .toLowerCase();
}

function getEcolesPourCS(csChoisie) {
  if (!csChoisie) return [];
  if (ecolesParCirconscription[csChoisie]) {
    return ecolesParCirconscription[csChoisie];
  }
  const sansEtoile = csChoisie.replace(/\*+$/g, "").trim();
  if (ecolesParCirconscription[sansEtoile]) {
    return ecolesParCirconscription[sansEtoile];
  }
  const avecDe = sansEtoile.replace(/^CS\s+([A-Za-zÀ-ÿ])/i, (_, l) =>
    /^[aeiouyàâéèêëîïôùûü]/i.test(l) ? `CS d'${l}` : `CS de ${l}`
  );
  if (ecolesParCirconscription[avecDe]) {
    return ecolesParCirconscription[avecDe];
  }
  const baseCible = normaliserNomCS(csChoisie);
  const fusion = [];
  Object.keys(ecolesParCirconscription).forEach((cle) => {
    if (normaliserNomCS(cle) === baseCible) {
      fusion.push(...ecolesParCirconscription[cle]);
    }
  });
  return Array.from(new Set(fusion));
}

function mettreAJourListeEcoles(csChoisie) {
  const datalistEcoles = document.getElementById("liste-ecoles-cs");
  if (!datalistEcoles) return;
  const ecoles = getEcolesPourCS(csChoisie);
  datalistEcoles.innerHTML = ecoles
    .map((ec) => `<option value="${ec.replace(/"/g, "&quot;")}"></option>`)
    .join("");
}

const dept = document.getElementById("dept"),
  commune = document.getElementById("commune"),
  cs = document.getElementById("cs");

if (dept) {
  dept.innerHTML =
    '<option value="">-- Département --</option>' +
    Object.keys(dataBenin)
      .map((d) => `<option>${d}</option>`)
      .join("");
  dept.onchange = () => {
    commune.innerHTML =
      '<option value="">-- Commune --</option>' +
      (dataBenin[dept.value] || [])
        .map((c) => `<option>${c}</option>`)
        .join("");
    if (cs) cs.innerHTML = '<option value="">Choisir la commune</option>';
    mettreAJourListeEcoles("");
  };
}

if (commune) {
  commune.onchange = () => {
    const comVal = commune.value;
    if (cs) {
      if (!comVal) {
        cs.innerHTML = '<option value="">Choisir la commune</option>';
      } else {
        const listeCS = circonscriptionsParCommune[comVal] || [
          `CS ${comVal}`,
          `CS ${comVal} 1`,
          `CS ${comVal} 2`,
        ];
        cs.innerHTML =
          '<option value="">-- Circonscription Scolaire --</option>' +
          listeCS
            .map((nomCs) => `<option value="${nomCs}">${nomCs}</option>`)
            .join("");
      }
    }
    let info = document.getElementById("info-ecole");
    if (info) info.textContent = comVal;
    mettreAJourListeEcoles("");
  };
}

if (cs) {
  cs.onchange = () => {
    const ecoleEl = document.getElementById("ecole");
    if (ecoleEl) ecoleEl.value = "";
    mettreAJourListeEcoles(cs.value);
  };
}

const ecoleInput = document.getElementById("ecole");
if (ecoleInput) {
  ecoleInput.oninput = (e) => {
    let info = document.getElementById("info-ecole");
    if (info)
      info.textContent =
        e.target.value || (commune ? commune.value : "l'entité");
  };
}


function basculerMotDePasse(id, bouton) {
  const champ = document.getElementById(id);
  if (!champ) return;
  const visible = champ.type === "password";
  champ.type = visible ? "text" : "password";
  bouton.textContent = visible ? "Masquer" : "Afficher";
  bouton.setAttribute(
    "aria-label",
    visible ? "Masquer le mot de passe" : "Afficher le mot de passe",
  );
  bouton.setAttribute("aria-pressed", visible ? "true" : "false");
}
function fermer(id) {
  document.getElementById(id).classList.add("hidden");
}
function allerPage(id) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}
function retourAccueil() {
  allerPage("page-accueil");
  actualiserAffichageDernieresConnexions();
}
function deconnexion() {
  currentUser = null;
  retourAccueil();
}

let currentRole = "collab";

function configurerEspace(role, titreEspace) {
  currentRole = role;
  ["dept", "commune", "cs", "zone", "ecole", "matricule"].forEach((id) => {
    let el = document.getElementById(id);
    if (el) el.required = false;
  });

  // On réactive uniquement ce que ce rôle doit vraiment remplir
  if (role === "collab" || role === "directeur") {
    // Tout est visible pour eux
    ["dept", "commune", "cs", "zone", "ecole", "matricule"].forEach((id) => {
      document.getElementById(id).required = true;
    });
  } else if (role === "up") {
    // UP : tout sauf Zone (cachée)
    ["dept", "commune", "cs", "ecole", "matricule"].forEach((id) => {
      document.getElementById(id).required = true;
    });
  } else if (role === "cp") {
    // CP : tout sauf Ecole (cachée)
    ["dept", "commune", "cs", "zone", "matricule"].forEach((id) => {
      document.getElementById(id).required = true;
    });
  } else if (role === "ccs") {
    // CCS : Dept, Commune, CS et Matricule sont requis
    ["dept", "commune", "cs", "matricule"].forEach((id) => {
      let el = document.getElementById(id);
      if (el) el.required = true;
    });
  } else if (role === "ddemp") {
    // DDEMP : seulement Département
    document.getElementById("dept").required = true;
  } else if (role === "ministere") {
    // Ministère : rien de tout ça
    // On ne met rien en required
  }

  // ... le reste de ta fonction configurerEspace() ne change pas

  document.getElementById("titre-espace-nom").innerHTML = `👥 ${titreEspace}`;

  const groupZone = document.getElementById("group-zone");
  const groupEcole = document.getElementById("group-ecole");
  const groupCs = document.getElementById("group-cs");
  const groupSignature = document.getElementById("group-signature-import");
  const groupDept = document.getElementById("group-dept");
  const groupCommune = document.getElementById("group-commune");
  const rowDeptCommune = document.getElementById("row-dept-commune");
  const rowCsZone = document.getElementById("row-cs-zone");
  const rowEcoleMatricule = document.getElementById("row-ecole-matricule");

  if (rowDeptCommune) rowDeptCommune.style.display = "grid";
  if (rowCsZone) rowCsZone.style.display = "grid";
  if (rowEcoleMatricule) rowEcoleMatricule.style.display = "grid";

  if (groupZone) groupZone.style.display = "block";
  if (groupEcole) groupEcole.style.display = "block";
  if (groupCs) groupCs.style.display = "block";
  if (groupDept) groupDept.style.display = "block";
  if (groupCommune) groupCommune.style.display = "block";

  if (groupSignature) {
    if (role !== "collab") {
      groupSignature.style.display = "block";
    } else {
      groupSignature.style.display = "none";
    }
  }

  if (role === "ministere") {
    if (rowDeptCommune) rowDeptCommune.style.display = "none";
    if (rowCsZone) rowCsZone.style.display = "none";
    if (rowEcoleMatricule) rowEcoleMatricule.style.display = "none";
  } else if (role === "ddemp") {
    if (groupCommune) groupCommune.style.display = "none";
    if (groupCs) groupCs.style.display = "none";
    if (rowCsZone) rowCsZone.style.display = "none";
    if (rowEcoleMatricule) rowEcoleMatricule.style.display = "none";
  } else if (role === "ccs") {
    if (groupZone) groupZone.style.display = "none";
    if (groupEcole) groupEcole.style.display = "none";
    // On ne cache plus rowCsZone car on veut afficher le champ CS pour le CCS !
  } else if (role === "cp") {
    if (groupEcole) groupEcole.style.display = "none";
  } else if (role === "up") {
    if (groupZone) groupZone.style.display = "none";
  }

  const btnCourriers = document.getElementById("btn-ouvrir-courriers");
  if (btnCourriers) btnCourriers.style.display = "inline-block";

  const btnBiblio = document.getElementById("btn-ouvrir-bibliotheque");
  if (btnBiblio) btnBiblio.style.display = "inline-block";

  const btnModifMin = document.getElementById(
    "btn-modifier-identifiants-ministere",
  );
  if (btnModifMin) {
    if (currentUser && currentUser.role === "ministere") {
      btnModifMin.style.display = "inline-block";
    } else {
      btnModifMin.style.display = "none";
    }
  }

  const btnListeCCS = document.getElementById("btn-liste-enseignants-ccs");
  if (btnListeCCS) {
    if (currentUser && currentUser.role === "ccs") {
      btnListeCCS.style.display = "inline-block";
      btnListeCCS.textContent = `📋 Enseignants (${currentUser.cs || "CS"})`;
    } else {
      btnListeCCS.style.display = "none";
    }
  }

  if (currentUser) {
    allerPage("page-mon-espace");
  } else {
    document.getElementById("login-email").value = "";
    document.getElementById("login-pass").value = "";
    document.getElementById("modal-connexion").classList.remove("hidden");
  }
}

document.getElementById("btn-collab").onclick = (e) => {
  e.preventDefault();
  configurerEspace("collab", "ESPACE COLLABORATEURS");
};
document.getElementById("btn-directeur").onclick = (e) => {
  e.preventDefault();
  configurerEspace("directeur", "ESPACE DIRECTEUR");
};
document.getElementById("btn-up").onclick = (e) => {
  e.preventDefault();
  configurerEspace("up", "ESPACE UP");
};
document.getElementById("btn-cp").onclick = (e) => {
  e.preventDefault();
  configurerEspace("cp", "ESPACE CP");
};
document.getElementById("btn-ccs").onclick = (e) => {
  e.preventDefault();
  configurerEspace("ccs", "ESPACE C/CS");
};
document.getElementById("btn-ddemp").onclick = (e) => {
  e.preventDefault();
  configurerEspace("ddemp", "ESPACE DDEMP");
};
document.getElementById("btn-ministere").onclick = (e) => {
  e.preventDefault();
  configurerEspace("ministere", "ESPACE MINISTÈRE");
};

const formInscription = document.getElementById("form-inscription");
if (formInscription) {
  formInscription.onsubmit = (e) => {
    e.preventDefault();
    const signatureInput = document.getElementById("signature-file");
    let signatureDataUrl = "";
    const enregistrerUtilisateur = async (sigUrl) => {
      let deptVal =
        currentRole === "ministere"
          ? "Niveau Central"
          : currentRole === "ddemp"
            ? dept
              ? dept.value
              : "MONO"
            : dept
              ? dept.value
              : "MONO";
      let communeVal =
        currentRole === "ddemp" || currentRole === "ministere"
          ? "Départemental"
          : commune
            ? commune.value
            : "Lokossa";
      let csVal =
        cs && cs.value
          ? cs.value.trim()
          : communeVal && communeVal !== "Départemental"
            ? "CS " + communeVal
            : "CS LOKOSSA-2";
      let zoneVal =
        document.getElementById("zone") &&
        document.getElementById("zone").style.display !== "none"
          ? document.getElementById("zone").value
          : "1";
      let ecoleVal =
        document.getElementById("ecole") &&
        document.getElementById("ecole").style.display !== "none" &&
        document.getElementById("ecole").value
          ? document.getElementById("ecole").value
          : currentRole === "ddemp"
            ? "Direction Départementale"
            : currentRole === "ministere"
              ? "Niveau Central"
              : currentRole === "ccs"
                ? "Circonscription Scolaire"
                : "Circonscription Scolaire";
      const d = {
        dept: deptVal,
        commune: communeVal,
        cs: csVal,
        zone: zoneVal,
        ecole: ecoleVal,
        matricule: document.getElementById("matricule").value,
        nom: document.getElementById("nom").value,
        prenom: document.getElementById("prenom").value,
        email: document.getElementById("email").value,
        contact: document.getElementById("contact").value,
        password: document.getElementById("password").value,
        signature: sigUrl,
        statut: "en_attente",
        date: new Date().toLocaleString(),
        derniereConnexion: "Jamais",
        role: currentRole,
      };
      try {
        if (currentRole === "ministere") {
          d.statut = "valide";
          const res = await fetch(`${SUPABASE_URL}/rest/v1/ministere_comptes`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
              Prefer: "return=representation",
            },
            body: JSON.stringify({
              email: d.email,
              password: d.password,
              nom: d.nom || "ADMIN",
              prenom: d.prenom || "Ministère",
              contact: d.contact || "",
              signature: d.signature || "",
              statut: "valide",
              derniere_connexion: "Jamais",
            }),
          });
          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(
              errData.message || "Erreur Supabase lors de l'inscription",
            );
          }
          alert(
            "✅ Inscription et validation du Ministère enregistrées dans Supabase !",
          );
          fermer("modal-inscription");
          formInscription.reset();
          return;
        }

                const resRole = await fetch(`${SUPABASE_URL}/rest/v1/inscriptions_roles`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            Prefer: "return=representation",
          },
          body: JSON.stringify({
            dept: d.dept,
            commune: d.commune,
            cs: d.cs,
            zone: d.zone,
            ecole: d.ecole,
            matricule: d.matricule,
            nom: d.nom,
            prenom: d.prenom,
            email: d.email,
            contact: d.contact,
            password: d.password,
            signature: d.signature,
            statut: "en_attente",
            date: d.date,
            derniere_connexion: "Jamais",
            role: d.role,
          }),
        });
        if (!resRole.ok) {
          const errRole = await resRole.json().catch(() => ({}));
          throw new Error(
            errRole.message || "Erreur Supabase lors de l'inscription",
          );
        }
        alert(
          "✅ Inscription réussie ! Votre demande a été transmise à votre supérieur hiérarchique direct.",
        );
        fermer("modal-inscription");
        formInscription.reset();
            } catch (err) {
        console.error(err);
        alert("⚠️ Détail erreur : " + (err && err.message ? err.message : String(err)));
      }
    };
    if (signatureInput && signatureInput.files && signatureInput.files[0]) {
      const reader = new FileReader();
      reader.onload = function (event) {
        signatureDataUrl = event.target.result;
        enregistrerUtilisateur(signatureDataUrl);
      };
      reader.readAsDataURL(signatureInput.files[0]);
    } else {
      enregistrerUtilisateur("");
    }
  };
}
let currentUser = null;
const formConnexion = document.getElementById("form-connexion");
if (formConnexion) {
  formConnexion.onsubmit = async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const pass = document.getElementById("login-pass").value;
    const momentConnexion = new Date().toLocaleString();
    if (currentRole === "ministere") {
      try {
        const url =
          `${SUPABASE_URL}/rest/v1/ministere_comptes` +
          `?email=eq.${encodeURIComponent(email)}` +
          `&password=eq.${encodeURIComponent(pass)}` +
          `&statut=eq.valide&select=*`;
        const res = await fetch(url, {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
        });
        const rows = await res.json();
        if (!res.ok || !Array.isArray(rows) || rows.length === 0) {
          alert("Identifiants du Ministère incorrects ou compte non validé.");
          return;
        }
        const compteMin = rows[0];

                fetch(
          `${SUPABASE_URL}/rest/v1/ministere_comptes?id=eq.${encodeURIComponent(compteMin.id)}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            },
            body: JSON.stringify({ derniere_connexion: momentConnexion }),
          },
        ).catch((err) => console.error(err));


        localStorage.setItem("admin_derniere_connexion", momentConnexion);
        currentUser = {
          id: compteMin.id,
          nom: compteMin.nom || "ADMIN",
          prenom: compteMin.prenom || "Ministère",
          email: compteMin.email,
          contact: compteMin.contact || "",
          ecole: "Niveau Central",
          cs: "CS LOKOSSA-2",
          zone: "1",
          dept: "Niveau Central",
          role: "ministere",
          derniereConnexion: momentConnexion,
          signature: compteMin.signature || "",
        };
        document.getElementById("collab-nom").textContent =
          currentUser.nom + " " + currentUser.prenom;
        document.getElementById("collab-ecole").textContent = currentUser.ecole;
        document.getElementById("collab-derniere-connexion").textContent =
          `Dernière connexion : ${currentUser.derniereConnexion}`;
        fermer("modal-connexion");
        configurerEspace("ministere", "ESPACE MINISTÈRE");
        actualiserAffichageDernieresConnexions();
        return;
      } catch (err) {
        console.error(err);
        alert("Erreur de connexion à Supabase pour le compte Ministère.");
        return;
      }
    }
        try {
      const urlRole =
        `${SUPABASE_URL}/rest/v1/inscriptions_roles` +
        `?email=eq.${encodeURIComponent(email)}` +
        `&password=eq.${encodeURIComponent(pass)}` +
        `&role=eq.${encodeURIComponent(currentRole)}` +
        `&statut=eq.valide&select=*`;
      const resRole = await fetch(urlRole, {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
      });
      const rowsRole = await resRole.json();
      if (resRole.ok && Array.isArray(rowsRole) && rowsRole.length > 0) {
        const found = rowsRole[0];
                fetch(
          `${SUPABASE_URL}/rest/v1/inscriptions_roles?id=eq.${encodeURIComponent(found.id)}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            },
            body: JSON.stringify({ derniere_connexion: momentConnexion }),
          },
        ).catch((err) => console.error(err));

        found.derniereConnexion = momentConnexion;

        let valides = JSON.parse(
          localStorage.getItem("utilisateurs_valides") || "[]",
        );
        const idxLocal = valides.findIndex(
          (u) => u.email === found.email && u.role === found.role,
        );
        if (idxLocal >= 0) valides[idxLocal] = found;
        else valides.push(found);
        localStorage.setItem("utilisateurs_valides", JSON.stringify(valides));

        currentUser = found;
        document.getElementById("collab-nom").textContent =
          found.nom + " " + found.prenom;
        document.getElementById("collab-ecole").textContent = found.ecole;
        document.getElementById("collab-derniere-connexion").textContent =
          `Dernière connexion : ${found.derniereConnexion}`;
        fermer("modal-connexion");
        configurerEspace(found.role, "ESPACE " + found.role.toUpperCase());
        actualiserAffichageDernieresConnexions();
      } else {
        alert(
          "Identifiants incorrects ou compte non encore validé par votre supérieur hiérarchique direct.",
        );
      }
    } catch (err) {
      console.error(err);
      alert("Erreur de connexion à Supabase. Vérifiez votre réseau.");
    }

  };
}

function ouvrirModalModificationMinistere() {
  document.getElementById("nouveau-email-min").value =
    (currentUser && currentUser.email) || "";
  document.getElementById("nouveau-pass-min").value = "";
  document.getElementById("modal-modif-ministere").classList.remove("hidden");
}
const formModifMinistere = document.getElementById("form-modif-ministere");
if (formModifMinistere) {
  formModifMinistere.onsubmit = async (e) => {
    e.preventDefault();
    let nouvEmail = document.getElementById("nouveau-email-min").value;
    let nouvPass = document.getElementById("nouveau-pass-min").value;
    try {
      const filtre =
        currentUser && currentUser.id
          ? `id=eq.${encodeURIComponent(currentUser.id)}`
          : `email=eq.${encodeURIComponent((currentUser && currentUser.email) || "")}`;
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/ministere_comptes?${filtre}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ email: nouvEmail, password: nouvPass }),
        },
      );
      if (!res.ok) throw new Error("Échec mise à jour Supabase");
      if (currentUser) {
        currentUser.email = nouvEmail;
      }
      alert("✅ Les accès du Ministère ont été mis à jour avec succès !");
      fermer("modal-modif-ministere");
    } catch (err) {
      console.error(err);
      alert(
        "⚠️ Impossible de mettre à jour les accès du Ministère dans Supabase.",
      );
    }
  };
}
function actualiserAffichageDernieresConnexions() {
  let valides = JSON.parse(
    localStorage.getItem("utilisateurs_valides") || "[]",
  );
  const roles = ["collab", "directeur", "up", "cp", "ccs", "ddemp"];

  roles.forEach((r) => {
    let el = document.getElementById(`info-cnx-${r}`);
    if (el) {
      let user = valides
        .slice()
        .reverse()
        .find((u) => u.role === r);
      el.textContent = `Dernière cnx : ${user && user.derniereConnexion ? user.derniereConnexion : "Jamais"}`;
    }
  });

  let elMin = document.getElementById("info-cnx-ministere");
  if (elMin) {
    let adminCnx = localStorage.getItem("admin_derniere_connexion") || "Jamais";
    elMin.textContent = `Dernière cnx : ${adminCnx}`;
  }
}

document.addEventListener(
  "DOMContentLoaded",
  actualiserAffichageDernieresConnexions,
);

function getNomChefCS(csNom, deptNom) {
  let valides = JSON.parse(
    localStorage.getItem("utilisateurs_valides") || "[]",
  );
  let ccs = valides.find(
    (u) => u.role === "ccs" && u.cs === csNom && u.dept === deptNom,
  );
  if (ccs) return ccs.nom + " " + ccs.prenom;
  return "Nom du C/CS";
}

function getTelephoneDDEMP(deptNom) {
  let valides = JSON.parse(
    localStorage.getItem("utilisateurs_valides") || "[]",
  );
  let ddemp = valides.find(
    (u) => u.role === "ddemp" && (!deptNom || u.dept === deptNom),
  );
  if (ddemp && ddemp.contact) return ddemp.contact;
  let anyDdemp = valides.find((u) => u.role === "ddemp");
  if (anyDdemp && anyDdemp.contact) return anyDdemp.contact;
  return currentUser && currentUser.contact ? currentUser.contact : "—";
}

function getInfosSignataireParRole(signataireEntry, deptNom, csNom) {
  let valides = JSON.parse(
    localStorage.getItem("utilisateurs_valides") || "[]",
  );

  // Si on a enregistré l'objet précis avec l'e-mail du signataire
  if (typeof signataireEntry === "object" && signataireEntry !== null) {
    let uExact = valides.find(
      (item) =>
        item.email === signataireEntry.email &&
        item.role === signataireEntry.role,
    );
    if (uExact) {
      return {
        roleLabel: signataireEntry.role.toUpperCase(),
        nomPrenom: (uExact.nom || "") + " " + (uExact.prenom || ""),
        contact: uExact.contact || "N/A",
        signature: uExact.signature || "",
      };
    }
    // Si le compte a été modifié mais qu'on a gardé ses infos au moment de la signature
    return {
      roleLabel: signataireEntry.role.toUpperCase(),
      nomPrenom: signataireEntry.nomPrenom || "",
      contact: signataireEntry.contact || "N/A",
      signature: signataireEntry.signature || "",
    };
  }

  // Compatibilité avec les anciens courriers (où seul le nom du rôle en texte était sauvegardé)
  let roleName = String(signataireEntry).toLowerCase();
  let u = valides.find(
    (item) =>
      item.role === roleName && item.dept === deptNom && item.cs === csNom,
  );
  if (u)
    return {
      roleLabel: roleName.toUpperCase(),
      nomPrenom: (u.nom || "") + " " + (u.prenom || ""),
      contact: u.contact || "N/A",
      signature: u.signature || "",
    };
  let anyU = valides.find((item) => item.role === roleName);
  if (anyU)
    return {
      roleLabel: roleName.toUpperCase(),
      nomPrenom: (anyU.nom || "") + " " + (anyU.prenom || ""),
      contact: anyU.contact || "N/A",
      signature: anyU.signature || "",
    };
  return {
    roleLabel: roleName.toUpperCase(),
    nomPrenom: "",
    contact: "",
    signature: "",
  };
}

const listePiecesOfficielles = [
  "CERTIFICAT DE TRAVAIL",
  "CERTIFICAT DE TRAVAIL (RETRAITE / DÉCÉDÉ)",
  "ATTESTATION D'EXONÉRATION (SCOLAIRE)",
  "ATTESTATION D'EXONÉRATION (DÉCÈS)",
  "ATTESTATION D'EXONÉRATION (RETRAITE)",
  "ATTESTATION DE SERVICE (RETRAITE PROBABLE)",
  "ATTESTATION DE PRÉSENCE AU POSTE (EN COURS)",
  "ATTESTATION DE PRÉSENCE AU POSTE (PÉRIODE DÉTERMINÉE)",
  "ATTESTATION DE PRÉSENCE AU POSTE (RETRAITE)",
  "ATTESTATION DE PRÉSENCE AU POSTE - DIRECTEUR (EN COURS)",
  "ATTESTATION DE PRÉSENCE AU POSTE - DIRECTEUR (VISÉ CS)",
  "ATTESTATION DE PRÉSENCE AU POSTE - DIRECTEUR (PÉRIODE DÉTERMINÉE)",
  "ATTESTATION DE PRÉSENCE AU POSTE - DIRECTEUR",
  "CERTIFICAT DE SERVICE FAIT - DIRECTEUR",
  "ATTESTATION DE DIRECTION",
  "CERTIFICAT DE PRISE DE SERVICE (AVEC REMPLACEMENT)",
  "CERTIFICAT DE PRISE DE SERVICE (SIMPLE)",
  "CERTIFICAT DE REPRISE DE SERVICE (APRÈS ABSENCE)",
  "CERTIFICAT DE PRISE DE SERVICE - ÉCOLE (AVEC AFFECTATION)",
  "CERTIFICAT DE PRISE DE SERVICE - ÉCOLE (VISÉ CS)",
  "FICHE D'ÉVALUATION ACE (SANS SUPÉRIEUR IMMÉDIAT - PARTIE 1)",
  "FICHE D'ÉVALUATION ACE (SANS SUPÉRIEUR IMMÉDIAT - PARTIE 2)",
  "FICHE D'ÉVALUATION ACE (AVEC SUPÉRIEUR IMMÉDIAT - PARTIE 1)",
  "FICHE D'ÉVALUATION ACE (AVEC SUPÉRIEUR IMMÉDIAT - PARTIE 2)",
  "DEMANDE ET BULLETIN DE VISITE MÉDICALE",
  "CERTIFICAT DE PRISE DE SERVICE - PRÉ-INSERTION PROFESSIONNELLE",
  "ATTESTATION DE PRÉSENCE AU POSTE (MULTI-POSTES - DIRECTEUR)",
  "ATTESTATION DE PRÉSENCE AU POSTE (MULTI-POSTES - CS)",
  "ATTESTATION DE PRÉSENCE AU POSTE - ÉCOLE PRIVÉE",
  "ATTESTATION D'ABSENCE DE SANCTION",
  "ATTESTATION DE PRÉSENCE AU POSTE (AVEC ARRIVÉE DÉPARTEMENT - CS)",
  "ATTESTATION DE PRÉSENCE AU POSTE (AVEC ARRIVÉE DÉPARTEMENT - ÉCOLE)",
  "IMPORTER MON CIP",
  "IMPORTER MON ACTE DE NAISSANCE",
  "IMPORTER MA PREMIÈRE PRISE DE SERVICE",
];

function initialiserCheckboxesPieces() {
  const container = document.getElementById("container-checkboxes-pieces");
  if (!container) return;
  container.innerHTML = listePiecesOfficielles
    .map(
      (piece, idx) => `
  <label class="check-item">
   <input type="checkbox" class="cb-piece" value="${idx + 1}" ${idx === 0 ? "checked" : ""}> <span><b>${idx + 1}.</b> ${piece}</span>
  </label>
 `,
    )
    .join("");
}
document.addEventListener("DOMContentLoaded", initialiserCheckboxesPieces);

function getFormHTML(
  id,
  nomExpediteur = "",
  ecoleExpediteur = "",
  csExpediteur = "",
  deptExpediteur = "",
  contactExpediteur = "",
  cachetSigne = false,
  signateurs = [],
  deptCourrier = "",
  csCourrier = "",
) {
  let num = parseInt(id);
  let titrePiece =
    listePiecesOfficielles[num - 1] || "PIÈCE ADMINISTRATIVE OFFICIELLE";
  let userCS =
    csExpediteur || (currentUser && currentUser.cs) || "CS LOKOSSA-2";
  let userDept = deptExpediteur || (currentUser && currentUser.dept) || "MONO";
  let userContact =
    contactExpediteur || (currentUser && currentUser.contact) || "";
  let telephoneDDEMP = getTelephoneDDEMP(userDept);
  let codeDept = userDept.substring(0, 4).toUpperCase();
  let codeCS = userCS.toLowerCase().replace(/\s+/g, "-");
  let nomChefCS = getNomChefCS(userCS, userDept);
  let lieuSignature = userCS.replace(/^CS\s+/i, "");
  let nomAgent =
    nomExpediteur ||
    (currentUser ? currentUser.nom + " " + currentUser.prenom : "");
  let matriculeAgent = currentUser ? currentUser.matricule || "" : "";
  let ecoleAgent = ecoleExpediteur || (currentUser ? currentUser.ecole : "");

  let signaturesHTML = "";
  if (signateurs && signateurs.length > 0) {
    let deptRef = deptCourrier || userDept;
    let csRef = csCourrier || userCS;

    signateurs.forEach((sigEntry) => {
      let infosSignataire = getInfosSignataireParRole(sigEntry, deptRef, csRef);
      if (infosSignataire.signature) {
        signaturesHTML += `
     <div style="margin-top:15px; text-align:right;">
      <p style="font-weight:bold;">Le ${infosSignataire.roleLabel},</p>
      <img src="${infosSignataire.signature}" alt="Signature" style="max-height:60px; max-width:150px; display:inline-block; margin-top:5px;">
      <p style="font-size:12px; margin-top:4px; font-weight:bold; color:#111;">${infosSignataire.nomPrenom} (Tél : ${infosSignataire.contact})</p>
     </div>
    `;
      }
    });
  }

  if (num >= 33) {
    return `<div class="page-container piece-container" style="display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
   <div class="piece-title-banner" style="width:100%;">${titrePiece}</div>
   <div class="upload-box" style="width:100%; max-width:500px; margin:30px 0;">
    <p style="font-weight:bold; color:var(--bleu); margin-bottom:12px;">📁 ${titrePiece}</p>
    <p style="font-size:12px; color:#64748b; margin-bottom:15px;">Fichier numérique joint :</p>
    <p style="font-weight:bold; color:#111;">Document joint</p>
   </div>
   <div style="width:100%; text-align:left; margin-top:20px; font-size:12px;">
    <p><b>Agent :</b> ${nomAgent} (Matricule : ${matriculeAgent})</p>
    <p><b>Contact :</b> <input type="text" class="w-48 champ-form" data-label="Contact téléphonique" value="${userContact}"></p>
    <p><b>Structure :</b> ${ecoleAgent} — <b>CS :</b> ${userCS}</p>
   </div>
   ${signaturesHTML}
  </div>`;
  }

  let enteteMinisteriel = `
  <div class="piece-title-banner">${titrePiece}</div>
  <div class="flex justify-between items-start text-center mb-6 pb-4 border-b border-gray-300">
   <div class="text-xs text-left leading-tight font-serif">
    MINISTÈRE DES ENSEIGNEMENTS MATERNEL ET PRIMAIRE<br>
    <strong>CIRCONSCRIPTION SCOLAIRE DE ${lieuSignature.toUpperCase()}</strong><br>
    /${codeCS}/DDEMP-${codeDept}
   </div>
   <div class="text-xs text-right leading-tight font-serif">
    RÉPUBLIQUE DU BÉNIN<br>
    DIRECTION DÉPARTEMENTALE DU ${userDept.toUpperCase()}<br>
    Tél : ${telephoneDDEMP}
   </div>
  </div>
  <div class="text-right text-xs mb-6">N° <input type="text" class="w-24 champ-form" data-label="Numéro"> /${codeCS}/DDEMP-${codeDept}</div>
 `;

  if (num === 21 || num === 23) {
    return `<div class="page-container piece-container">
   <div class="piece-title-banner">${titrePiece}</div>
   <div class="text-center mb-4"><p class="text-xs">MINISTÈRE DES ENSEIGNEMENTS MATERNEL ET PRIMAIRE</p><p class="text-xs font-bold">RÉPUBLIQUE DU BÉNIN</p><p class="text-xs">DIRECTION DE L'ADMINISTRATION ET DES FINANCES</p></div>
   <h2 class="text-center font-bold text-base uppercase bg-gray-200 py-2 mb-4 rounded">FICHE D'ÉVALUATION DE L'AGENT CONTRACTUEL DE L'ÉTAT</h2>
   <div class="space-y-3 text-sm">
    <h3 class="font-bold bg-teal-50 text-teal-900 p-2 rounded border-l-4 border-teal-600">1. IDENTIFICATION DE L'AGENT</h3>
    <div class="grid grid-cols-2 gap-3">
     <p>Nom et prénoms : <input type="text" class="w-full champ-form champ-nom-agent" data-label="Nom et prénoms" value="${nomAgent}"></p>
     <p>Matricule : <input type="text" class="w-full champ-form" data-label="Matricule" value="${matriculeAgent}"></p>
     <p>Date et lieu de naissance : <input type="text" class="w-full champ-form" data-label="Date et lieu de naissance"></p>
     <p>Contact / Téléphone : <input type="text" class="w-full champ-form" data-label="Contact téléphonique" value="${userContact}"></p>
    </div>
   </div>
   ${signaturesHTML}
  </div>`;
  }

  return `<div class="page-container piece-container">
  ${enteteMinisteriel}
  <div class="space-y-4 text-justify leading-relaxed">
   <p>Le Chef de la Circonscription Scolaire de ${lieuSignature} soussigné, certifie que l<input type="text" class="w-8 champ-form" data-label="Genre"> nommé(e) <input type="text" class="w-64 champ-form champ-nom-agent" data-label="Nom et prénoms" value="${nomAgent}">,</p>
   <div class="grid grid-cols-3 gap-4">
    <p>Matricule : <input type="text" class="w-32 champ-form" data-label="Matricule" value="${matriculeAgent}"></p>
    <p>Corps : <input type="text" class="w-32 champ-form" data-label="Corps"></p>
    <p>Grade : <input type="text" class="w-32 champ-form" data-label="Grade"></p>
   </div>
   <p>Contact téléphonique : <input type="text" class="w-48 champ-form" data-label="Contact téléphonique" value="${userContact}"></p>
   <p>en service à <input type="text" class="w-64 champ-form" data-label="Structure/École" value="${ecoleAgent}"> en qualité de <input type="text" class="w-48 champ-form" data-label="Fonction"> suivant le titre d'affectation N° <input type="text" class="w-28 champ-form" data-label="N° Affectation"> du <input type="date" class="w-32 champ-form" data-label="Date Affectation"> depuis le <input type="date" class="w-32 champ-form" data-label="Date début"> jusqu'à ce jour.</p>
   <p class="pt-6">En foi de quoi le présent document lui est délivré pour servir et valoir ce que de droit.</p>
  </div>
  <div class="mt-12 flex justify-between items-end text-xs">
   <div><p class="font-semibold text-gray-700">CIRCONSCRIPTION SCOLAIRE DE ${lieuSignature.toUpperCase()}</p></div>
   <div class="text-right">
    <p>Fait à ${lieuSignature}, le <input type="date" class="w-36 champ-form" data-label="Date de signature"></p>
    <p class="font-bold mt-2">Le Chef de la Circonscription Scolaire,</p>
    <div class="h-16"></div>
    <p class="font-bold"><b>${nomChefCS}</b></p>
    ${signaturesHTML}
   </div>
  </div>
 </div>`;
}

function constituerDossier() {
  let checkedPieces = document.querySelectorAll(".cb-piece:checked");
  if (checkedPieces.length === 0) {
    alert("Cochez au moins une pièce officielle ou justificative.");
    return;
  }

  document.getElementById("dossier-nom").textContent = currentUser
    ? currentUser.nom + " " + currentUser.prenom
    : "";
  let html = "";
  checkedPieces.forEach((cb) => {
    html += getFormHTML(cb.value);
  });
  html += `<div class="form-section max-w-[210mm] mx-auto mt-6 shadow-md" style="border:2px solid var(--jaune);background:#fffbe6"><h3>📝 Notes complémentaires</h3><label>Commentaires</label><textarea id="autre-info-d" class="champ-form" data-label="Commentaires complémentaires" placeholder="Ajoutez des précisions..."></textarea></div>`;
  html += `<div style="text-align:center;margin-top:20px"><button class="btn-principal" style="width:auto;padding:12px 30px" onclick="envoyerToutDossier()">📤 Transmettre le dossier officiel (${checkedPieces.length} pièces)</button></div>`;

  document.getElementById("contenu-dossier").innerHTML = html;
  allerPage("page-dossier");
}

async function envoyerPiece(type) {
  if (!currentUser) {
    alert("Connectez-vous avant de transmettre un dossier.");
    return false;
  }

  let checkedCheckboxes = document.querySelectorAll(".cb-piece:checked");
  let indicesPieces = [];
  checkedCheckboxes.forEach((cb) => {
    indicesPieces.push(cb.value);
  });
  if (indicesPieces.length === 0) indicesPieces.push("1");

  let piecesEnvoyees = [];
  checkedCheckboxes.forEach((cb) => {
    let idx = parseInt(cb.value) - 1;
    piecesEnvoyees.push(listePiecesOfficielles[idx] || "Pièce officielle");
  });
  if (piecesEnvoyees.length === 0) piecesEnvoyees.push(type);

  let nomSaisiSurPiece = currentUser.nom + " " + currentUser.prenom;
  let inputNomField = document.querySelector(".champ-nom-agent");
  if (inputNomField && inputNomField.value.trim() !== "")
    nomSaisiSurPiece = inputNomField.value.trim();

  let detailsRemplis = [];
  document.querySelectorAll(".champ-form").forEach((el) => {
    let label = el.getAttribute("data-label") || "Champ";
    let valeur =
      el.value ||
      (el.files && el.files[0] ? el.files[0].name : "Non renseigné");
    detailsRemplis.push(`<b>${label} :</b> ${valeur}`);
  });

  const routes = {
    collab: { role: "directeur", label: "au Directeur d’école" },
    directeur: {
      role: "ccs",
      label: "au Chef de la Circonscription Scolaire (C/CS)",
    },
    up: { role: "cp", label: "au Conseiller Pédagogique (CP)" },
    cp: { role: "ccs", label: "au Chef de Circonscription (C/CS)" },
    ccs: { role: "ddemp", label: "à la Direction Départementale (DDEMP)" },
    ddemp: { role: "ministere", label: "au Ministère" },
  };

  const route = routes[currentUser.role];
  if (!route) {
    alert("Aucun supérieur hiérarchique n’est configuré pour ce profil.");
    return false;
  }

  const p = {
    type: type,
    indicesPieces: indicesPieces,
    nomsPieces: piecesEnvoyees.join(", "),
    ecole: currentUser.ecole || "",
    matricule: currentUser.matricule || "N/A",
    nom: nomSaisiSurPiece,
    emailOwner: currentUser.email,
    contact: currentUser.contact,
    date: new Date().toLocaleString(),
    role: currentUser.role,
    dept: currentUser.dept,
    cs: currentUser.cs,
    zone: currentUser.zone,
    roleActuel: route.role,
    destinataireRole: route.role,
    destinataireSpecifiqueEmail: null,
    cachetApposeParPiece: {},
    signateursParPiece: {},
    remarquesPieces: {},
    traiteEtClasse: false,
    historiqueTraitements: [
      {
        role: currentUser.role,
        action: `transmis_dossier_a_${route.role}`,
        date: new Date().toLocaleString(),
      },
    ],
    details: detailsRemplis.join("<br>"),
  };

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/courriers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ data: p }),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || "Erreur Supabase lors de l'envoi");
    }

    let allCourriers = JSON.parse(
      localStorage.getItem("tous_courriers") || "[]",
    );
    allCourriers.push(p);sauvegarderCacheCourriersSecurise(allCourriers);
    alert(
      `✅ Votre document a été transmis avec succès ${route.label}. Il est maintenant synchronisé sur Supabase.`,
    );
    return true;
  } catch (err) {
    console.error(err);
    alert(
      "⚠️ Impossible d'envoyer le courrier sur Supabase : " +
        (err && err.message ? err.message : String(err)),
    );
    return false;
  }
}

async function envoyerToutDossier() {
  const transmis = await envoyerPiece(
    "Dossier officiel de pièces & justificatifs",
  );
  if (transmis) allerPage("page-mon-espace");
}

function sauvegarderCacheCourriersSecurise(listeCourriers) {
  const source = Array.isArray(listeCourriers) ? listeCourriers : [];

  const limites = [50, 25, 10, 5];

  for (const limite of limites) {
    const portion = source.slice(-limite).map((item) => {
      const copie = { ...item };

      if (limite <= 10 && copie.details && copie.details.length > 1500) {
        copie.details = copie.details.slice(0, 1500) + "...";
      }

      return copie;
    });

    try {
      localStorage.setItem("tous_courriers", JSON.stringify(portion));
      return true;
    } catch (err) {
      console.warn("Échec de sauvegarde du cache :", err);
    }
  }

  return false;
}

async function chargerTousCourriersSupabase() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/courriers?select=id,data`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });
  if (!res.ok) throw new Error("Erreur de lecture des courriers sur Supabase");
  const rows = await res.json();
  const liste = Array.isArray(rows)
    ? rows
        .filter((r) => r && r.data)
        .map((r) => ({ ...r.data, _supabaseId: r.id }))
    : [];
  sauvegarderCacheCourriersSecurise(liste);
  return liste;
}


const courrierFlow = ["collab", "directeur", "cp", "ccs", "ddemp", "ministere"];

function getNextRole(currentRoleName) {
  if (currentRoleName === "directeur") return "ccs";
  let idx = courrierFlow.indexOf(currentRoleName);
  if (idx >= 0 && idx < courrierFlow.length - 1) return courrierFlow[idx + 1];
  return "cloture";
}

function afficherFormulaireRenvoiPiece(pieceIdx, courantIdx) {
  const divBox = document.getElementById(
    `renvoi-box-${courantIdx}-${pieceIdx}`,
  );
  if (!divBox) return;

  if (!divBox.classList.contains("hidden")) {
    divBox.classList.add("hidden");
    return;
  }

  document
    .querySelectorAll(".box-renvoi")
    .forEach((b) => b.classList.add("hidden"));

  let optionsHTML = "";
  if (currentUser.role === "ministere") {
    optionsHTML += `
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="collab"> <span>1. Un enseignant adjoint</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="directeur"> <span>2. Un directeur</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="cp"> <span>3. Un CP</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="ccs"> <span>4. Un C/CS</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="ddemp"> <span>5. Un DDEMP</span></label>
  `;
  } else if (currentUser.role === "ddemp") {
    optionsHTML += `
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="collab"> <span>1. Un enseignant adjoint</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="directeur"> <span>2. Un directeur</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="cp"> <span>3. Un CP</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="ccs"> <span>4. Un C/CS</span></label>
  `;
  } else if (currentUser.role === "ccs") {
    optionsHTML += `
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="collab"> <span>1. Un enseignant adjoint</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="directeur"> <span>2. Un directeur</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="cp"> <span>3. Un CP</span></label>
  `;
  } else if (currentUser.role === "cp") {
    optionsHTML += `
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="collab"> <span>1. Un enseignant adjoint</span></label>
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="directeur"> <span>2. Un directeur</span></label>
  `;
  } else if (currentUser.role === "directeur") {
    optionsHTML += `
   <label class="check-item"><input type="radio" name="dest-renvoi-${courantIdx}-${pieceIdx}" value="collab"> <span>1. Un enseignant adjoint</span></label>
  `;
  }

  divBox.innerHTML = `
  <p style="font-size:12px; font-weight:bold; color:var(--bleu); margin-bottom:8px;">🔄 Choisir le destinataire du renvoi pour cette pièce :</p>
  <div class="check-grid" style="margin:5px 0;">
   ${optionsHTML}
  </div>
  <button onclick="confirmerRenvoiPiece(${pieceIdx}, ${courantIdx})" class="btn-small" style="background:var(--rouge); margin-top:8px;">Confirmer le renvoi de cette pièce</button>
 `;

  divBox.classList.remove("hidden");
}

async function sauvegarderCourrierSupabase(courrierObj) {
  const payload = { ...courrierObj };
  delete payload._supabaseId;

  if (courrierObj && courrierObj._supabaseId) {
    const id = courrierObj._supabaseId;
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/courriers?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({ data: payload }),
      },
    );
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`PATCH ${res.status} : ${errText}`);
    }
    return courrierObj;
  } else {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/courriers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify({ data: payload }),
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`POST ${res.status} : ${errText}`);
    }
    const rows = await res.json();
    if (Array.isArray(rows) && rows[0] && rows[0].id !== undefined) {
      courrierObj._supabaseId = rows[0].id;
    }
    return courrierObj;
  }
}


async function confirmerRenvoiPiece(pieceIdx, courantIdx) {
  const selected = document.querySelector(
    `input[name="dest-renvoi-${courantIdx}-${pieceIdx}"]:checked`,
  );
  if (!selected) {
    alert("Veuillez sélectionner un destinataire pour le renvoi.");
    return;
  }

  const roleDestinataire = selected.value;
  const remarqueInput = document.getElementById(
    `remarque-input-${courantIdx}-${pieceIdx}`,
  );
  const remarqueValeur = remarqueInput ? remarqueInput.value.trim() : "";

  let allCourriers = JSON.parse(localStorage.getItem("tous_courriers") || "[]");
  if (!Array.isArray(allCourriers) || allCourriers.length === 0) {
    try {
      allCourriers = await chargerTousCourriersSupabase();
    } catch (err) {
      console.error(err);
      allCourriers = [];
    }
  }
  let mesCourriers = getMesCourriersActuels(allCourriers);
  let cible = mesCourriers[courantIdx];
  if (!cible) return;

  let pieceNomConcerne =
    cible.indicesPieces && cible.indicesPieces[pieceIdx]
      ? listePiecesOfficielles[parseInt(cible.indicesPieces[pieceIdx]) - 1]
      : "Pièce";

  let destinataireEmailCible = null;
  if (roleDestinataire === "collab") destinataireEmailCible = cible.emailOwner;

  let existingCachets = cible.cachetApposeParPiece
    ? { ...cible.cachetApposeParPiece }
    : {};
  let existingSignateurs = cible.signateursParPiece
    ? { ...cible.signateursParPiece }
    : {};

  if (existingCachets[pieceIdx]) {
    if (!existingSignateurs[pieceIdx]) existingSignateurs[pieceIdx] = [];
    if (
      !existingSignateurs[pieceIdx].includes(currentUser.role.toUpperCase())
    ) {
      existingSignateurs[pieceIdx].push(currentUser.role.toUpperCase());
    }
  }

  const nouvellePieceSeule = {
    type: cible.type,
    indicesPieces: [cible.indicesPieces[pieceIdx]],
    nomsPieces: pieceNomConcerne,
    ecole: cible.ecole,
    matricule: cible.matricule,
    nom: cible.nom,
    emailOwner: cible.emailOwner,
    contact: cible.contact,
    date: new Date().toLocaleString(),
    role: currentUser.role,
    dept: cible.dept,
    cs: cible.cs,
    zone: cible.zone,
    roleActuel: roleDestinataire,
    destinataireSpecifiqueEmail: destinataireEmailCible,
    cachetApposeParPiece: { 0: existingCachets[pieceIdx] || false },
    signateursParPiece: { 0: existingSignateurs[pieceIdx] || [] },
    remarquesPieces: { 0: remarqueValeur },
    auteurRemarqueRole: currentUser.role,
    traiteEtClasse: false,
    historiqueTraitements: [
      {
        role: currentUser.role,
        action: `renvoye_piece_seule_a_${roleDestinataire}`,
        date: new Date().toLocaleString(),
      },
    ],
    details: cible.details,
  };

    allCourriers.push(nouvellePieceSeule);
  sauvegarderCacheCourriersSecurise(allCourriers);
  alert(
    `🔄 Pièce renvoyée individuellement avec succès à ${roleDestinataire.toUpperCase()} !`,
  );
  ouvrirBoiteCourriersPleinEcran();

  sauvegarderCourrierSupabase(nouvellePieceSeule).catch((err) => {
    console.error(err);
    alert("⚠️ Erreur de synchronisation Supabase : " + (err && err.message ? err.message : err));
  });


}


function transmettreAuteurRemarque(pieceIdx, courantIdx) {
  let allCourriers = JSON.parse(localStorage.getItem("tous_courriers") || "[]");
  let mesCourriers = getMesCourriersActuels(allCourriers);
  let cible = mesCourriers[courantIdx];

  let roleDestinataire = cible.auteurRemarqueRole || "directeur";
  let pieceNomConcerne =
    cible.indicesPieces && cible.indicesPieces[pieceIdx]
      ? listePiecesOfficielles[parseInt(cible.indicesPieces[pieceIdx]) - 1]
      : "Pièce";

  let existingCachets = cible.cachetApposeParPiece
    ? { ...cible.cachetApposeParPiece }
    : {};
  let existingSignateurs = cible.signateursParPiece
    ? { ...cible.signateursParPiece }
    : {};

  if (existingCachets[pieceIdx]) {
    if (!existingSignateurs[pieceIdx]) existingSignateurs[pieceIdx] = [];
    if (
      !existingSignateurs[pieceIdx].includes(currentUser.role.toUpperCase())
    ) {
      existingSignateurs[pieceIdx].push(currentUser.role.toUpperCase());
    }
  }

  const nouvellePieceSeule = {
    type: cible.type,
    indicesPieces: [cible.indicesPieces[pieceIdx]],
    nomsPieces: pieceNomConcerne,
    ecole: cible.ecole,
    matricule: cible.matricule,
    nom: cible.nom,
    emailOwner: cible.emailOwner,
    contact: cible.contact,
    date: new Date().toLocaleString(),
    role: currentUser.role,
    dept: cible.dept,
    cs: cible.cs,
    zone: cible.zone,
    roleActuel: roleDestinataire,
    destinataireSpecifiqueEmail: null,
    cachetApposeParPiece: { 0: existingCachets[pieceIdx] || false },
    signateursParPiece: { 0: existingSignateurs[pieceIdx] || [] },
    remarquesPieces: {},
    traiteEtClasse: false,
    historiqueTraitements: [
      {
        role: currentUser.role,
        action: `transmis_auteur_remarque_${roleDestinataire}`,
        date: new Date().toLocaleString(),
      },
    ],
    details: cible.details,
  };

  allCourriers.push(nouvellePieceSeule);
  localStorage.setItem("tous_courriers", JSON.stringify(allCourriers));
  alert(
    `📤 Courrier transmis avec succès à l'auteur de la remarque (${roleDestinataire.toUpperCase()}) !`,
  );
  ouvrirBoiteCourriersPleinEcran();
}

async function apposerCachetPieceUnique(pieceIdx, courantIdx) {
  let allCourriers = [];
  try {
    allCourriers = await chargerTousCourriersSupabase();
  } catch (err) {
    console.error(err);
    allCourriers = JSON.parse(localStorage.getItem("tous_courriers") || "[]");
  }
  let mesCourriers = getMesCourriersActuels(allCourriers);
  let cible = mesCourriers[courantIdx];

  if (!cible) return;
  if (!cible.cachetApposeParPiece) cible.cachetApposeParPiece = {};
  if (!cible.signateursParPiece) cible.signateursParPiece = {};
  if (!cible.historiqueTraitements) cible.historiqueTraitements = [];

  cible.cachetApposeParPiece[pieceIdx] = true;

  if (!cible.signateursParPiece[pieceIdx]) {
    cible.signateursParPiece[pieceIdx] = [];
  }
  const dejaSigne = cible.signateursParPiece[pieceIdx].some((s) =>
    typeof s === "object"
      ? s.email === currentUser.email
      : s === currentUser.role.toUpperCase(),
  );
  if (!dejaSigne) {
    cible.signateursParPiece[pieceIdx].push({
      role: currentUser.role.toUpperCase(),
      email: currentUser.email,
      nomPrenom: currentUser.nom + " " + currentUser.prenom,
      contact: currentUser.contact || "N/A",
      signature: currentUser.signature || "",
    });
  }

  cible.historiqueTraitements.push({
    role: currentUser.role,
    action: `cachet_appose_piece_${parseInt(pieceIdx) + 1}`,
    date: new Date().toLocaleString(),
  });

  try {
    await sauvegarderCourrierSupabase(cible);
    sauvegarderCacheCourriersSecurise(allCourriers);
    alert("🔏 Cachet administratif et signature apposés sur la pièce !");
    ouvrirVisualisationPiece(cible.date, cible.matricule);
    } catch (err) {
    console.error(err);
    alert("⚠️ Erreur Supabase : " + (err && err.message ? err.message : err));
  }
}


async function transmettrePieceUnique(pieceIdx, courantIdx) {
  let allCourriers = [];
  try {
    allCourriers = await chargerTousCourriersSupabase();
  } catch (err) {
    console.error(err);
    allCourriers = JSON.parse(localStorage.getItem("tous_courriers") || "[]");
  }
  let mesCourriers = getMesCourriersActuels(allCourriers);
  let cible = mesCourriers[courantIdx];
  if (!cible) return;

  let currentSignateurs =
    cible.signateursParPiece && cible.signateursParPiece[pieceIdx]
      ? [...cible.signateursParPiece[pieceIdx]]
      : [];
  const dejaDansListe = currentSignateurs.some((s) =>
    typeof s === "object"
      ? s.email === currentUser.email
      : s === currentUser.role.toUpperCase(),
  );
  if (!dejaDansListe) {
    currentSignateurs.push({
      role: currentUser.role.toUpperCase(),
      email: currentUser.email,
      nomPrenom: currentUser.nom + " " + currentUser.prenom,
      contact: currentUser.contact || "N/A",
      signature: currentUser.signature || "",
    });
  }

  let nextRole = getNextRole(currentUser.role);
  let pieceNomConcerne =
    cible.indicesPieces && cible.indicesPieces[pieceIdx]
      ? listePiecesOfficielles[parseInt(cible.indicesPieces[pieceIdx]) - 1]
      : "Pièce";

  const nouvellePieceSeule = {
    type: cible.type,
    indicesPieces: [cible.indicesPieces[pieceIdx]],
    nomsPieces: pieceNomConcerne,
    ecole: cible.ecole,
    matricule: cible.matricule,
    nom: cible.nom,
    emailOwner: cible.emailOwner,
    contact: cible.contact,
    date: new Date().toLocaleString(),
    role: currentUser.role,
    dept: cible.dept,
    cs: cible.cs,
    zone: cible.zone,
    roleActuel: nextRole,
    destinataireSpecifiqueEmail: null,
    cachetApposeParPiece: {
      0:
        (cible.cachetApposeParPiece && cible.cachetApposeParPiece[pieceIdx]) ||
        true,
    },
    signateursParPiece: { 0: currentSignateurs },
    remarquesPieces: {},
    traiteEtClasse: false,
    historiqueTraitements: [
      {
        role: currentUser.role,
        action: `transmis_piece_seule_a_${nextRole}`,
        date: new Date().toLocaleString(),
      },
    ],
    details: cible.details,
  };

  try {
    await sauvegarderCourrierSupabase(nouvellePieceSeule);
    allCourriers.push(nouvellePieceSeule);
    sauvegarderCacheCourriersSecurise(allCourriers);
    alert(
      "📤 Pièce transmise individuellement avec succès au niveau supérieur !",
    );
    ouvrirVisualisationPiece(cible.date, cible.matricule);
  } catch (err) {
    console.error(err);
    alert("⚠️ Erreur lors de la transmission de la pièce sur Supabase.");
  }
}


async function archiverPieceUnique(pieceIdx, courantIdx) {
  let allCourriers = [];
  try {
    allCourriers = await chargerTousCourriersSupabase();
  } catch (err) {
    console.error(err);
    allCourriers = JSON.parse(localStorage.getItem("tous_courriers") || "[]");
  }
  let mesCourriers = getMesCourriersActuels(allCourriers);
  let cible = mesCourriers[courantIdx];

  if (!cible) return;

  let currentSignateurs =
    cible.signateursParPiece && cible.signateursParPiece[pieceIdx]
      ? [...cible.signateursParPiece[pieceIdx]]
      : [];

  const dejaDansListe = currentSignateurs.some((s) =>
    typeof s === "object"
      ? s.email === currentUser.email
      : s === currentUser.role.toUpperCase(),
  );
  if (!dejaDansListe) {
    currentSignateurs.push({
      role: currentUser.role.toUpperCase(),
      email: currentUser.email,
      nomPrenom: currentUser.nom + " " + currentUser.prenom,
      contact: currentUser.contact || "N/A",
      signature: currentUser.signature || "",
    });
  }

  let isSigne =
    cible.cachetApposeParPiece && cible.cachetApposeParPiece[pieceIdx]
      ? cible.cachetApposeParPiece[pieceIdx]
      : false;
  let pieceNomConcerne =
    cible.indicesPieces && cible.indicesPieces[pieceIdx]
      ? listePiecesOfficielles[parseInt(cible.indicesPieces[pieceIdx]) - 1]
      : "Pièce";

  const nouvellePieceSeule = {
    type: cible.type,
    indicesPieces: [cible.indicesPieces[pieceIdx]],
    nomsPieces: pieceNomConcerne,
    ecole: cible.ecole,
    matricule: cible.matricule,
    nom: cible.nom,
    emailOwner: cible.emailOwner,
    contact: cible.contact,
    date: new Date().toLocaleString(),
    role: currentUser.role,
    dept: cible.dept,
    cs: cible.cs,
    zone: cible.zone,
    roleActuel: "archive",
    destinataireSpecifiqueEmail: null,
    cachetApposeParPiece: { 0: isSigne },
    signateursParPiece: { 0: currentSignateurs },
    remarquesPieces: {},
    traiteEtClasse: true,
    historiqueTraitements: [
      {
        role: currentUser.role,
        action: "archive_piece_seule",
        date: new Date().toLocaleString(),
      },
    ],
    details: cible.details,
  };

  try {
    await sauvegarderCourrierSupabase(nouvellePieceSeule);
    allCourriers.push(nouvellePieceSeule);

    for (const it of allCourriers) {
      if (
        it.date === cible.date &&
        it.matricule === cible.matricule &&
        it.roleActuel === currentUser.role
      ) {
        it.traiteEtClasse = true;
        await sauvegarderCourrierSupabase(it);
      }
    }

    sauvegarderCacheCourriersSecurise(allCourriers);
    alert("📦 Pièce archivée individuellement avec succès dans la bibliothèque !");
    ouvrirBoiteCourriersPleinEcran();
    } catch (err) {
    console.error(err);
    alert("⚠️ Erreur Supabase : " + (err && err.message ? err.message : err));
  }

}

function telechargerCourrierDirect(dateInit, matriculeInit) {
  let allCourriers = JSON.parse(localStorage.getItem("tous_courriers") || "[]");
  const c = allCourriers.find(
    (item) => item.date === dateInit && item.matricule === matriculeInit,
  );
  if (!c) return;

  let formulairesHtmlComplet = "";
  let indices = c.indicesPieces || ["1"];

  indices.forEach((numPiece, pIdx) => {
    let estSignePiece =
      (c.cachetApposeParPiece && c.cachetApposeParPiece[pIdx]) || false;
    let signateursPiece =
      (c.signateursParPiece && c.signateursParPiece[pIdx]) || [];
    let formulaireHtml = getFormHTML(
      numPiece,
      c.nom,
      c.ecole,
      c.cs,
      c.dept,
      c.contact,
      estSignePiece,
      signateursPiece,
      c.dept,
      c.cs,
    );
    let remarqueExistante =
      c.remarquesPieces && c.remarquesPieces[pIdx]
        ? c.remarquesPieces[pIdx]
        : "";

    let blocRemarque =
      remarqueExistante !== ""
        ? `
   <div style="background:#fffbeb; border:1px solid #fde047; padding:10px; border-radius:6px; margin-bottom:15px; font-size:12px; color:#854d0e; font-weight:bold;">
    💬 Remarque de votre supérieur pour cette pièce : ${remarqueExistante}
   </div>
  `
        : "";

    let blocCachet = estSignePiece
      ? `
   <div style="border:2px dashed #079992; padding:10px; margin-top:10px; background:#f0fff4; font-size:11px; text-align:center; border-radius:6px; color:#079992; font-weight:bold;">
    ✅ Signé pour cette pièce (${signateursPiece.join(" ➔ ")})
   </div>
  `
      : "";

    formulairesHtmlComplet += `
   <div style="margin-bottom:40px; border-bottom:2px dashed #cbd5e1; padding-bottom:30px;">
    ${blocRemarque}
    ${formulaireHtml}
    ${blocCachet}
   </div>
  `;
  });

  const contenuHTML = `
  <!DOCTYPE html>
  <html lang="fr">
  <head>
   <meta charset="UTF-8">
   <title>${c.type} - ${c.nom}</title>
   <script src="https://cdn.tailwindcss.com"></script>
   <style>
    body { font-family: "Times New Roman", Times, serif; padding: 20px; background: #eef2f7; color: #111; }
    .page-container { width: 100%; max-width: 210mm; padding: 15mm; margin: 10mm auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; }
    .piece-title-banner { background: #0a3d62; color: white; text-align: center; padding: 10px; font-size: 15px; font-weight: bold; text-transform: uppercase; border-radius: 8px; margin-bottom: 20px; }
   </style>
  </head>
  <body>
   <div style="max-width:210mm; margin:0 auto; background:white; padding:30px; border-radius:12px;">
    <div style="border-bottom:2px solid #f9ca24; padding-bottom:15px; margin-bottom:20px;">
     <h3 style="color:#0a3d62; font-size:18px;">📄 Document officiel : ${c.nomsPieces || c.type}</h3>
     <p style="font-size:13px; color:#555;">Expéditeur : <b>${c.nom}</b> (Matricule : ${c.matricule}) — Entité : ${c.ecole}</p>
    </div>
    ${formulairesHtmlComplet}
   </div>
  </body>
  </html>
 `;

  const blob = new Blob([contenuHTML], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${c.type.replace(/\s+/g, "_")}_${c.nom.replace(/\s+/g, "_")}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function getMesCourriersActuels(allCourriers) {
  const norm = (str) => (str || "").trim().toLowerCase();
  const userRole = norm(currentUser.role);
  const userEmail = norm(currentUser.email);
  const userDept = norm(currentUser.dept);
  const userCs = norm(currentUser.cs);
  const userZone = norm(currentUser.zone);
  const userEcole = norm(currentUser.ecole);

  let result = (Array.isArray(allCourriers) ? allCourriers : []).filter((item) => {
    if (!item || item.traiteEtClasse) return false;

    const itemRoleActuel = norm(item.roleActuel);
    const itemRole = norm(item.role);

    if (userRole === "ministere") {
      return itemRoleActuel === "ministere" && itemRole !== "ministere";
    } else if (userRole === "ddemp") {
      return (
        norm(item.dept) === userDept &&
        itemRoleActuel === "ddemp" &&
        itemRole !== "ministere"
      );
    } else if (userRole === "collab") {
      const matchEmail =
        (userEmail && norm(item.emailOwner) === userEmail) ||
        (userEmail && norm(item.destinatairesSpecifiqueEmail) === userEmail);
      return itemRoleActuel === "collab" && matchEmail;
    } else if (userRole === "directeur") {
      const zoneOk = !norm(item.zone) || norm(item.zone) === userZone;
      return (
        itemRoleActuel === "directeur" &&
        norm(item.dept) === userDept &&
        norm(item.cs) === userCs &&
        zoneOk &&
        norm(item.ecole) === userEcole
      );
    } else {
      return (
        norm(item.dept) === userDept &&
        norm(item.cs) === userCs &&
        itemRoleActuel === userRole
      );
    }
  });
  return result.reverse();
}


function toggleDossierCollaborateur(idDossier) {
  const el = document.getElementById(idDossier);
  if (el) el.style.display = el.style.display === "none" ? "block" : "none";
}

function ouvrirVisualisationPiece(dateInit, matriculeInit) {
  let allCourriers = JSON.parse(localStorage.getItem("tous_courriers") || "[]");
  const o = allCourriers.find(
    (item) => item.date === dateInit && item.matricule === matriculeInit,
  );
  if (!o) return;

  document.getElementById("visu-titre-piece").textContent =
    `${o.nomsPieces || o.type} - Envoyé par ${o.nom}`;

  let indexTrouve = 0;
  let mesCourriers = getMesCourriersActuels(allCourriers);
  mesCourriers.forEach((item, idx) => {
    if (item.date === dateInit && item.matricule === matriculeInit)
      indexTrouve = idx;
  });

  let formulairesRecusHTML = "";
  let indices = o.indicesPieces || ["1"];

  indices.forEach((numPiece, pIdx) => {
    let signateursPiece =
      (o.signateursParPiece && o.signateursParPiece[pIdx]) || [];
    let estSignePiece =
      (o.cachetApposeParPiece && o.cachetApposeParPiece[pIdx]) ||
      signateursPiece.length > 0;

    let formulaireHtml = getFormHTML(
      numPiece,
      o.nom,
      o.ecole,
      o.cs,
      o.dept,
      o.contact,
      estSignePiece,
      signateursPiece,
      o.dept,
      o.cs,
    );
    let remarqueExistante =
      o.remarquesPieces && o.remarquesPieces[pIdx]
        ? o.remarquesPieces[pIdx]
        : "";

    let blocRemarqueAffichage =
      remarqueExistante !== ""
        ? `
   <div class="remarque-box">
    💬 <b>Remarque de votre supérieur pour cette pièce :</b> ${remarqueExistante}
   </div>
  `
        : "";

    let blocCachetPiece = estSignePiece
      ? `
   <div class="cachet-box" style="margin-top:10px;">
    ✅ Signé pour cette pièce (${signateursPiece.join(" ➔ ")})
   </div>
  `
      : "";

    let boutonApposerCachetHTML =
      currentUser.role !== "collab"
        ? `
   <button onclick="apposerCachetPieceUnique(${pIdx}, ${indexTrouve})" class="btn-small" style="background:var(--vert)">🔏 Cachet & Signature</button>
  `
        : "";

    let boutonTransmettreAuteurRemarqueHTML =
      remarqueExistante !== ""
        ? `
   <button onclick="transmettreAuteurRemarque(${pIdx}, ${indexTrouve})" class="btn-small" style="background:var(--rouge)">📤 Renvoyer à l'auteur</button>
  `
        : "";

    let boutonsPieceHTML = `
   <div style="background:#f8fafc; border:1px solid #cbd5e1; padding:12px; border-radius:10px; margin-bottom:25px; display:flex; flex-direction:column; gap:10px;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
     <b style="color:var(--bleu); font-size:13px;">Actions pour cette pièce :</b>
     <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
      <button onclick="telechargerCourrierDirect('${o.date}', '${o.matricule}')" class="btn-small" style="background:var(--vert)">📥 Télécharger</button>
      ${boutonApposerCachetHTML}
      ${boutonTransmettreAuteurRemarqueHTML}
      ${currentUser.role !== "collab" ? `<button onclick="transmettrePieceUnique(${pIdx}, ${indexTrouve})" class="btn-small" style="background:#1e3799">📤 Transmettre</button>` : ""}
      <button onclick="archiverPieceUnique(${pIdx}, ${indexTrouve})" class="btn-small" style="background:#475569">📦 Archiver</button>
      ${currentUser.role !== "collab" ? `<button onclick="afficherFormulaireRenvoiPiece(${pIdx}, ${indexTrouve})" class="btn-small" style="background:var(--rouge)">🔄 Renvoyer</button>` : ""}
     </div>
    </div>
    
    ${
      currentUser.role !== "collab"
        ? `
     <div>
      <label style="font-size:11px; font-weight:bold; color:var(--bleu); margin-bottom:3px;">💬 Remarque (optionnelle) pour le renvoi de cette pièce :</label>
      <input type="text" id="remarque-input-${indexTrouve}-${pIdx}" placeholder="Saisir une remarque pour le destinataire..." style="background:white; border:1px solid #ccc; padding:6px 10px; font-size:12px;">
     </div>
    `
        : ""
    }

    <div id="renvoi-box-${indexTrouve}-${pIdx}" class="box-renvoi hidden"></div>
   </div>
  `;

    formulairesRecusHTML += `
   <div style="margin-bottom:40px; border-bottom:3px dashed #cbd5e1; padding-bottom:20px;">
    ${blocRemarqueAffichage}
    ${formulaireHtml}
    ${blocCachetPiece}
    ${boutonsPieceHTML}
   </div>
  `;
  });

  let html = `
  <div style="max-width:210mm; margin:0 auto; background:white; padding:30px; border-radius:16px; box-shadow:0 15px 35px rgba(0,0,0,0.1);">
   <div style="border-bottom:2px solid var(--jaune); padding-bottom:15px; margin-bottom:20px;">
    <h3 style="color:var(--bleu); font-size:18px;">📄 Dossier de pièces reçues : ${o.nomsPieces || o.type}</h3>
    <p style="font-size:13px; color:#64748b;">Expéditeur : <b>${o.nom}</b> (Matricule : ${o.matricule}) — Entité : ${o.ecole}</p>
   </div>

   <div>
    ${formulairesRecusHTML}
   </div>
  </div>
 `;

  document.getElementById("contenu-visualisation-piece").innerHTML = html;
  allerPage("page-visualisation-piece");
}

async function ouvrirBoiteCourriersPleinEcran() {
  if (!currentUser) return;
  document.getElementById("boite-user-nom").textContent =
    `${currentUser.nom} ${currentUser.prenom} (${currentUser.role.toUpperCase()})`;
  let allInscriptions = [];
let allCourriers = [];

const cacheLocal = JSON.parse(
  localStorage.getItem("tous_courriers") || "[]"
);

const taches = [];

if (currentUser.role !== "collab") {
  taches.push(
    fetch(
      `${SUPABASE_URL}/rest/v1/inscriptions_roles?statut=eq.en_attente&select=*`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
      }
    )
      .then(async (res) => {
        if (res.ok) allInscriptions = await res.json();
      })
      .catch(console.error)
  );
}

if (cacheLocal.length > 0) {
  // Affichage immédiat depuis le cache
  allCourriers = cacheLocal;

  // Actualisation distante sans bloquer l'affichage
  chargerTousCourriersSupabase()
    .then((courriers) => {
      allCourriers = courriers;
    })
    .catch(console.error);

} else {
  taches.push(
    chargerTousCourriersSupabase()
      .then((courriers) => {
        allCourriers = courriers;
      })
      .catch(console.error)
  );
}

await Promise.all(taches);

// Filtrer les demandes d'inscription destinées au profil connecté
const mesInscriptions = allInscriptions
    .filter((item) => {
      if (item.statut !== "en_attente") return false;
      if (currentUser.role === "ministere") return item.role === "ddemp";
      else if (currentUser.role === "ddemp")
        return item.dept === currentUser.dept && item.role === "ccs";
      else if (currentUser.role === "ccs")
        return (
          item.dept === currentUser.dept &&
          item.cs === currentUser.cs &&
          (item.role === "directeur" ||
            item.role === "up" ||
            item.role === "cp")
        );
      else if (currentUser.role === "cp")
        return (
          item.dept === currentUser.dept &&
          item.cs === currentUser.cs &&
          (item.role === "directeur" || item.role === "up")
        );
      else if (currentUser.role === "up")
        return (
          item.dept === currentUser.dept &&
          item.cs === currentUser.cs &&
          item.role === "directeur"
        );
      else if (currentUser.role === "directeur")
        return (
          item.dept === currentUser.dept &&
          item.cs === currentUser.cs &&
          item.ecole === currentUser.ecole &&
          item.role === "collab"
        );
      return false;
    })
    .reverse();

  let mesCourriersActuels = getMesCourriersActuels(allCourriers);
  const container = document.getElementById(
    "contenu-boite-courriers-plein-ecran",
  );
  let html = "";
  if (currentUser.role !== "collab" && mesInscriptions.length > 0) {
    html += `<h3 style="color:var(--bleu);margin-bottom:12px;border-bottom:2px solid var(--jaune);padding-bottom:5px;font-size:15px;">📝 Demandes d'inscription en attente (${mesInscriptions.length})</h3>`;
    html += mesInscriptions
      .map(
        (o) => `
   <div class="demande-card">
    <div>
     <b>👤 [${o.role.toUpperCase()}] ${o.nom} ${o.prenom}</b> (${o.matricule}) — Contact : ${o.contact || "N/A"}<br>
     <small style="color:#64748b;">Entité : ${o.ecole} — Zone : ${o.zone} — CS : ${o.cs} — Reçu le : ${o.date}</small>
    </div>
    <div>
     <button onclick="validerInscription('${o.id}')" class="btn-small" style="background:var(--vert)">✅ Valider</button>
    </div>
   </div>
  `,
      )
      .join("");
  }


  html += `<h3 style="color:var(--bleu);margin:20px 0 12px;border-bottom:2px solid var(--jaune);padding-bottom:5px;font-size:15px;">📥 Pièces reçues et courriers actuels (${mesCourriersActuels.length})</h3>`;

  if (mesCourriersActuels.length === 0) {
    html +=
      '<p style="color:#64748b;font-size:13px;margin-bottom:25px;background:#f8fafc;padding:15px;border-radius:10px;border:1px solid #eee">Aucun courrier dans la boîte de réception.</p>';
  } else {
    if (currentUser.role === "ddemp") {
      let groupParCS = {};
      mesCourriersActuels.forEach((o) => {
        let csNom = o.cs || "CS non spécifiée";
        if (!groupParCS[csNom]) groupParCS[csNom] = {};
        let ecoleNom = o.ecole || "École non spécifiée";
        if (!groupParCS[csNom][ecoleNom]) groupParCS[csNom][ecoleNom] = [];
        groupParCS[csNom][ecoleNom].push(o);
      });

      for (let csNom in groupParCS) {
        html += `<div style="margin-bottom:20px; border:1px solid #cbd5e1; border-radius:12px; padding:15px; background:#f8fafc;">`;
        html += `<h4 style="color:var(--bleu); font-size:15px; border-bottom:2px solid var(--vert); padding-bottom:5px; margin-bottom:10px;">📋 Circonscription : ${csNom}</h4>`;

        for (let ecoleNom in groupParCS[csNom]) {
          html += `<div style="margin-left:15px; margin-bottom:12px;">`;
          html += `<h5 style="color:#1e3799; font-size:13px; font-weight:bold; margin-bottom:6px;">🏫 École / Entité : ${ecoleNom}</h5>`;

          groupParCS[csNom][ecoleNom].forEach((o) => {
            let hasRemarque =
              o.remarquesPieces &&
              Object.values(o.remarquesPieces).some(
                (rem) => rem && rem.trim() !== "",
              );
            html += `
       <div class="demande-card" style="cursor:pointer; border-left:5px solid var(--vert); margin-left:15px;" onclick="ouvrirVisualisationPiece('${o.date}', '${o.matricule}')">
        <div style="width:100%; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
         <div>
          <b style="font-size:14px; color:var(--bleu);">📄 ${o.nomsPieces || o.type}</b>
          ${hasRemarque ? `<span style="background:var(--jaune); color:#1e293b; padding:2px 6px; border-radius:4px; font-size:10px; font-weight:bold; margin-left:5px;">💬 Remarque reçue</span>` : ""}<br>
          <small style="color:#64748b;">Expéditeur : <b>${o.nom}</b> (Matricule : ${o.matricule}) — Reçu le : ${o.date}</small>
         </div>
         <div>
          <span class="btn-small" style="background:var(--vert)">🔍 Ouvrir</span>
         </div>
        </div>
       </div>
      `;
          });
          html += `</div>`;
        }
        html += `</div>`;
      }
    } else if (currentUser.role === "ministere") {
      let groupParDept = {};
      mesCourriersActuels.forEach((o) => {
        let deptNom = o.dept || "Département non spécifié";
        if (!groupParDept[deptNom]) groupParDept[deptNom] = {};
        let csNom = o.cs || "CS non spécifiée";
        if (!groupParDept[deptNom][csNom]) groupParDept[deptNom][csNom] = {};
        let ecoleNom = o.ecole || "École non spécifiée";
        if (!groupParDept[deptNom][csNom][ecoleNom])
          groupParDept[deptNom][csNom][ecoleNom] = [];
        groupParDept[deptNom][csNom][ecoleNom].push(o);
      });

      for (let deptNom in groupParDept) {
        html += `<div style="margin-bottom:25px; border:2px solid var(--jaune); border-radius:14px; padding:18px; background:#fffefb;">`;
        html += `<h3 style="color:var(--bleu); font-size:16px; border-bottom:2px solid var(--bleu); padding-bottom:6px; margin-bottom:12px;">🏛️ Département : ${deptNom}</h3>`;

        for (let csNom in groupParDept[deptNom]) {
          html += `<div style="margin-left:15px; margin-bottom:15px;">`;
          html += `<h4 style="color:#079992; font-size:14px; border-bottom:1px dashed #cbd5e1; padding-bottom:4px; margin-bottom:8px;">📋 Circonscription : ${csNom}</h4>`;

          for (let ecoleNom in groupParDept[deptNom][csNom]) {
            html += `<div style="margin-left:20px; margin-bottom:10px;">`;
            html += `<h5 style="color:#1e3799; font-size:13px; font-weight:bold; margin-bottom:5px;">🏫 École / Entité : ${ecoleNom}</h5>`;

            groupParDept[deptNom][csNom][ecoleNom].forEach((o) => {
              let hasRemarque =
                o.remarquesPieces &&
                Object.values(o.remarquesPieces).some(
                  (rem) => rem && rem.trim() !== "",
                );
              html += `
        <div class="demande-card" style="cursor:pointer; border-left:5px solid var(--vert); margin-left:15px;" onclick="ouvrirVisualisationPiece('${o.date}', '${o.matricule}')">
         <div style="width:100%; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
           <b style="font-size:14px; color:var(--bleu);">📄 ${o.nomsPieces || o.type}</b>
           ${hasRemarque ? `<span style="background:var(--jaune); color:#1e293b; padding:2px 6px; border-radius:4px; font-size:10px; font-weight:bold; margin-left:5px;">💬 Remarque reçue</span>` : ""}<br>
           <small style="color:#64748b;">Expéditeur : <b>${o.nom}</b> (Matricule : ${o.matricule}) — Reçu le : ${o.date}</small>
          </div>
          <div>
           <span class="btn-small" style="background:var(--vert)">🔍 Ouvrir</span>
          </div>
         </div>
        </div>
       `;
            });
            html += `</div>`;
          }
          html += `</div>`;
        }
        html += `</div>`;
      }
    } else {
      html += mesCourriersActuels
        .map((o, i) => {
          let hasRemarque =
            o.remarquesPieces &&
            Object.values(o.remarquesPieces).some(
              (rem) => rem && rem.trim() !== "",
            );
          return `
     <div class="demande-card" style="cursor:pointer; border-left:5px solid var(--vert);" onclick="ouvrirVisualisationPiece('${o.date}', '${o.matricule}')">
      <div style="width:100%; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
       <div>
        <b style="font-size:14px; color:var(--bleu);">📄 ${o.nomsPieces || o.type}</b>
        ${hasRemarque ? `<span style="background:var(--jaune); color:#1e293b; padding:2px 6px; border-radius:4px; font-size:10px; font-weight:bold; margin-left:5px;">💬 Remarque reçue</span>` : ""}<br>
        <small style="color:#64748b;">Expéditeur : <b>${o.nom}</b> (Matricule : ${o.matricule}) — Entité : ${o.ecole} — Reçu le : ${o.date}</small>
       </div>
       <div>
        <span class="btn-small" style="background:var(--vert)">🔍 Ouvrir</span>
       </div>
      </div>
     </div>
    `;
        })
        .join("");
    }
  }

  container.innerHTML = html;
  allerPage("page-boite-courriers-plein-ecran");
}

async function ouvrirBibliothequePleinEcran() {
  if (!currentUser) return;

  document.getElementById("biblio-user-nom").textContent =
    `${currentUser.nom} ${currentUser.prenom} (${currentUser.role.toUpperCase()})`;

      let allCourriers = JSON.parse(
  localStorage.getItem("tous_courriers") || "[]"
);

if (allCourriers.length === 0) {
  try {
    allCourriers = await chargerTousCourriersSupabase();
  } catch (err) {
    console.error("Erreur chargement bibliothèque :", err);
    allCourriers = [];
  }
} else {
  // On affiche immédiatement les données locales.
  // La synchronisation distante ne bloque pas l'ouverture.
  chargerTousCourriersSupabase()
    .then((courriers) => {
      sauvegarderCacheCourriersSecurise(courriers);
    })
    .catch(console.error);
}


  let mesCourriersBibliotheque = allCourriers
    .filter((item) => {
      if (!item.traiteEtClasse) return false;

      if (currentUser.role === "collab") {
        return (
          item.emailOwner === currentUser.email ||
          item.matricule === currentUser.matricule ||
          item.nom === currentUser.nom + " " + currentUser.prenom
        );
      } else if (currentUser.role === "directeur") {
        let estSonCollaborateur =
          item.ecole === currentUser.ecole && item.role === "collab";
        let aEteTraiteParLui =
          item.historiqueTraitements &&
          item.historiqueTraitements.some((h) => h.role === "directeur");
        return estSonCollaborateur || aEteTraiteParLui;
      } else if (currentUser.role === "cp" || currentUser.role === "ccs") {
        let aEteTraiteParLui =
          item.historiqueTraitements &&
          item.historiqueTraitements.some((h) => h.role === currentUser.role);
        let memeCS = item.cs === currentUser.cs;
        return aEteTraiteParLui && memeCS;
      } else if (currentUser.role === "ddemp") {
        let aEteTraiteParLui =
          item.historiqueTraitements &&
          item.historiqueTraitements.some((h) => h.role === currentUser.role);
        let memeDept = item.dept === currentUser.dept;
        return aEteTraiteParLui && memeDept;
      } else if (currentUser.role === "ministere") {
        let aEteTraiteParLui =
          item.historiqueTraitements &&
          item.historiqueTraitements.some((h) => h.role === currentUser.role);
        return aEteTraiteParLui;
      } else {
        let aSigneOuPasse =
          item.signateursParPiece &&
          Object.values(item.signateursParPiece).some((arr) =>
            arr.some((s) => s.toLowerCase() === currentUser.role),
          );
        let estPasseParLa =
          item.historiqueTraitements &&
          item.historiqueTraitements.some((h) => h.role === currentUser.role);
        return aSigneOuPasse || estPasseParLa;
      }
    })
    .reverse();

  const container = document.getElementById("contenu-bibliotheque-plein-ecran");
  let html = `<h3 style="color:var(--bleu);margin-bottom:15px;border-bottom:2px solid var(--jaune);padding-bottom:5px;font-size:15px;">📚 Votre Bibliothèque des Dossiers Archivés</h3>`;

  if (mesCourriersBibliotheque.length === 0) {
    html +=
      '<p style="color:#64748b;font-size:13px;background:#f8fafc;padding:15px;border-radius:10px;border:1px solid #eee">Aucun document archivé dans votre Bibliothèque pour le moment.</p>';
  } else {
    if (currentUser.role === "ddemp") {
      let groupParCS = {};
      mesCourriersBibliotheque.forEach((p) => {
        let csNom = p.cs || "CS non spécifiée";
        if (!groupParCS[csNom]) groupParCS[csNom] = {};
        let ecoleNom = p.ecole || "École non spécifiée";
        if (!groupParCS[csNom][ecoleNom]) groupParCS[csNom][ecoleNom] = [];
        groupParCS[csNom][ecoleNom].push(p);
      });

      let csIdx = 0;
      for (let csNom in groupParCS) {
        let idCsDossier = `biblio-cs-${csIdx}`;
        html += `
     <div class="dossier-card" onclick="toggleDossierCollaborateur('${idCsDossier}')">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
       <div style="display:flex; align-items:center; gap:12px;">
        <span style="font-size:28px;">📋</span>
        <div>
         <b style="font-size:15px; color:var(--bleu);">Circonscription : ${csNom}</b><br>
         <small style="color:#64748b;">Cliquez pour afficher les écoles et pièces archivées</small>
        </div>
       </div>
       <button class="btn-small" style="background:var(--bleu)" onclick="event.stopPropagation(); toggleDossierCollaborateur('${idCsDossier}')">📂 Ouvrir / Réduire</button>
      </div>
      <div id="${idCsDossier}" style="display:none; margin-top:15px; border-top:1px solid #eee; padding-top:12px;" onclick="event.stopPropagation()">
    `;

        for (let ecoleNom in groupParCS[csNom]) {
          let piecesEco = groupParCS[csNom][ecoleNom];
          html += `<div style="margin-bottom:12px; background:#f8fafc; padding:12px; border-radius:10px; border:1px solid #e2e8f0;">`;
          html += `<h5 style="color:#1e3799; font-size:13px; font-weight:bold; margin-bottom:8px;">🏫 École / Entité : ${ecoleNom} (${piecesEco.length} pièces)</h5>`;

          piecesEco.forEach((p) => {
            let nomPieceFichier =
              p.nomsPieces || p.type || "Pièce administrative";
            html += `
       <div style="background:white; border:1px solid #ddd; padding:10px 12px; border-radius:8px; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
         <b style="color:var(--bleu); font-size:12px;">📄 ${nomPieceFichier}</b> — <small>Expéditeur : <b>${p.nom}</b></small><br>
         <small style="color:#64748b;">Archivé le : ${p.date}</small>
        </div>
        <button onclick="telechargerCourrierDirect('${p.date}', '${p.matricule}')" class="btn-small" style="background:var(--vert)">📥 Télécharger</button>
       </div>
      `;
          });
          html += `</div>`;
        }
        html += `</div></div>`;
        csIdx++;
      }
    } else if (currentUser.role === "ministere") {
      let groupParDept = {};
      mesCourriersBibliotheque.forEach((p) => {
        let deptNom = p.dept || "Département non spécifié";
        if (!groupParDept[deptNom]) groupParDept[deptNom] = {};
        let csNom = p.cs || "CS non spécifiée";
        if (!groupParDept[deptNom][csNom]) groupParDept[deptNom][csNom] = {};
        let ecoleNom = p.ecole || "École non spécifiée";
        if (!groupParDept[deptNom][csNom][ecoleNom])
          groupParDept[deptNom][csNom][ecoleNom] = [];
        groupParDept[deptNom][csNom][ecoleNom].push(p);
      });

      let deptIdx = 0;
      for (let deptNom in groupParDept) {
        let idDeptDossier = `biblio-dept-${deptIdx}`;
        html += `
     <div class="dossier-card" onclick="toggleDossierCollaborateur('${idDeptDossier}')" style="border:2px solid var(--jaune);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
       <div style="display:flex; align-items:center; gap:12px;">
        <span style="font-size:28px;">🏛️</span>
        <div>
         <b style="font-size:15px; color:var(--bleu);">Département : ${deptNom}</b><br>
         <small style="color:#64748b;">Cliquez pour ouvrir les circonscriptions et écoles</small>
        </div>
       </div>
       <button class="btn-small" style="background:var(--jaune); color:#1e293b;" onclick="event.stopPropagation(); toggleDossierCollaborateur('${idDeptDossier}')">📂 Ouvrir / Réduire</button>
      </div>
      <div id="${idDeptDossier}" style="display:none; margin-top:15px; border-top:1px solid #eee; padding-top:12px;" onclick="event.stopPropagation()">
    `;

        for (let csNom in groupParDept[deptNom]) {
          html += `<div style="margin-bottom:15px; background:#fffefb; padding:12px; border-radius:10px; border:1px solid #e2e8f0;">`;
          html += `<h4 style="color:#079992; font-size:14px; font-weight:bold; margin-bottom:8px;">📋 Circonscription : ${csNom}</h4>`;

          for (let ecoleNom in groupParDept[deptNom][csNom]) {
            let piecesEco = groupParDept[deptNom][csNom][ecoleNom];
            html += `<div style="margin-left:15px; margin-bottom:10px; background:white; padding:10px; border-radius:8px; border:1px solid #ddd;">`;
            html += `<h5 style="color:#1e3799; font-size:13px; font-weight:bold; margin-bottom:6px;">🏫 École / Entité : ${ecoleNom} (${piecesEco.length} pièces)</h5>`;

            piecesEco.forEach((p) => {
              let nomPieceFichier =
                p.nomsPieces || p.type || "Pièce administrative";
              html += `
        <div style="background:#f8fafc; border:1px solid #eee; padding:8px 12px; border-radius:6px; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
         <div>
          <b style="color:var(--bleu); font-size:12px;">📄 ${nomPieceFichier}</b> — <small>Expéditeur : <b>${p.nom}</b></small><br>
          <small style="color:#64748b;">Archivé le : ${p.date}</small>
         </div>
         <button onclick="telechargerCourrierDirect('${p.date}', '${p.matricule}')" class="btn-small" style="background:var(--vert)">📥 Télécharger</button>
        </div>
       `;
            });
            html += `</div>`;
          }
          html += `</div>`;
        }
        html += `</div></div>`;
        deptIdx++;
      }
    } else {
      let groupesParExpediteur = {};
      mesCourriersBibliotheque.forEach((p) => {
        let nomExp = p.nom || "Expéditeur inconnu";
        if (!groupesParExpediteur[nomExp]) groupesParExpediteur[nomExp] = [];
        groupesParExpediteur[nomExp].push(p);
      });

      let expIdx = 0;
      for (let nomExp in groupesParExpediteur) {
        let piecesExp = groupesParExpediteur[nomExp];
        let idDossierExp = `dossier-exp-${expIdx}`;

        html += `
     <div class="dossier-card" onclick="toggleDossierCollaborateur('${idDossierExp}')">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
       <div style="display:flex; align-items:center; gap:12px;">
        <span style="font-size:28px;">📁</span>
        <div>
         <b style="font-size:14px; color:var(--bleu);">dossier personnel : ${nomExp}</b><br>
         <small style="color:#64748b;">Cliquez pour ouvrir le dossier (${piecesExp.length} éléments)</small>
        </div>
       </div>
       <button class="btn-small" style="background:var(--bleu)" onclick="event.stopPropagation(); toggleDossierCollaborateur('${idDossierExp}')">📂 Ouvrir / Réduire</button>
      </div>

      <div id="${idDossierExp}" style="display:none; margin-top:15px; border-top:1px solid #eee; padding-top:12px;" onclick="event.stopPropagation()">
    `;

        piecesExp.forEach((p) => {
          let nomPieceFichier =
            p.nomsPieces || p.type || "Pièce administrative";
          html += `
      <div style="background:#f8fafc; border:1px solid #ddd; padding:10px 14px; border-radius:8px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
       <div>
        <b style="color:var(--bleu); font-size:13px;">📄 ${nomPieceFichier}</b><br>
        <small style="color:#64748b;">Archivé le : ${p.date}</small>
       </div>
       <button onclick="telechargerCourrierDirect('${p.date}', '${p.matricule}')" class="btn-small" style="background:var(--vert)">📥 Télécharger</button>
      </div>
     `;
        });

        html += `
      </div>
     </div>
    `;
        expIdx++;
      }
    }
  }

  container.innerHTML = html;
  allerPage("page-bibliotheque-plein-ecran");
}

async function validerInscription(inscriptionId) {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/inscriptions_roles?id=eq.${encodeURIComponent(inscriptionId)}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          Prefer: "return=representation",
        },
        body: JSON.stringify({ statut: "valide" }),
      },
    );
    if (!res.ok) throw new Error("Échec de la validation sur Supabase");
    const updatedRows = await res.json();
    if (Array.isArray(updatedRows) && updatedRows.length > 0) {
      let valides = JSON.parse(
        localStorage.getItem("utilisateurs_valides") || "[]",
      );
      valides.push(updatedRows[0]);
      localStorage.setItem("utilisateurs_valides", JSON.stringify(valides));
    }
    alert("✅ Inscription validée avec succès !");
    ouvrirBoiteCourriersPleinEcran();
  } catch (err) {
    console.error(err);
    alert("⚠️ Erreur lors de la validation de l'inscription dans Supabase.");
  }
}


function ouvrirListeEnseignantsCCS() {
  if (!currentUser || currentUser.role !== "ccs") return;

  const userCS = currentUser.cs || "CS LOKOSSA-2";
  const userDept = currentUser.dept || "MONO";

  document.getElementById("titre-modal-liste-enseignants").textContent =
    `📋 Liste des enseignants de la '${userCS}'`;

  let valides = JSON.parse(
    localStorage.getItem("utilisateurs_valides") || "[]",
  );
  const normaliser = (str) => (str || "").toLowerCase().replace(/[\s\-_]/g, "");

  let enseignantsCS = valides.filter((u) => {
    let memeCS = normaliser(u.cs) === normaliser(userCS);
    let memeDept = normaliser(u.dept) === normaliser(userDept);
    let estEnseignant = u.role === "collab" || u.role === "directeur";
    return memeCS && memeDept && estEnseignant;
  });

  const container = document.getElementById("contenu-liste-enseignants");

  if (enseignantsCS.length === 0) {
    container.innerHTML = `<p style="color:#64748b; font-size:13px; text-align:center; padding:20px 0;">Aucun enseignant inscrit et validé pour la <b>${userCS}</b> pour le moment.</p>`;
  } else {
    let htmlTable = `
   <p style="font-size:12px; color:#64748b; margin-bottom:12px;">Nombre total d'enseignants enregistrés : <b>${enseignantsCS.length}</b></p>
   <div style="overflow-x:auto;">
    <table style="width:100%; border-collapse:collapse; font-size:12px; text-align:left;">
     <thead>
      <tr style="background:var(--bleu); color:white;">
       <th style="padding:10px; border:1px solid #ccc;">N°</th>
       <th style="padding:10px; border:1px solid #ccc;">Matricule</th>
       <th style="padding:10px; border:1px solid #ccc;">Nom</th>
       <th style="padding:10px; border:1px solid #ccc;">Prénom</th>
       <th style="padding:10px; border:1px solid #ccc;">Rôle / Statut</th>
       <th style="padding:10px; border:1px solid #ccc;">Zone</th>
       <th style="padding:10px; border:1px solid #ccc;">École / Entité</th>
      </tr>
     </thead>
     <tbody>
  `;

    enseignantsCS.forEach((ens, i) => {
      let roleLibelle =
        ens.role === "directeur" ? "🏫 Directeur" : "👥 Enseignant Adjoint";
      htmlTable += `
    <tr style="background:${i % 2 === 0 ? "#ffffff" : "#f8fafc"};">
     <td style="padding:8px 10px; border:1px solid #eee;">${i + 1}</td>
     <td style="padding:8px 10px; border:1px solid #eee; font-weight:bold; color:var(--bleu);">${ens.matricule || "N/A"}</td>
     <td style="padding:8px 10px; border:1px solid #eee;">${ens.nom || ""}</td>
     <td style="padding:8px 10px; border:1px solid #eee;">${ens.prenom || ""}</td>
     <td style="padding:8px 10px; border:1px solid #eee;">${roleLibelle}</td>
     <td style="padding:8px 10px; border:1px solid #eee;">Zone ${ens.zone || "N/A"}</td>
     <td style="padding:8px 10px; border:1px solid #eee;">${ens.ecole || "N/A"}</td>
    </tr>
   `;
    });

    htmlTable += `
     </tbody>
    </table>
   </div>
  `;
    container.innerHTML = htmlTable;
  }

  document.getElementById("modal-liste-enseignants").classList.remove("hidden");
}

