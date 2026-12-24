/*
  INHALTSVERZEICHNIS
  ==================
  Hier stehen alle Kapitel in der Reihenfolge, in der sie auf der Seite erscheinen.
  "themen" listet die Dateien im Ordner inhalte/<id>/ (ohne ".js"), in der gewünschten Reihenfolge.

  Neues Thema hinzufügen:
    1. Datei inhalte/_vorlage.js kopieren, z. B. nach inhalte/leid/mein-thema.js
    2. Den Dateinamen ("mein-thema") hier unten in die passende "themen"-Liste eintragen.
  Fertig. Seite neu laden.

  Themen gruppieren: eine Zeile "# Überschrift" in die "themen"-Liste schreiben.
  Alle Themen darunter erscheinen unter dieser Überschrift.
  Wird eine Gruppe groß, kann sie später ein eigenes Kapitel werden.

  Sammlung: zeigt Themen aus mehreren Kapiteln in eigener Reihenfolge, z. B. das Leben Jesu
  als Zeitleiste. Ein Thema gehört immer zu genau einem Kapitel und kann zusätzlich in einer
  Sammlung stehen. Dafür nur den Dateinamen in "themen" der Sammlung eintragen.

  Neues Kapitel: einen Block "Inhalt.kapitel({ ... })" kopieren, eine neue "id" vergeben,
  einen Ordner inhalte/<id>/ anlegen und dort die Themen-Dateien ablegen.
  "kurz" ist die Beschriftung oben in der Kopfleiste, "farbe" der kleine Farbakzent.
*/

// Bibelübersetzungen: Dateien in inhalte/bibel/. Die erste ist die Standard-Übersetzung,
// beim Zitat kann man live zwischen allen umschalten.
Inhalt.bibeln(["schlachter-1951", "elberfelder-1905", "luther-1912"]);

Inhalt.kapitel({
  id: "gott",
  farbe: "#484397",
  kurz: "Gott verstehen",
  titel: "Gott verstehen",
  einleitung: `Wer ist Gott, wie zeigt er sich, und wie passen seine Allmacht und unsere Freiheit zusammen? Hier geht es um die großen Fragen nach Gott und seinem Wort.`,
  themen: [
    "deus-absconditus",
    "praedestination",
    "schoepfung",
    "fuelle-der-zeit",
    "nathanael",
    "reihenfolge",
  ],
});

Inhalt.kapitel({
  id: "leid",
  farbe: "#00ABC3",
  kurz: "Leid & Zweifel",
  titel: "Leid und Zweifel",
  einleitung: `Der christliche Glaube muss sich gerade in den Krisen des Lebens bewähren. Hier geht es um Leid, unerhörte Gebete und Zweifel. Dabei zeigt sich: Gott weicht unseren Fragen nicht aus, sondern gibt uns Halt und Hoffnung inmitten einer zerbrochenen Welt.`,
  themen: [
    "theodizee",
    "leid-unschuldiger",
    "unerhoerte-gebete",
    "josef",
    "sturmstillung",
    "bartimaeus",
    "thomas",
    "fussspuren",
    "seidenteppich",
    "scheitern",
  ],
});

Inhalt.kapitel({
  id: "gnade",
  farbe: "#E22086",
  kurz: "Schuld & Gnade",
  titel: "Schuld und Gnade",
  einleitung: `Kein Mensch ist ohne Schuld, und kein Mensch ist für Gott verloren. Hier geht es darum, was Jesus für uns getan hat und wie Gottes Gnade ein Leben verändert.`,
  themen: [
    "kreuz",
    "zachaeus",
    "frau-am-brunnen",
    "kaputter-krug",
  ],
});

Inhalt.kapitel({
  id: "leben",
  farbe: "#3AA932",
  kurz: "Glauben leben",
  titel: "Glauben leben",
  einleitung: `Glaube zeigt sich nicht nur im Gottesdienst, sondern mitten im Alltag. Biblische Vorbilder und Bilder aus dem Leben zeigen, wie Vertrauen, Treue und Liebe konkret werden.`,
  themen: [
    "maria-und-marta",
    "reicher-kornbauer",
    "mose-dornbusch",
    "david-goliat",
    "daniel-loewengrube",
    "knopf-im-ohr",
    "zwei-woelfe",
    "wissen",
    "zentripetalkraft",
  ],
});

// Sammlungen: Themen aus verschiedenen Kapiteln in eigener Reihenfolge.
// "# Überschrift" teilt die Zeitleiste in Abschnitte.
Inhalt.sammlung({
  id: "leben-jesu",
  farbe: "#814697",
  kurz: "Leben Jesu",
  titel: "Das Leben Jesu",
  einleitung: `Alle Themen rund um Jesu Leben auf der Erde, in der Reihenfolge, in der sie geschehen sind, von seinem Kommen bis zur Begegnung mit Thomas nach der Auferstehung.`,
  themen: [
    "# Sein Kommen",
    "fuelle-der-zeit",
    "# Wirken und Begegnungen",
    "nathanael",
    "frau-am-brunnen",
    "sturmstillung",
    "maria-und-marta",
    "reicher-kornbauer",
    "bartimaeus",
    "zachaeus",
    "# Kreuz und Auferstehung",
    "kreuz",
    "thomas",
  ],
});
