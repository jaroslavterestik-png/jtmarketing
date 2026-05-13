import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const STAVY = [
  "K oslovení",
  "První zpráva",
  "Připomenutí",
  "Jednáme",
  "Hotovo - Spolupráce",
  "Nedopadlo",
] as const;

export type Stav = (typeof STAVY)[number];

export const influencers = sqliteTable("influencers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  datumOsloveni: text("datum_osloveni"),
  jmeno: text("jmeno"),
  kanal: text("kanal"),
  urlProfilu: text("url_profilu"),
  pocetSledujicich: integer("pocet_sledujicich"),
  email: text("email"),
  stav: text("stav").notNull().default("K oslovení"),
  typSpoluprace: text("typ_spoluprace"),
  kodKuponu: text("kod_kuponu"),
  utmKampan: text("utm_kampan"),
  datumPublikace: text("datum_publikace"),
  typObsahu: text("typ_obsahu"),
  naklady: real("naklady"),
  objednavky: integer("objednavky"),
  trzby: real("trzby"),
  prumernaObjednavka: real("prumerna_objednavka"),
  roi: real("roi"),
  poznamky: text("poznamky"),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`),
});

export type Influencer = typeof influencers.$inferSelect;
export type NewInfluencer = typeof influencers.$inferInsert;
