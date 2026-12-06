# The Saturday Ledger — 5 December 2026 (Version 2)

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Auttzy/news-image-20261205-vb/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Auttzy/news-image-20261205-vb/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

A newspaper front page, drawn as a single image, summing up the world's news
of Saturday 5 December 2026. Version 2 of the Saturday Ledger, built after
Pin ordered a rebuild: the first version sat far from the paid zone, with a
record that had losses and draws. This version was rebuilt from a live study
of the top three entries — navy masthead, a numbers strip of 5-December-only
figures, taller drawn scenes, stat chips, confidence badges — and from a
third round of research that verified fourteen more 5 December stories.

## The image

`entry.png` is a 1024×1024 front page of a broadsheet called "The Saturday
Ledger", dated Saturday 5 December 2026. **Thirty-four stories from that
one day** share the page, across eight regions: three large illustrated
leads, ten rich mediums, a numbers strip, a UTC timeline, a region bar, a
world map with numbered pins, an "Also today" list of 21 further stories,
and a DATE CHECK footer naming the big stories deliberately left out
because they are not 5 December.

- **Lead** — Russia's night of fire over Ukraine: 12 killed across
  Ukraine (Kyiv 2 dead, 17 hurt; Zaporizhzhia 4; Balabyne 2; Kharkiv 2;
  Rivne 1; Izium 1). 123 drones and 25 cruise missiles; air defences
  downed all 25 cruise missiles.
- **Lead** — Hasan executed by firing squad. Nidal Hasan, 56, is executed
  at Fort Hood, pronounced dead at 1:17 p.m. CT. A 14-soldier squad, 4 live
  rounds; 55 victims and family watched. First US military execution
  since 1961, and the first by firing squad since World War II.
- **Lead** — Reko Diq siege ends in blood. Pakistan's SSG ends the siege
  at Barrick's Reko Diq mine: gunmen executed 8 hostages — 1 Australian,
  2 South Africans, 5 Pakistanis — before all 7 attackers were killed.
  One soldier died; 1,000+ workers were evacuated.

Mediums: Gaza storms flood 12 displacement camps · Gambia votes with
marbles (1.14m voters, 7 candidates) · Tianwen-2 brings home the first
asteroid samples · Chelsea rout Liverpool 3–0 · Machado's convoy attacked
en route to Guanare · 24th Doha Forum opens · SpiceJet stops flying
5–10 Dec · Greece's tax portal goes dark for ~3 hours · Kunar rockslide
kills 3 · 1,000+ march in Rome.

Every story is a verified 5 December story. The DATE CHECK footer names
what was left out on purpose: the Fujian tunnel fire started Fri 4 Dec
23:50 (only the toll of 26 was confirmed Saturday). The Papua toll of 62,
the AI rout, Bolton's sentence, the US jobs report, the ICE shooting in
San Antonio and the IRGC "5 tankers exploded" claim are all 4 Dec.
Sydney's 40°C was Friday. Vance's Gulf meeting was Thu 3 Dec; the BAAJA
bill's House vote was Tue 1 Dec, Trump signing Thu 3 Dec. McIntosh's
400 IM record was Fri 4 Dec. Serbia's announcement was made Friday and
Brazil's court votes were Friday — both reported Saturday. The Gambia
result is due Sunday, not Saturday. No 5 Dec market close exists —
markets were shut; Bitcoin $41,400 is Saturday 13:05 UTC.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` into the
directory named by `MAKEFUN_OUTPUT_DIR`, checking before and after the copy
that the file is a complete 1024×1024 PNG with the right magic bytes and a
whole IEND trailer, and that the copy is byte-identical to the source. The
source path is resolved from the script's own location, not from the
process working directory.

## Entry

- Competition: [news-image-20261205](https://make.fun/bounty/news-image-20261205)
- Account: @seandainya
- Repository: `news-image-20261205-vb`
