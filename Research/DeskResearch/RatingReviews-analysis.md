## Prompt used

Tool: Claude Code (Claude Opus 5.5).

```text
Create a new markdown file called "RatingReviews-analysis.md" with the analisys of ratings and reviews of the following app: Google Maps, Moovit, Citymapper, ATM Milano, Trenord, Treninoo. Include the ratings and reviews from Google Play (https://play.google.com/store/games?hl=it) and Apple Store (https://apps.apple.com/us/iphone/apps). For each app, write the overall rate and extract the keywords from reviews and write a general evaluation of the app from reviews, don't fabricate outcomes. Don't report screens, descrition or other information of each app. I need only the information from Ratings and reviews section.
```

---

# Ratings and reviews analysis

Ratings and written reviews of six apps a commuter around Milan can use: Google Maps, Moovit, Citymapper, ATM Milano, Trenord, Treninoo. Only the "Ratings and reviews" section of each store page is used.

## How the data were collected

- **Date:** 2026-10-14.
- **Stores:** Google Play, Italian store (`hl=it&gl=IT`), and App Store, Italian storefront (`apps.apple.com/it`). The Italian storefronts were used because the users of this project commute in Milan; ratings differ from country to country.
- **Overall rating:** the score, the number of ratings or reviews and the star split shown on each store page.
- **Reviews read:**
  - Google Play: the first 40 reviews in the store's default order ("most relevant"), the same list opened by "Vedi tutte le recensioni".
  - App Store: the 50 most recent reviews from the store's review list (Treninoo: 36, all those available).
  - 516 reviews in total.
- **Keywords and evaluation:** taken from reading those reviews. They describe the sample, not every review ever written.

## Limits

- **The samples are small and not random.** Google Play shows the "most relevant" reviews, which can be years old. The App Store list shows the most recent ones, so it reflects the current version.
- **The written reviews are much more negative than the overall scores**, especially on the App Store: Trenord has 4.3 overall but its 50 latest reviews average 1.5. The overall score counts every star rating given over the years, most of them without text; the written reviews are a smaller, more recent group.
- **Some App Store reviews of Google Maps are not about the app** (they review a bar, a shop, a restaurant). They were ignored for the keywords.
- **Treninoo has only 31 ratings on the App Store**, so its score there is fragile.

## Overall ratings

| App | Google Play (Italy) | App Store (Italy) |
|---|---|---|
| Google Maps | **3.8** — 19.6 M reviews | **4.6** — 518,467 ratings |
| Moovit | **3.2** — 1.53 M reviews | **4.5** — 49,287 ratings |
| Citymapper | **4.8** — 389 K reviews | **4.8** — 26,114 ratings |
| ATM Milano | **2.1** — 10.7 K reviews | **1.9** — 2,756 ratings |
| Trenord | **1.7** — 17.2 K reviews | **4.3** — 35,984 ratings |
| Treninoo | **3.2** — 354 reviews | **4.5** — 31 ratings |

Star split (5★ / 4★ / 3★ / 2★ / 1★), as shown in the stores:

| App | Google Play | App Store |
|---|---|---|
| Google Maps | 55% / 11% / 6% / 6% / 21% | 79% / 13% / 4% / 1% / 3% |
| Moovit | 44% / 8% / 5% / 7% / 36% | 78% / 13% / 2% / 2% / 6% |
| Citymapper | 84% / 11% / 2% / 1% / 1% | 88% / 9% / 2% / 0% / 1% |
| ATM Milano | 15% / 7% / 8% / 8% / 61% | 12% / 6% / 6% / 11% / 66% |
| Trenord | 11% / 4% / 4% / 8% / 73% | 65% / 17% / 7% / 2% / 9% |
| Treninoo | 40% / 11% / 10% / 4% / 34% | 77% / 10% / 3% / 0% / 10% |

Reviews read:

| App | Google Play sample | App Store sample |
|---|---|---|
| Google Maps | 40 reviews, 2024-03 → 2026-09, average 1.9 | 50 reviews, 2026-09 → 2026-10, average 2.1 |
| Moovit | 40 reviews, 2019-07 → 2026-09, average 1.3 | 50 reviews, 2026-09 → 2026-10, average 2.9 |
| Citymapper | 40 reviews, 2018-10 → 2026-09, average 3.8 | 50 reviews, 2026-04 → 2026-10, average 4.3 |
| ATM Milano | 40 reviews, 2023-04 → 2026-09, average 1.2 | 50 reviews, 2026-06 → 2026-10, average 1.4 |
| Trenord | 40 reviews, 2022-11 → 2026-09, average 1.2 | 50 reviews, 2026-06 → 2026-10, average 1.5 |
| Treninoo | 40 reviews, 2024-05 → 2026-09, average 3.7 | 36 reviews, 2024-01 → 2026-10, average 4.5 |

---

## Google Maps

**Overall rating:** 3.8 on Google Play, 4.6 on the App Store.

**Keywords**
- *navigazione*, *GPS*, *Android Auto*, *CarPlay* — driving navigation, the main subject of the reviews
- *percorsi sbagliati*, *strade a caso*, *ricalcola* — wrong or odd routes, route changed while driving
- *aggiornamento*, *peggiorata* — got worse after recent updates
- *lenta*, *si blocca*, *batteria* — slow, freezes, battery use
- *pubblicità*, *vetrina per esercizi commerciali* — advertising, shops and venues pushed on the map
- *volume basso* — voice guidance too quiet with AirPods or CarPlay
- *mezzi*, *corse cancellate*, *autobus che non arrivano* — public transport results that are out of date
- *indispensabile*, *utile* — indispensable, useful

**Evaluation from the reviews**
The reviews treat Google Maps mainly as a car navigator. Most complaints are about navigation that got worse: wrong or longer routes, routes changed while driving, GPS lost, the app freezing, low voice volume. Several reviewers date the decline to recent updates and dislike the commercial content and the new AI button.
On public transport the comments are few but negative. They mention services no longer running, cancelled trips shown as valid, buses that never arrive, and routes that "don't make any sense". One reviewer "missed the most important train" after being sent to the wrong place.
The positive reviews are short ("indispensabile", "ottimo come sempre"). The 4.6 on the App Store contrasts with an average of 2.1 in the 50 latest written reviews.

## Moovit

**Overall rating:** 3.2 on Google Play, 4.5 on the App Store.

**Keywords**
- *pubblicità*, *invasiva*, *a schermo intero*, *pop-up* — advertising, the dominant theme by far
- *perdo il bus*, *quando hai fretta* — the ads cost time and make users miss buses
- *Moovit+*, *abbonamento*, *paywall* — paid version; live position of vehicles now behind payment
- *posizione in tempo reale*, *autobus fantasma*, *orari sbagliati* — real-time position missing or wrong
- *biglietti*, *"qualcosa è andato storto"* — purchased tickets that cannot be activated
- *connessione internet assente* — false "no connection" errors
- *VoiceOver*, *non vedenti* — accessibility for blind users has got worse
- *precisa*, *utile*, *ottima* — precise, useful (short positive reviews)

**Evaluation from the reviews**
Advertising decides the opinion of Moovit. More than half of the Google Play reviews read complain about full-screen ads, often at the moment when the user needs to check a bus. Several reviewers say they missed a bus because of them. Many were long-time users who still call the app useful but "inutilizzabile" because of the ads.
The second theme is reliability of live data: buses shown as arriving that never come, timetables that differ from those at the stop, and live positions available only with the paid plan. One App Store reviewer asks it to "communicate better with ATM and Trenord".
On the App Store the latest reviews are split: about 40% give 5 stars with short praise for precise times, and about 45% give 1 star, mostly about ads.

## Citymapper

**Overall rating:** 4.8 on Google Play, 4.8 on the App Store.

**Keywords**
- *Londra*, *Parigi*, *Lisbona*, *New York*, *all'estero*, *vacanza* — used mostly when travelling
- *precisa*, *affidabile*, *orari accurati* — precise, reliable
- *intuitiva*, *semplice*, *chiara* — easy and clear
- *dove salire*, *uscita migliore* — tips on which carriage to board and which exit to take
- *intermodale*, *Uber*, *Bolt*, *car sharing*, *monopattini* — combines different modes
- *tempo reale non funziona più*, *orari non aggiornati* — real-time data missing in some areas (Start Romagna, Monza hinterland)
- *città mancanti* — missing cities (Palermo, Lake Como ferries)
- *navigazione dopo la partenza* — cannot start navigation once already on board

**Evaluation from the reviews**
Citymapper is the best-rated app of the six on both stores, and the written reviews confirm the score. Users praise precision, clarity and details such as where to board and which exit to use. Most of the praise comes from people using it as tourists in large foreign cities.
The negative reviews are about local data: real-time information missing or outdated in some Italian areas, a reviewer left waiting for a bus in the Monza hinterland, cities not covered, and routes that send people the wrong way.
One 4-star review describes the problem of this project: "Spesso mi è capitato di prendere il treno e dopo un po' scoprire di aver accumulato troppo ritardo per prendere la coincidenza e di voler quindi cercare un'alternativa […] non è possibile far capire all'app che si è già fisicamente su un treno già in viaggio" (Google Play, 2026-04-19).

## ATM Milano

**Overall rating:** 2.1 on Google Play, 1.9 on the App Store.

**Keywords**
- *aggiornamento*, *nuova versione*, *vecchia app* — the new version (end of 2024) is worse than the old one
- *preferiti*, *fermate preferite*, *tempi di attesa* — favourite stops and waiting times hard to reach
- *login*, *accesso*, *account*, *registrazione* — login and registration failures
- *tessera digitale*, *abbonamento*, *Apple Wallet* — digital pass slow or not loading; Wallet support long requested (one review of 2026-10-08 says it has just arrived)
- *tornelli*, *QR* — the pass or QR code not read at metro gates
- *lenta*, *caricamento infinito*, *crash* — slow, endless loading, crashes
- *offline*, *connessione in metro* — no access to the pass without signal underground
- *orari non veritieri*, *linee deviate* — wrong waiting times, diversions not shown
- *pagamento*, *Apple Pay*, *Google Pay* — payment errors and missing payment methods
- *assistenza* — support that does not solve the problem

**Evaluation from the reviews**
The reviews are almost all negative on both stores (88% one star in the Google Play sample, 80% in the App Store sample).
On Google Play the complaints concentrate on the redesign at the end of 2024. Favourite stops and their waiting times are no longer on the first screen, the app is slower, login breaks, and many users say "the old app worked". One user missed a tram because the app asked to log in again.
The recent App Store reviews move the focus to the digital pass: it loads slowly or not at all, gates do not read it, there is no offline mode underground, and Apple Wallet support was missing until, per one review, early October 2026. Some users had to buy a paper ticket despite having paid for a pass.
Waiting times are also called unreliable: "gli orari dei mezzi mostrati dall'app non corrispondono mai a quelli effettivi". The few positive reviews say it "works well" and appreciate real-time waiting times for surface lines.

## Trenord

**Overall rating:** 1.7 on Google Play, 4.3 on the App Store.

**Keywords**
- *aggiornamento*, *peggiorata* — the update of August–September 2026 made the app worse
- *infomobilità*, *tabellone*, *stazioni preferite* — departure board and favourite stations harder to reach, more taps
- *pendolare* — reviewers write as commuters and say the app is no longer made for them
- *tempo reale*, *aggiornamento in ritardo*, *risulta puntuale* — delays shown late or not at all
- *avvisi*, *notifiche* — notices hidden; notifications on late or cancelled trains arrive minutes late
- *login*, *errore di autenticazione*, *logout* — cannot log in, logged out repeatedly
- *biglietti*, *carnet*, *QR code*, *crash* — tickets and QR codes that do not open
- *Phone Pass*, *tornelli* — digital pass with too many steps, not read at ATM gates
- *pagamento*, *Apple Pay*, *PayPal*, *Satispay* — payment errors and missing methods
- *rimborso* — refund requests that cannot be completed

**Evaluation from the reviews**
The written reviews are strongly negative on both stores: 90% one star in the Google Play sample, 70% in the App Store sample. The 4.3 on the App Store is not reflected in the recent reviews (average 1.5).
Two problems dominate. First, the update of August–September 2026: commuters say the departure board of their favourite stations, which used to be one tap from the home screen, now takes three taps and a loading wheel. They also say notices are hidden and a train's delay is no longer linked to its notice.
Second, ticketing: login loops, crashes when opening "I miei biglietti", QR codes not working at gates, and payment errors.
On real-time information the reviewers say the app is behind reality: "Treno 10831 con 30 minuti di ritardo, per la app è puntuale"; notifications arrive "minuti dopo la pubblicazione"; "dopo l'orario schedulato le info spariscono così non sai se il treno accumula ritardo o è stato cancellato".
One review asks what this project asks: "Altre app ti dicono se ci sono coincidenze, se ci sono mezzi alternativi al treno in caso di problemi e soppressione" (App Store, 2026-06-17).
The few positive points: the platform shown in the app, the red strike notice on the home screen, the idea of the Phone Pass.

## Treninoo

**Overall rating:** 3.2 on Google Play, 4.5 on the App Store (31 ratings).

**Keywords**
- *Orario Treni*, *sostituta*, *orfani* — chosen as the replacement for the discontinued Orario Treni app
- *semplice*, *intuitiva*, *pulita*, *essenziale* — simple, clean
- *veloce*, *leggera* — fast, light
- *pendolare* — built for and used by commuters
- *Italo* — Italo trains missing from station and route search (later added, partly)
- *non funziona*, *treno non trovato*, *pagina vuota* — outage at the end of March 2026, again in early October 2026
- *sviluppatore gentile*, *suggerimenti* — a responsive developer who adds requested features
- *widget*, *notifiche*, *infomobilità* — requested: widget, notifications, service news
- *caratteri grandi*, *ipovedenti*, *contrasto* — large text appreciated; colour contrast criticised

**Evaluation from the reviews**
Treninoo is praised by commuters as the best replacement for Orario Treni: simple, fast, clean, without ads, "ciò che serve al pendolare che salta da un ritardo all'altro". Reviewers like the direct developer contact and see their suggestions added.
The low Google Play score comes mostly from an outage at the end of March 2026: searches returned no trains, and many 1-star reviews were written in those days. Several reviewers then raised their rating when it was fixed. A similar error appears in an App Store review of 2026-10-06.
Other limits named in the reviews: Italo trains missing in some views, two trains with the same number confused, delays not always updated ("se a Rogoredo ha 2 min di ritardo, non aggiorna mai il ritardo"). Several reviewers ask for notifications about delays and service news.

---

## Across the six apps

- **Two groups.** Citymapper and Treninoo are rated well in their written reviews; ATM Milano and Trenord, the two official operator apps, are rated badly on both stores. Google Maps and Moovit have high overall scores but negative recent reviews.
- **Updates that remove quick access are the main trigger of 1-star reviews** for ATM Milano (end of 2024) and Trenord (August–September 2026). In both cases commuters lost a one-tap view of their favourite stop or station.
- **Tickets and digital passes are the second big source of complaints** for the two operator apps: login, payments, QR codes and passes that fail at the gate.
- **Real-time data are doubted in every app that shows them**: delays shown late (Trenord), buses that never arrive (Moovit, Google Maps, Citymapper in some areas), waiting times that do not match reality (ATM Milano).
- **Notifications are asked for, not praised.** Treninoo users ask for them; Trenord users say they arrive late.
- **Two reviews describe the problem of this project directly**: the Citymapper review about a train too late for the connection, and the Trenord review asking for connections and alternatives when a train is cancelled.

## Sources

Google Play (Italy):
- [Google Maps](https://play.google.com/store/apps/details?id=com.google.android.apps.maps&hl=it&gl=IT)
- [Moovit](https://play.google.com/store/apps/details?id=com.tranzmate&hl=it&gl=IT)
- [Citymapper](https://play.google.com/store/apps/details?id=com.citymapper.app.release&hl=it&gl=IT)
- [ATM Milano Official App](https://play.google.com/store/apps/details?id=it.atm.appmobile&hl=it&gl=IT)
- [Trenord - Orari e Info Treni](https://play.google.com/store/apps/details?id=it.nordcom.app&hl=it&gl=IT)
- [Treninoo - Ritardi e binari](https://play.google.com/store/apps/details?id=it.samuelebesoli.treninoo&hl=it&gl=IT)

App Store (Italy):
- [Google Maps](https://apps.apple.com/it/app/id585027354?see-all=reviews)
- [Moovit](https://apps.apple.com/it/app/id498477945?see-all=reviews)
- [Citymapper](https://apps.apple.com/it/app/id469463298?see-all=reviews)
- [ATM Milano Official App](https://apps.apple.com/it/app/id415637297?see-all=reviews)
- [Trenord](https://apps.apple.com/it/app/id973483529?see-all=reviews)
- [Treninoo](https://apps.apple.com/it/app/id1574219058?see-all=reviews)
