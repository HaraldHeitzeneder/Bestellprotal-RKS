import {
  type User, type Station, type CostCenter, type Category, type Product,
  type Bundle, type Order, type OrderItem, type ApprovalStep, type RecurringOrder,
  Role, OrderStatus, Priority, Unit, VehicleType, Frequency, ApprovalStepStatus,
} from "./types"

// ── Stations ──

export const stations: Station[] = [
  { id: "st-1", code: "RW-HRW", name: "Hauptrettungswache", address: "Berliner Str. 12, 45127 Essen", isActive: true },
  { id: "st-2", code: "RW-S", name: "Rettungswache Sued", address: "Alfredstr. 98, 45131 Essen", isActive: true },
  { id: "st-3", code: "RW-N", name: "Rettungswache Nord", address: "Altenessener Str. 45, 45326 Essen", isActive: true },
  { id: "st-4", code: "RW-O", name: "Rettungswache Ost", address: "Steeler Str. 201, 45138 Essen", isActive: true },
  { id: "st-5", code: "RW-W", name: "Rettungswache West", address: "Altendorfer Str. 78, 45143 Essen", isActive: true },
  { id: "st-6", code: "NW-BH", name: "Nebenwache Bergheim", address: "Bergheimer Str. 5, 45149 Essen", isActive: true },
]

// ── Cost Centers ──

export const costCenters: CostCenter[] = [
  { id: "cc-1", code: "2001", name: "RW Hauptwache - RTW 1", budgetTotal: 10000, budgetUsed: 5750, stationId: "st-1" },
  { id: "cc-2", code: "2002", name: "RW Hauptwache - RTW 2", budgetTotal: 10000, budgetUsed: 3200, stationId: "st-1" },
  { id: "cc-3", code: "2003", name: "RW Hauptwache - NEF 1", budgetTotal: 8000, budgetUsed: 6100, stationId: "st-1" },
  { id: "cc-4", code: "2010", name: "RW Sued - RTW 3", budgetTotal: 10000, budgetUsed: 4500, stationId: "st-2" },
  { id: "cc-5", code: "2011", name: "RW Sued - KTW 1", budgetTotal: 6000, budgetUsed: 2800, stationId: "st-2" },
  { id: "cc-6", code: "2020", name: "RW Nord - RTW 4", budgetTotal: 10000, budgetUsed: 7200, stationId: "st-3" },
  { id: "cc-7", code: "2021", name: "RW Nord - KTW 2", budgetTotal: 6000, budgetUsed: 1500, stationId: "st-3" },
  { id: "cc-8", code: "2030", name: "RW Ost - RTW 5", budgetTotal: 10000, budgetUsed: 5100, stationId: "st-4" },
  { id: "cc-9", code: "2040", name: "RW West - RTW 6", budgetTotal: 10000, budgetUsed: 8900, stationId: "st-5" },
  { id: "cc-10", code: "2041", name: "RW West - NEF 2", budgetTotal: 8000, budgetUsed: 3400, stationId: "st-5" },
  { id: "cc-11", code: "2050", name: "NW Bergheim - RTW 7", budgetTotal: 8000, budgetUsed: 2100, stationId: "st-6" },
  { id: "cc-12", code: "9000", name: "Verwaltung Allgemein", budgetTotal: 15000, budgetUsed: 4300, stationId: "st-1" },
]

// ── Users ──

export const users: User[] = [
  { id: "u-1", entraId: "entra-001", email: "t.schneider@rettung-essen.de", name: "Thomas Schneider", role: Role.ADMIN, stationId: "st-1", costCenterId: "cc-1" },
  { id: "u-2", entraId: "entra-002", email: "s.weber@rettung-essen.de", name: "Sarah Weber", role: Role.APPROVER, stationId: "st-1", costCenterId: "cc-1" },
  { id: "u-3", entraId: "entra-003", email: "m.braun@rettung-essen.de", name: "Michael Braun", role: Role.APPROVER, stationId: "st-2", costCenterId: "cc-4" },
  { id: "u-4", entraId: "entra-004", email: "l.hoffmann@rettung-essen.de", name: "Lisa Hoffmann", role: Role.REQUESTER, stationId: "st-1", costCenterId: "cc-1" },
  { id: "u-5", entraId: "entra-005", email: "j.krueger@rettung-essen.de", name: "Jan Krueger", role: Role.REQUESTER, stationId: "st-3", costCenterId: "cc-6" },
  { id: "u-6", entraId: "entra-006", email: "a.richter@rettung-essen.de", name: "Anna Richter", role: Role.VIEWER, stationId: "st-1", costCenterId: "cc-12" },
]

// ── Categories ──

export const categories: Category[] = [
  { id: "cat-1", name: "Verbandmaterial", slug: "verbandmaterial", description: "Mullbinden, Kompressen, Pflaster und Wundauflagen", icon: "Cross", parentId: null, sortOrder: 1 },
  { id: "cat-2", name: "Einmalhandschuhe", slug: "einmalhandschuhe", description: "Nitril-, Latex- und Vinylhandschuhe in allen Groessen", icon: "Hand", parentId: null, sortOrder: 2 },
  { id: "cat-3", name: "Desinfektionsmittel", slug: "desinfektionsmittel", description: "Haende- und Flaechendesinfektion", icon: "Droplets", parentId: null, sortOrder: 3 },
  { id: "cat-4", name: "Infusionszubehoer", slug: "infusionszubehoer", description: "Venenkatether, Infusionsloesungen und Zubehoer", icon: "Syringe", parentId: null, sortOrder: 4 },
  { id: "cat-5", name: "Atemwegsmanagement", slug: "atemwegsmanagement", description: "Beatmungsbeutel, Tuben und Absaugung", icon: "Wind", parentId: null, sortOrder: 5 },
  { id: "cat-6", name: "Diagnostik", slug: "diagnostik", description: "Stethoskope, Blutdruckmessgeraete und Monitoring", icon: "Activity", parentId: null, sortOrder: 6 },
  { id: "cat-7", name: "Immobilisation", slug: "immobilisation", description: "Schienen, Vakuummatratzen und Tragen", icon: "Shield", parentId: null, sortOrder: 7 },
  { id: "cat-8", name: "PSA / Schutzausruestung", slug: "psa-schutzausruestung", description: "Persoenliche Schutzausruestung und Einsatzbekleidung", icon: "HardHat", parentId: null, sortOrder: 8 },
  { id: "cat-9", name: "Herz-Kreislauf / Reanimation", slug: "herz-kreislauf-reanimation", description: "Defibrillatoren, EKG-Zubehoer und Reanimationshilfen", icon: "HeartPulse", parentId: null, sortOrder: 9 },
  { id: "cat-10", name: "Reinigung / Hygiene", slug: "reinigung-hygiene", description: "Reinigungsmittel, Abfallentsorgung und Hygieneartikel", icon: "Sparkles", parentId: null, sortOrder: 10 },
  { id: "cat-11", name: "Medikamente", slug: "medikamente", description: "Notfallmedikamente und Standardmedikation", icon: "Pill", parentId: null, sortOrder: 11 },
  { id: "cat-12", name: "Buero / Dokumentation", slug: "buero-dokumentation", description: "Formulare, Protokolle und Bueromaterial", icon: "FileText", parentId: null, sortOrder: 12 },
]

// ── Products (50+) ──

export const products: Product[] = [
  // Verbandmaterial (cat-1)
  { id: "p-1", sku: "VM-1001", name: "Verbandpaeckchen DIN mittel", description: "Steriles Verbandpaeckchen nach DIN 13151-M fuer die Erstversorgung von Wunden.", unitPrice: 1.20, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-1", imageUrl: "", isActive: true, supplierName: "Soehgen GmbH", articleNumberSupplier: "SOE-1001", stockStatus: "available" },
  { id: "p-2", sku: "VM-1002", name: "Verbandpaeckchen DIN gross", description: "Steriles Verbandpaeckchen nach DIN 13151-G fuer groessere Wundflaechen.", unitPrice: 1.60, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-1", imageUrl: "", isActive: true, supplierName: "Soehgen GmbH", articleNumberSupplier: "SOE-1002", stockStatus: "available" },
  { id: "p-3", sku: "VM-2001", name: "Mullkompresse steril 7,5x7,5cm", description: "Sterile Mullkompresse 8-fach, einzeln verpackt. Packung mit 100 Stueck.", unitPrice: 6.50, unit: Unit.PACKUNG, packSize: "100 Stk.", categoryId: "cat-1", imageUrl: "", isActive: true, supplierName: "Lohmann & Rauscher", articleNumberSupplier: "LR-2001", stockStatus: "available" },
  { id: "p-4", sku: "VM-2003", name: "Mullkompresse steril 10x10cm", description: "Sterile Mullkompresse 8-fach, 10x10cm, einzeln verpackt. Packung mit 100 Stueck.", unitPrice: 8.50, unit: Unit.PACKUNG, packSize: "100 Stk.", categoryId: "cat-1", imageUrl: "", isActive: true, supplierName: "Lohmann & Rauscher", articleNumberSupplier: "LR-2003", stockStatus: "available" },
  { id: "p-5", sku: "VM-3001", name: "Wundschnellverband 6cm x 5m", description: "Elastischer Wundschnellverband zum Zuschneiden. Hautfarben.", unitPrice: 3.80, unit: Unit.ROLLE, packSize: "1 Rolle", categoryId: "cat-1", imageUrl: "", isActive: true, supplierName: "Hartmann AG", articleNumberSupplier: "HA-3001", stockStatus: "available" },
  { id: "p-6", sku: "VM-4001", name: "Dreiecktuch DIN 13168", description: "Unsteriles Dreiecktuch nach DIN 13168 fuer Armtrageverband und Kopfverband.", unitPrice: 0.95, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-1", imageUrl: "", isActive: true, supplierName: "Soehgen GmbH", articleNumberSupplier: "SOE-4001", stockStatus: "available" },
  { id: "p-7", sku: "VM-5001", name: "Rettungsdecke gold/silber 210x160cm", description: "Aluminiumbeschichtete Rettungsdecke zum Waermeerhalt und Witterungsschutz.", unitPrice: 1.10, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-1", imageUrl: "", isActive: true, supplierName: "Soehgen GmbH", articleNumberSupplier: "SOE-5001", stockStatus: "available" },
  { id: "p-8", sku: "VM-6001", name: "Fixierbinde elastisch 8cm x 4m", description: "Elastische Fixierbinde fuer Verbaende.", unitPrice: 0.65, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-1", imageUrl: "", isActive: true, supplierName: "Hartmann AG", articleNumberSupplier: "HA-6001", stockStatus: "low" },

  // Einmalhandschuhe (cat-2)
  { id: "p-9", sku: "EH-1001", name: "Nitrilhandschuhe puderfrei Gr. S", description: "Latexfreie Nitril-Einmalhandschuhe, puderfrei, blau. Box mit 100 Stueck.", unitPrice: 6.95, unit: Unit.BOX, packSize: "100 Stk.", categoryId: "cat-2", imageUrl: "", isActive: true, supplierName: "Meditrade GmbH", articleNumberSupplier: "MT-NIT-S", stockStatus: "available" },
  { id: "p-10", sku: "EH-1002", name: "Nitrilhandschuhe puderfrei Gr. M", description: "Latexfreie Nitril-Einmalhandschuhe, puderfrei, blau. Box mit 100 Stueck.", unitPrice: 6.95, unit: Unit.BOX, packSize: "100 Stk.", categoryId: "cat-2", imageUrl: "", isActive: true, supplierName: "Meditrade GmbH", articleNumberSupplier: "MT-NIT-M", stockStatus: "available" },
  { id: "p-11", sku: "EH-1003", name: "Nitrilhandschuhe puderfrei Gr. L", description: "Latexfreie Nitril-Einmalhandschuhe, puderfrei, blau. Box mit 100 Stueck.", unitPrice: 6.95, unit: Unit.BOX, packSize: "100 Stk.", categoryId: "cat-2", imageUrl: "", isActive: true, supplierName: "Meditrade GmbH", articleNumberSupplier: "MT-NIT-L", stockStatus: "available" },
  { id: "p-12", sku: "EH-1004", name: "Nitrilhandschuhe puderfrei Gr. XL", description: "Latexfreie Nitril-Einmalhandschuhe, puderfrei, blau. Box mit 100 Stueck.", unitPrice: 6.95, unit: Unit.BOX, packSize: "100 Stk.", categoryId: "cat-2", imageUrl: "", isActive: true, supplierName: "Meditrade GmbH", articleNumberSupplier: "MT-NIT-XL", stockStatus: "low" },
  { id: "p-13", sku: "EH-2001", name: "Latexhandschuhe gepudert Gr. M", description: "Latex-Einmalhandschuhe, gepudert, natur. Box mit 100 Stueck.", unitPrice: 5.50, unit: Unit.BOX, packSize: "100 Stk.", categoryId: "cat-2", imageUrl: "", isActive: true, supplierName: "Meditrade GmbH", articleNumberSupplier: "MT-LAT-M", stockStatus: "available" },

  // Desinfektionsmittel (cat-3)
  { id: "p-14", sku: "DS-1001", name: "Sterillium classic pure 100ml", description: "Haendedesinfektionsmittel auf Ethanolbasis. Flasche fuer Kitteltasche.", unitPrice: 2.80, unit: Unit.FLASCHE, packSize: "100 ml", categoryId: "cat-3", imageUrl: "", isActive: true, supplierName: "Hartmann AG", articleNumberSupplier: "HA-STR-100", stockStatus: "available" },
  { id: "p-15", sku: "DS-1002", name: "Sterillium Haendedesinfektion 500ml", description: "Haendedesinfektionsmittel fuer die hygienische und chirurgische Haendedesinfektion.", unitPrice: 4.80, unit: Unit.FLASCHE, packSize: "500 ml", categoryId: "cat-3", imageUrl: "", isActive: true, supplierName: "Hartmann AG", articleNumberSupplier: "HA-STR-500", stockStatus: "available" },
  { id: "p-16", sku: "DS-2001", name: "Mikrobac forte Flaechendesinfektion 1L", description: "Aldehyd-freies Flaechendesinfektionsmittel fuer die Wischdesinfektion.", unitPrice: 8.90, unit: Unit.FLASCHE, packSize: "1 L", categoryId: "cat-3", imageUrl: "", isActive: true, supplierName: "Hartmann AG", articleNumberSupplier: "HA-MBF-1L", stockStatus: "available" },
  { id: "p-17", sku: "DS-3001", name: "Desinfektionstuecher Dose (100 Stk.)", description: "Getraenkte Desinfektionstuecher fuer Oberflaechen in der Spenderdose.", unitPrice: 5.40, unit: Unit.DOSE, packSize: "100 Stk.", categoryId: "cat-3", imageUrl: "", isActive: true, supplierName: "Schuelke & Mayr", articleNumberSupplier: "SM-DT-100", stockStatus: "available" },

  // Infusionszubehoer (cat-4)
  { id: "p-18", sku: "IF-3001", name: "Vasofix Safety Braunuele 18G gruen", description: "Sicherheitsvenenkatether 18G mit Nadelschutz. Packung mit 50 Stueck.", unitPrice: 42.00, unit: Unit.PACKUNG, packSize: "50 Stk.", categoryId: "cat-4", imageUrl: "", isActive: true, supplierName: "B. Braun Melsungen", articleNumberSupplier: "BB-VF18G", stockStatus: "available" },
  { id: "p-19", sku: "IF-3002", name: "Vasofix Safety Braunuele 20G rosa", description: "Sicherheitsvenenkatether 20G mit Nadelschutz. Packung mit 50 Stueck.", unitPrice: 42.00, unit: Unit.PACKUNG, packSize: "50 Stk.", categoryId: "cat-4", imageUrl: "", isActive: true, supplierName: "B. Braun Melsungen", articleNumberSupplier: "BB-VF20G", stockStatus: "available" },
  { id: "p-20", sku: "IF-4001", name: "NaCl 0,9% Infusionsloesung 500ml", description: "Isotone Kochsalzloesung zur intravenösen Infusion. Karton mit 10 Flaschen.", unitPrice: 18.50, unit: Unit.KARTON, packSize: "10x 500 ml", categoryId: "cat-4", imageUrl: "", isActive: true, supplierName: "Fresenius Kabi", articleNumberSupplier: "FK-NACL-500", stockStatus: "available" },
  { id: "p-21", sku: "IF-4002", name: "Ringer-Loesung 500ml", description: "Ringer-Infusionsloesung zur intravenösen Anwendung. Karton mit 10 Flaschen.", unitPrice: 19.80, unit: Unit.KARTON, packSize: "10x 500 ml", categoryId: "cat-4", imageUrl: "", isActive: true, supplierName: "Fresenius Kabi", articleNumberSupplier: "FK-RING-500", stockStatus: "low" },
  { id: "p-22", sku: "IF-5001", name: "Infusionsbesteck mit Rueckschlagventil", description: "Standard-Infusionsbesteck mit integriertem Rueckschlagventil.", unitPrice: 0.85, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-4", imageUrl: "", isActive: true, supplierName: "B. Braun Melsungen", articleNumberSupplier: "BB-INF-RSV", stockStatus: "available" },
  { id: "p-23", sku: "IF-5002", name: "Dreiwegehahn Discofix", description: "Dreiwegehahn mit Lipid-resistentem Gehaeuse.", unitPrice: 0.95, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-4", imageUrl: "", isActive: true, supplierName: "B. Braun Melsungen", articleNumberSupplier: "BB-DWH", stockStatus: "available" },

  // Atemwegsmanagement (cat-5)
  { id: "p-24", sku: "AW-1001", name: "Beatmungsbeutel Ambu Mark IV Erw.", description: "Einmal-Beatmungsbeutel fuer Erwachsene mit Reservoir und Maske.", unitPrice: 89.00, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-5", imageUrl: "", isActive: true, supplierName: "Ambu A/S", articleNumberSupplier: "AMBU-MK4-A", stockStatus: "available" },
  { id: "p-25", sku: "AW-1002", name: "Beatmungsbeutel Ambu Mark IV Kind", description: "Einmal-Beatmungsbeutel fuer Kinder mit Reservoir und Maske.", unitPrice: 92.00, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-5", imageUrl: "", isActive: true, supplierName: "Ambu A/S", articleNumberSupplier: "AMBU-MK4-K", stockStatus: "available" },
  { id: "p-26", sku: "AW-2001", name: "Guedel-Tubus Set (Gr. 1-5)", description: "Set mit 5 Guedel-Tuben in den Groessen 1 bis 5, farbcodiert.", unitPrice: 14.50, unit: Unit.PACKUNG, packSize: "5 Stk.", categoryId: "cat-5", imageUrl: "", isActive: true, supplierName: "Teleflex Medical", articleNumberSupplier: "TF-GD-SET", stockStatus: "available" },
  { id: "p-27", sku: "AW-2005", name: "Larynxtubus LTS-D Gr. 4", description: "Larynxtubus mit Drainagekanal, Groesse 4 fuer Erwachsene.", unitPrice: 28.50, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-5", imageUrl: "", isActive: true, supplierName: "VBM Medizintechnik", articleNumberSupplier: "VBM-LTS4", stockStatus: "available" },
  { id: "p-28", sku: "AW-3001", name: "Absaugkatheter CH 14", description: "Steriler Absaugkatheter CH 14, atraumatische Spitze.", unitPrice: 0.45, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-5", imageUrl: "", isActive: true, supplierName: "B. Braun Melsungen", articleNumberSupplier: "BB-ASK-14", stockStatus: "available" },
  { id: "p-29", sku: "AW-4001", name: "Sauerstoffmaske mit Reservoir Erw.", description: "High-Concentration Sauerstoffmaske mit Reservoirbeutel fuer Erwachsene.", unitPrice: 2.10, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-5", imageUrl: "", isActive: true, supplierName: "Intersurgical", articleNumberSupplier: "IS-O2-R", stockStatus: "available" },

  // Diagnostik (cat-6)
  { id: "p-30", sku: "DG-1001", name: "Pulsoximeter Fingersensor Erw.", description: "Clip-Pulsoximeter fuer Erwachsene mit Farbdisplay.", unitPrice: 45.00, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-6", imageUrl: "", isActive: true, supplierName: "Nonin Medical", articleNumberSupplier: "NM-PO-A", stockStatus: "available" },
  { id: "p-31", sku: "DG-2001", name: "Blutdruckmanschette Erw. (Einmal)", description: "Einmal-Blutdruckmanschette fuer Erwachsene, Umfang 25-35cm.", unitPrice: 2.90, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-6", imageUrl: "", isActive: true, supplierName: "Welch Allyn", articleNumberSupplier: "WA-BDM-A", stockStatus: "available" },
  { id: "p-32", sku: "DG-3001", name: "Blutzucker-Teststreifen (50 Stk.)", description: "Teststreifen fuer Blutzuckermessgeraet, 50 Stueck pro Dose.", unitPrice: 22.50, unit: Unit.DOSE, packSize: "50 Stk.", categoryId: "cat-6", imageUrl: "", isActive: true, supplierName: "Roche Diagnostics", articleNumberSupplier: "RD-BZ-50", stockStatus: "available" },
  { id: "p-33", sku: "DG-4001", name: "Penlight Diagnostikleuchte", description: "LED-Diagnostikleuchte mit Pupillenlineal.", unitPrice: 3.50, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-6", imageUrl: "", isActive: true, supplierName: "KaWe Medical", articleNumberSupplier: "KW-PEN", stockStatus: "available" },

  // Immobilisation (cat-7)
  { id: "p-34", sku: "IM-1001", name: "Stifneck Select HWS-Schiene", description: "Adjustierbare HWS-Immobilisationsschiene fuer alle Groessen.", unitPrice: 12.90, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-7", imageUrl: "", isActive: true, supplierName: "Laerdal Medical", articleNumberSupplier: "LM-STIF-S", stockStatus: "available" },
  { id: "p-35", sku: "IM-2001", name: "SAM Splint Universalschiene", description: "Formbare Aluminiumschiene fuer Extremitaetenverletzungen.", unitPrice: 8.90, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-7", imageUrl: "", isActive: true, supplierName: "SAM Medical", articleNumberSupplier: "SAM-SPL-U", stockStatus: "available" },
  { id: "p-36", sku: "IM-3001", name: "Beckenschlinge T-POD", description: "Beckenstabilisierungsgurt fuer Notfallversorgung.", unitPrice: 38.50, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-7", imageUrl: "", isActive: true, supplierName: "Pyng Medical", articleNumberSupplier: "PM-TPOD", stockStatus: "low" },

  // PSA / Schutzausruestung (cat-8) - inspired by shop.roteskreuz.at
  { id: "p-37", sku: "PSA-1001", name: "Rettungshose rot/gelb DIN EN 469", description: "Einsatzhose mit Reflexstreifen, rot/gelb, nach DIN EN 469. Fuer Rettungsdienst.", unitPrice: 189.00, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-8", imageUrl: "", isActive: true, supplierName: "S-Gard GmbH", articleNumberSupplier: "SG-RH-RG", stockStatus: "available" },
  { id: "p-38", sku: "PSA-1002", name: "Softshelljacke rot/gelb Rettungsdienst", description: "Wasserabweisende Softshell-Einsatzjacke, rot/gelb mit Reflexstreifen. Aufdruck RETTUNGSDIENST.", unitPrice: 149.00, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-8", imageUrl: "", isActive: true, supplierName: "S-Gard GmbH", articleNumberSupplier: "SG-SJ-RG", stockStatus: "available" },
  { id: "p-39", sku: "PSA-1003", name: "Fleeceweste dunkelblau Rettungsdienst", description: "Warme Fleeceweste in Dunkelblau mit Stickerei RETTUNGSDIENST.", unitPrice: 59.00, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-8", imageUrl: "", isActive: true, supplierName: "Goetze GmbH", articleNumberSupplier: "GO-FV-DB", stockStatus: "available" },
  { id: "p-40", sku: "PSA-2001", name: "Berufsschuhe HAIX Black Eagle Safety 52.1", description: "Sicherheitsschuhe S3 fuer den Rettungsdienst, leicht und atmungsaktiv.", unitPrice: 159.00, unit: Unit.PAAR, packSize: "1 Paar", categoryId: "cat-8", imageUrl: "", isActive: true, supplierName: "HAIX GmbH", articleNumberSupplier: "HX-BES521", stockStatus: "available" },
  { id: "p-41", sku: "PSA-3001", name: "Schutzbrille klar beschlagfrei", description: "Schutzbrille mit Antibeschlagbeschichtung fuer medizinische Taetigkeiten.", unitPrice: 4.50, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-8", imageUrl: "", isActive: true, supplierName: "Draeger Safety", articleNumberSupplier: "DR-SB-K", stockStatus: "available" },
  { id: "p-42", sku: "PSA-4001", name: "FFP2 Atemschutzmaske (20 Stk.)", description: "FFP2-Schutzmasken ohne Ventil, einzeln verpackt.", unitPrice: 12.90, unit: Unit.PACKUNG, packSize: "20 Stk.", categoryId: "cat-8", imageUrl: "", isActive: true, supplierName: "3M Deutschland", articleNumberSupplier: "3M-FFP2-20", stockStatus: "available" },

  // Herz-Kreislauf / Reanimation (cat-9)
  { id: "p-43", sku: "HK-1001", name: "EKG-Klebeelektroden Erw. (50 Stk.)", description: "Einmal-EKG-Elektroden fuer Erwachsene mit festem Gel.", unitPrice: 7.80, unit: Unit.PACKUNG, packSize: "50 Stk.", categoryId: "cat-9", imageUrl: "", isActive: true, supplierName: "GE Healthcare", articleNumberSupplier: "GE-EKG-50", stockStatus: "available" },
  { id: "p-44", sku: "HK-2001", name: "Defi-Elektroden Erw. (Physio-Control)", description: "Einmal-Defibrillationselektroden fuer Erwachsene, kompatibel mit LifePak.", unitPrice: 42.00, unit: Unit.PAAR, packSize: "1 Paar", categoryId: "cat-9", imageUrl: "", isActive: true, supplierName: "Stryker/Physio-Control", articleNumberSupplier: "PC-DEFI-A", stockStatus: "available" },
  { id: "p-45", sku: "HK-3001", name: "Reanimationsbrett", description: "Stabiles, leichtes Reanimationsbrett fuer CPR auf weichem Untergrund.", unitPrice: 65.00, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-9", imageUrl: "", isActive: true, supplierName: "Ferno-Washington", articleNumberSupplier: "FW-REAB", stockStatus: "available" },

  // Reinigung / Hygiene (cat-10)
  { id: "p-46", sku: "RE-1001", name: "Einmal-Bettlaken 210x80cm (10 Stk.)", description: "Saugstarkes Einmal-Bettlaken fuer die Trage.", unitPrice: 9.50, unit: Unit.PACKUNG, packSize: "10 Stk.", categoryId: "cat-10", imageUrl: "", isActive: true, supplierName: "Hartmann AG", articleNumberSupplier: "HA-EBL-10", stockStatus: "available" },
  { id: "p-47", sku: "RE-2001", name: "Kanueleabwurfbox 2L", description: "Durchstichsichere Kanueleabwurfbox fuer spitze und scharfe Abfaelle.", unitPrice: 1.95, unit: Unit.STUECK, packSize: "1 Stk.", categoryId: "cat-10", imageUrl: "", isActive: true, supplierName: "Meditrade GmbH", articleNumberSupplier: "MT-KAB-2L", stockStatus: "available" },
  { id: "p-48", sku: "RE-3001", name: "Abfallbeutel gelb 120L (25 Stk.)", description: "Gelbe Abfallbeutel fuer infektioesen Abfall.", unitPrice: 8.90, unit: Unit.PACKUNG, packSize: "25 Stk.", categoryId: "cat-10", imageUrl: "", isActive: true, supplierName: "Meditrade GmbH", articleNumberSupplier: "MT-ABG-25", stockStatus: "available" },
  { id: "p-49", sku: "RE-4001", name: "Einmalhandtuecher Falthandtuch (5000 Stk.)", description: "Einmal-Papierhandtuecher C-Falz fuer Spender.", unitPrice: 24.00, unit: Unit.KARTON, packSize: "5000 Stk.", categoryId: "cat-10", imageUrl: "", isActive: true, supplierName: "Tork/Essity", articleNumberSupplier: "TK-FH-5000", stockStatus: "available" },

  // Medikamente (cat-11)
  { id: "p-50", sku: "MD-1001", name: "Adrenalin 1mg/ml Ampulle (10 Stk.)", description: "Adrenalin (Epinephrin) 1:1000, Ampullen fuer Notfallmedikation.", unitPrice: 28.00, unit: Unit.PACKUNG, packSize: "10 Amp.", categoryId: "cat-11", imageUrl: "", isActive: true, supplierName: "Infectopharm", articleNumberSupplier: "IP-ADR-10", stockStatus: "available" },
  { id: "p-51", sku: "MD-2001", name: "Glucose 40% Tube 25g", description: "Glucose-Gel zur oralen Anwendung bei Hypoglykaemie.", unitPrice: 3.20, unit: Unit.STUECK, packSize: "25 g", categoryId: "cat-11", imageUrl: "", isActive: true, supplierName: "B. Braun Melsungen", articleNumberSupplier: "BB-GLU-40", stockStatus: "available" },
  { id: "p-52", sku: "MD-3001", name: "Salbutamol Dosieraerosol 200 Hub", description: "Salbutamol-Spray zur Notfall-Inhalation bei Bronchospasmus.", unitPrice: 5.80, unit: Unit.STUECK, packSize: "200 Hub", categoryId: "cat-11", imageUrl: "", isActive: true, supplierName: "ratiopharm", articleNumberSupplier: "RP-SAL-200", stockStatus: "available" },
  { id: "p-53", sku: "MD-4001", name: "Paracetamol 500mg Tabletten (20 Stk.)", description: "Paracetamol zur Schmerzlinderung und Fiebersenkung.", unitPrice: 1.90, unit: Unit.PACKUNG, packSize: "20 Stk.", categoryId: "cat-11", imageUrl: "", isActive: true, supplierName: "ratiopharm", articleNumberSupplier: "RP-PAR-20", stockStatus: "available" },

  // Buero / Dokumentation (cat-12)
  { id: "p-54", sku: "BD-1001", name: "DIVI-Notfallprotokoll Block (100 Stk.)", description: "DIVI-konforme Notfallprotokolle im Abreissblock.", unitPrice: 18.50, unit: Unit.PACKUNG, packSize: "100 Stk.", categoryId: "cat-12", imageUrl: "", isActive: true, supplierName: "Verlag Stumpf + Kossendey", articleNumberSupplier: "SK-DIVI-100", stockStatus: "available" },
  { id: "p-55", sku: "BD-2001", name: "Kugelschreiber blau (10 Stk.)", description: "Einmal-Kugelschreiber mit blauer Tinte fuer Dokumentation.", unitPrice: 2.50, unit: Unit.PACKUNG, packSize: "10 Stk.", categoryId: "cat-12", imageUrl: "", isActive: true, supplierName: "Staedtler", articleNumberSupplier: "ST-KS-10", stockStatus: "available" },
  { id: "p-56", sku: "BD-3001", name: "Patientenuebergabebogen Block (50 Stk.)", description: "Standardisierte Uebergabeboegen fuer die Klinikuebergabe.", unitPrice: 12.00, unit: Unit.PACKUNG, packSize: "50 Stk.", categoryId: "cat-12", imageUrl: "", isActive: true, supplierName: "Verlag Stumpf + Kossendey", articleNumberSupplier: "SK-PUB-50", stockStatus: "available" },
]

// ── Bundles ──

export const bundles: Bundle[] = [
  {
    id: "bun-1",
    name: "RTW Grundpaket",
    description: "Standard-Nachbeladung fuer einen Rettungswagen. Enthält die wichtigsten Verbrauchsmaterialien fuer den taeglichen Einsatz.",
    vehicleType: VehicleType.RTW,
    items: [
      { productId: "p-1", quantity: 10, isRequired: true },
      { productId: "p-4", quantity: 2, isRequired: true },
      { productId: "p-5", quantity: 3, isRequired: true },
      { productId: "p-6", quantity: 5, isRequired: true },
      { productId: "p-7", quantity: 10, isRequired: true },
      { productId: "p-8", quantity: 10, isRequired: true },
      { productId: "p-10", quantity: 3, isRequired: true },
      { productId: "p-11", quantity: 2, isRequired: true },
      { productId: "p-15", quantity: 2, isRequired: true },
      { productId: "p-17", quantity: 2, isRequired: true },
      { productId: "p-18", quantity: 1, isRequired: true },
      { productId: "p-19", quantity: 1, isRequired: true },
      { productId: "p-20", quantity: 1, isRequired: true },
      { productId: "p-22", quantity: 10, isRequired: true },
      { productId: "p-23", quantity: 5, isRequired: true },
      { productId: "p-26", quantity: 1, isRequired: false },
      { productId: "p-28", quantity: 10, isRequired: true },
      { productId: "p-29", quantity: 5, isRequired: true },
      { productId: "p-31", quantity: 5, isRequired: false },
      { productId: "p-34", quantity: 2, isRequired: true },
      { productId: "p-43", quantity: 1, isRequired: true },
      { productId: "p-46", quantity: 1, isRequired: true },
      { productId: "p-47", quantity: 2, isRequired: true },
      { productId: "p-54", quantity: 1, isRequired: false },
      { productId: "p-55", quantity: 1, isRequired: false },
    ],
  },
  {
    id: "bun-2",
    name: "NEF Notarzt-Paket",
    description: "Spezial-Nachbeladung fuer ein Notarzteinsatzfahrzeug mit erweiterten Medikamenten und Diagnostik.",
    vehicleType: VehicleType.NEF,
    items: [
      { productId: "p-10", quantity: 2, isRequired: true },
      { productId: "p-15", quantity: 1, isRequired: true },
      { productId: "p-18", quantity: 1, isRequired: true },
      { productId: "p-19", quantity: 1, isRequired: true },
      { productId: "p-20", quantity: 1, isRequired: true },
      { productId: "p-21", quantity: 1, isRequired: true },
      { productId: "p-24", quantity: 1, isRequired: false },
      { productId: "p-27", quantity: 2, isRequired: true },
      { productId: "p-30", quantity: 1, isRequired: false },
      { productId: "p-32", quantity: 1, isRequired: true },
      { productId: "p-44", quantity: 1, isRequired: true },
      { productId: "p-50", quantity: 1, isRequired: true },
      { productId: "p-51", quantity: 3, isRequired: true },
      { productId: "p-52", quantity: 1, isRequired: true },
      { productId: "p-53", quantity: 1, isRequired: false },
    ],
  },
  {
    id: "bun-3",
    name: "KTW Basis-Paket",
    description: "Grundausstattung fuer einen Krankentransportwagen.",
    vehicleType: VehicleType.KTW,
    items: [
      { productId: "p-1", quantity: 5, isRequired: true },
      { productId: "p-3", quantity: 1, isRequired: true },
      { productId: "p-10", quantity: 2, isRequired: true },
      { productId: "p-15", quantity: 1, isRequired: true },
      { productId: "p-17", quantity: 1, isRequired: true },
      { productId: "p-29", quantity: 3, isRequired: false },
      { productId: "p-46", quantity: 1, isRequired: true },
      { productId: "p-47", quantity: 1, isRequired: true },
      { productId: "p-54", quantity: 1, isRequired: false },
      { productId: "p-55", quantity: 1, isRequired: false },
    ],
  },
  {
    id: "bun-4",
    name: "Desinfektion Wochenpaket",
    description: "Woechentliche Hygiene-Nachbestellung fuer eine Rettungswache.",
    vehicleType: VehicleType.ALLGEMEIN,
    items: [
      { productId: "p-15", quantity: 6, isRequired: true },
      { productId: "p-16", quantity: 3, isRequired: true },
      { productId: "p-17", quantity: 4, isRequired: true },
      { productId: "p-49", quantity: 1, isRequired: false },
      { productId: "p-48", quantity: 2, isRequired: true },
    ],
  },
]

// ── Orders (15) ──

function makeOrderItems(itemDefs: { pId: string; qty: number }[]): OrderItem[] {
  return itemDefs.map((d, i) => {
    const product = products.find((p) => p.id === d.pId)!
    return {
      id: `oi-${Math.random().toString(36).slice(2, 8)}`,
      productId: d.pId,
      productName: product.name,
      productSku: product.sku,
      quantity: d.qty,
      unitPrice: product.unitPrice,
      totalPrice: product.unitPrice * d.qty,
    }
  })
}

const o1Items = makeOrderItems([
  { pId: "p-10", qty: 5 }, { pId: "p-15", qty: 4 }, { pId: "p-4", qty: 3 }, { pId: "p-18", qty: 1 },
])
const o2Items = makeOrderItems([
  { pId: "p-20", qty: 2 }, { pId: "p-21", qty: 2 }, { pId: "p-22", qty: 20 }, { pId: "p-23", qty: 10 },
])
const o3Items = makeOrderItems([
  { pId: "p-37", qty: 2 }, { pId: "p-38", qty: 2 }, { pId: "p-40", qty: 2 },
])
const o4Items = makeOrderItems([
  { pId: "p-15", qty: 6 }, { pId: "p-16", qty: 3 }, { pId: "p-17", qty: 4 },
])
const o5Items = makeOrderItems([
  { pId: "p-24", qty: 1 }, { pId: "p-27", qty: 3 }, { pId: "p-50", qty: 2 },
])
const o6Items = makeOrderItems([
  { pId: "p-1", qty: 20 }, { pId: "p-7", qty: 20 }, { pId: "p-10", qty: 5 },
])
const o7Items = makeOrderItems([
  { pId: "p-43", qty: 2 }, { pId: "p-44", qty: 2 }, { pId: "p-45", qty: 1 },
])
const o8Items = makeOrderItems([
  { pId: "p-9", qty: 3 }, { pId: "p-10", qty: 3 }, { pId: "p-11", qty: 3 }, { pId: "p-12", qty: 3 },
])
const o9Items = makeOrderItems([
  { pId: "p-34", qty: 5 }, { pId: "p-35", qty: 5 }, { pId: "p-36", qty: 2 },
])
const o10Items = makeOrderItems([
  { pId: "p-54", qty: 3 }, { pId: "p-55", qty: 5 }, { pId: "p-56", qty: 2 },
])
const o11Items = makeOrderItems([
  { pId: "p-42", qty: 10 }, { pId: "p-41", qty: 5 },
])
const o12Items = makeOrderItems([
  { pId: "p-46", qty: 3 }, { pId: "p-47", qty: 5 }, { pId: "p-48", qty: 2 }, { pId: "p-49", qty: 1 },
])
const o13Items = makeOrderItems([
  { pId: "p-30", qty: 2 }, { pId: "p-31", qty: 10 }, { pId: "p-32", qty: 3 }, { pId: "p-33", qty: 5 },
])
const o14Items = makeOrderItems([
  { pId: "p-14", qty: 20 }, { pId: "p-15", qty: 10 },
])
const o15Items = makeOrderItems([
  { pId: "p-50", qty: 1 }, { pId: "p-51", qty: 5 }, { pId: "p-52", qty: 2 }, { pId: "p-53", qty: 3 },
])

function sumItems(items: OrderItem[]) {
  return items.reduce((s, i) => s + i.totalPrice, 0)
}

export const orders: Order[] = [
  { id: "ord-1", orderNumber: "B-2026-0001", userId: "u-4", stationId: "st-1", costCenterId: "cc-1", status: OrderStatus.GELIEFERT, priority: Priority.STANDARD, items: o1Items, totalAmount: sumItems(o1Items), notes: "Routinebestellung RTW 1", createdAt: "2025-11-15T08:00:00Z", submittedAt: "2025-11-15T08:30:00Z", approvedAt: "2025-11-15T10:00:00Z", approvedBy: "u-2", deliveryDate: "2025-11-20" },
  { id: "ord-2", orderNumber: "B-2026-0002", userId: "u-4", stationId: "st-1", costCenterId: "cc-3", status: OrderStatus.GELIEFERT, priority: Priority.STANDARD, items: o2Items, totalAmount: sumItems(o2Items), createdAt: "2025-11-20T09:00:00Z", submittedAt: "2025-11-20T09:15:00Z", approvedAt: "2025-11-20T11:00:00Z", approvedBy: "u-2", deliveryDate: "2025-11-25" },
  { id: "ord-3", orderNumber: "B-2026-0003", userId: "u-5", stationId: "st-3", costCenterId: "cc-6", status: OrderStatus.GENEHMIGT, priority: Priority.STANDARD, items: o3Items, totalAmount: sumItems(o3Items), notes: "PSA-Nachbestellung fuer neue Mitarbeiter", createdAt: "2025-12-01T07:00:00Z", submittedAt: "2025-12-01T07:30:00Z", approvedAt: "2025-12-01T14:00:00Z", approvedBy: "u-1", deliveryDate: "2025-12-10" },
  { id: "ord-4", orderNumber: "B-2026-0004", userId: "u-4", stationId: "st-1", costCenterId: "cc-1", status: OrderStatus.GELIEFERT, priority: Priority.STANDARD, items: o4Items, totalAmount: sumItems(o4Items), createdAt: "2025-12-05T10:00:00Z", submittedAt: "2025-12-05T10:30:00Z", approvedAt: "2025-12-05T12:00:00Z", approvedBy: "u-2", deliveryDate: "2025-12-12" },
  { id: "ord-5", orderNumber: "B-2026-0005", userId: "u-5", stationId: "st-3", costCenterId: "cc-6", status: OrderStatus.ABGELEHNT, priority: Priority.DRINGEND, items: o5Items, totalAmount: sumItems(o5Items), notes: "Dringend: Beatmungsbeutel defekt", createdAt: "2025-12-10T16:00:00Z", submittedAt: "2025-12-10T16:05:00Z", deliveryDate: "2025-12-11" },
  { id: "ord-6", orderNumber: "B-2026-0006", userId: "u-4", stationId: "st-1", costCenterId: "cc-2", status: OrderStatus.GENEHMIGT, priority: Priority.STANDARD, items: o6Items, totalAmount: sumItems(o6Items), createdAt: "2025-12-15T08:00:00Z", submittedAt: "2025-12-15T08:20:00Z", approvedAt: "2025-12-15T09:30:00Z", approvedBy: "u-2", deliveryDate: "2025-12-20" },
  { id: "ord-7", orderNumber: "B-2026-0007", userId: "u-5", stationId: "st-3", costCenterId: "cc-6", status: OrderStatus.IN_BEARBEITUNG, priority: Priority.PRIORITAET, items: o7Items, totalAmount: sumItems(o7Items), notes: "Defi-Elektroden ablaufend", createdAt: "2026-01-05T07:00:00Z", submittedAt: "2026-01-05T07:15:00Z", approvedAt: "2026-01-05T08:00:00Z", approvedBy: "u-1", deliveryDate: "2026-01-08" },
  { id: "ord-8", orderNumber: "B-2026-0008", userId: "u-4", stationId: "st-1", costCenterId: "cc-1", status: OrderStatus.GENEHMIGUNG_AUSSTEHEND, priority: Priority.STANDARD, items: o8Items, totalAmount: sumItems(o8Items), notes: "Quartalsnachbestellung Handschuhe", createdAt: "2026-01-20T09:00:00Z", submittedAt: "2026-01-20T09:30:00Z" },
  { id: "ord-9", orderNumber: "B-2026-0009", userId: "u-5", stationId: "st-3", costCenterId: "cc-6", status: OrderStatus.GENEHMIGUNG_AUSSTEHEND, priority: Priority.PRIORITAET, items: o9Items, totalAmount: sumItems(o9Items), notes: "Immobilisation Nachbestellung", createdAt: "2026-01-22T11:00:00Z", submittedAt: "2026-01-22T11:30:00Z" },
  { id: "ord-10", orderNumber: "B-2026-0010", userId: "u-4", stationId: "st-1", costCenterId: "cc-12", status: OrderStatus.ENTWURF, priority: Priority.STANDARD, items: o10Items, totalAmount: sumItems(o10Items), notes: "Bueromaterial Q1 2026", createdAt: "2026-01-25T14:00:00Z" },
  { id: "ord-11", orderNumber: "B-2026-0011", userId: "u-5", stationId: "st-3", costCenterId: "cc-6", status: OrderStatus.GENEHMIGUNG_AUSSTEHEND, priority: Priority.STANDARD, items: o11Items, totalAmount: sumItems(o11Items), createdAt: "2026-01-28T08:00:00Z", submittedAt: "2026-01-28T08:15:00Z" },
  { id: "ord-12", orderNumber: "B-2026-0012", userId: "u-4", stationId: "st-1", costCenterId: "cc-1", status: OrderStatus.GELIEFERT, priority: Priority.STANDARD, items: o12Items, totalAmount: sumItems(o12Items), createdAt: "2025-12-20T09:00:00Z", submittedAt: "2025-12-20T09:30:00Z", approvedAt: "2025-12-20T10:00:00Z", approvedBy: "u-2", deliveryDate: "2025-12-27" },
  { id: "ord-13", orderNumber: "B-2026-0013", userId: "u-5", stationId: "st-3", costCenterId: "cc-6", status: OrderStatus.ABGELEHNT, priority: Priority.STANDARD, items: o13Items, totalAmount: sumItems(o13Items), notes: "Budget fuer Diagnostik aufgebraucht", createdAt: "2026-02-01T10:00:00Z", submittedAt: "2026-02-01T10:30:00Z" },
  { id: "ord-14", orderNumber: "B-2026-0014", userId: "u-4", stationId: "st-2", costCenterId: "cc-4", status: OrderStatus.GENEHMIGUNG_AUSSTEHEND, priority: Priority.DRINGEND, items: o14Items, totalAmount: sumItems(o14Items), notes: "Desinfektionsmittel dringend nachbestellen - Lagerbestand kritisch", createdAt: "2026-02-05T06:00:00Z", submittedAt: "2026-02-05T06:10:00Z" },
  { id: "ord-15", orderNumber: "B-2026-0015", userId: "u-5", stationId: "st-3", costCenterId: "cc-6", status: OrderStatus.ENTWURF, priority: Priority.STANDARD, items: o15Items, totalAmount: sumItems(o15Items), createdAt: "2026-02-10T13:00:00Z" },
]

// ── Approval Steps ──

export const approvalSteps: ApprovalStep[] = [
  // Rejected order ord-5
  { id: "as-1", orderId: "ord-5", stepOrder: 1, approverName: "Sarah Weber", approverRole: "Wachleiterin", status: ApprovalStepStatus.GENEHMIGT, comment: "Weitergeleitet an Leiter RD (Betrag ueber 100 EUR)", decidedAt: "2025-12-10T16:30:00Z" },
  { id: "as-2", orderId: "ord-5", stepOrder: 2, approverName: "Thomas Schneider", approverRole: "Leiter RD", status: ApprovalStepStatus.ABGELEHNT, comment: "Bitte ueber Regellieferanten bestellen, nicht ueber Sonderbestellung. Bestand in RW Sued noch ausreichend.", decidedAt: "2025-12-10T17:00:00Z" },
  // Rejected order ord-13
  { id: "as-3", orderId: "ord-13", stepOrder: 1, approverName: "Thomas Schneider", approverRole: "Leiter RD", status: ApprovalStepStatus.ABGELEHNT, comment: "Budget fuer Diagnostik bereits ausgeschoepft. Bitte im naechsten Quartal erneut einreichen.", decidedAt: "2026-02-01T14:00:00Z" },
  // Pending orders
  { id: "as-4", orderId: "ord-8", stepOrder: 1, approverName: "Sarah Weber", approverRole: "Wachleiterin", status: ApprovalStepStatus.AUSSTEHEND },
  { id: "as-5", orderId: "ord-9", stepOrder: 1, approverName: "Thomas Schneider", approverRole: "Leiter RD", status: ApprovalStepStatus.AUSSTEHEND },
  { id: "as-6", orderId: "ord-11", stepOrder: 1, approverName: "Thomas Schneider", approverRole: "Leiter RD", status: ApprovalStepStatus.AUSSTEHEND },
  { id: "as-7", orderId: "ord-14", stepOrder: 1, approverName: "Michael Braun", approverRole: "Wachleiter", status: ApprovalStepStatus.AUSSTEHEND },
]

// ── Recurring Orders ──

export const recurringOrders: RecurringOrder[] = [
  { id: "rec-1", name: "Desinfektion HRW Wochenbestellung", frequency: Frequency.WOECHENTLICH, templateItems: [{ productId: "p-15", quantity: 6 }, { productId: "p-16", quantity: 3 }, { productId: "p-17", quantity: 4 }], stationId: "st-1", costCenterId: "cc-1", isActive: true, nextRunDate: "2026-02-17" },
  { id: "rec-2", name: "Handschuhe HRW Monatsbestellung", frequency: Frequency.MONATLICH, templateItems: [{ productId: "p-9", quantity: 2 }, { productId: "p-10", quantity: 5 }, { productId: "p-11", quantity: 3 }, { productId: "p-12", quantity: 2 }], stationId: "st-1", costCenterId: "cc-1", isActive: true, nextRunDate: "2026-03-01" },
  { id: "rec-3", name: "RTW-Nachbeladung RW Nord", frequency: Frequency.ZWEIWOECHENTLICH, templateItems: [{ productId: "p-1", quantity: 10 }, { productId: "p-7", quantity: 10 }, { productId: "p-10", quantity: 2 }, { productId: "p-15", quantity: 2 }], stationId: "st-3", costCenterId: "cc-6", isActive: true, nextRunDate: "2026-02-24" },
  { id: "rec-4", name: "Bueromaterial Verwaltung", frequency: Frequency.MONATLICH, templateItems: [{ productId: "p-54", quantity: 2 }, { productId: "p-55", quantity: 3 }, { productId: "p-56", quantity: 1 }], stationId: "st-1", costCenterId: "cc-12", isActive: false, nextRunDate: "2026-03-01" },
]

// ── Helper functions ──

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}

export function getStationById(id: string): Station | undefined {
  return stations.find((s) => s.id === id)
}

export function getCostCenterById(id: string): CostCenter | undefined {
  return costCenters.find((c) => c.id === id)
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId)
}

export function getCostCentersByStation(stationId: string): CostCenter[] {
  return costCenters.filter((c) => c.stationId === stationId)
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  )
}

export function getBundleTotal(bundle: Bundle): number {
  return bundle.items.reduce((sum, item) => {
    const product = getProductById(item.productId)
    return sum + (product ? product.unitPrice * item.quantity : 0)
  }, 0)
}
