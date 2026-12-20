# The Meaning Motive — themeaningmotive.org

The public source of themeaningmotive.org: the website of the Meaning Motive research
programme. Built in the open; the site never gets ahead of the deposits.

**Published record:** paper doi:10.5281/zenodo.21386302 · dataset (MMBP-1)
doi:10.5281/zenodo.21348087 · founding statement doi:10.5281/zenodo.21303219

Correspondence: info@themeaningmotive.org

## Architecture (20 December 2026)

Try it, Research, Evidence, Idea Lab, Policy and Library are the primary routes.
Press, Search and What’s changed have direct links. The /sitemap/ directory is
a static index. The Research Tree maps nine branches of the scientific programme.
The Commons and State of the Bridge remain at their original addresses.

Each page carries its navigation in HTML, including when scripts are off.
Keep shared .mmx-head and .mmx-foot markup consistent, with the current
location on the matching link. Shared styles live in assets/site.css. New sections
also use assets/features.css. nav.js enhances map controls, copy, dates and search.
The original standalone research instrument stays byte-identical. The self-contained
apprentice exercise is downloadable from /press/. Add public pages to /library/,
/sitemap/ and sitemap.xml together. Preserve original IDs and check the no-script path.

The 17 July design file is now unambiguously identified under research/records/.
See the dated corrections at /evidence/#corrections before using historical files.

## House rules

1. **URLs are permanent.** Existing pages keep their paths forever; new content gets new
   paths. Anchors on `/research/programme/` never redirect and never empty.
2. **The record is protected.** No evidence, result, correction or substantive public
   commitment is silently removed. Editorial copy may improve; the record may not vanish.
   Corrections are content: dated, owned, public, never deleted (`/evidence/#corrections`).
3. **The site never gets ahead of the deposits.** Frozen numbers are used exactly as
   deposited; the claim vocabulary and the canonical public lines live in
   `LANGUAGE_REGISTER.md`; technical terms and their boundary disciplines live in
   `TERMS_REGISTER.md`.
4. **Folder rule.** New folders are created via GitHub's "Create new file" path-typing
   method (`folder/index.html`), never by uploading loose files.
5. **Licensing is split.** The MM-1 Clause alone is CC0. Site text and figures are
   © 2026 Keiron Allen, CC BY 4.0. The paper and dataset carry the licences stated on their
   Zenodo records. Details at `/licence/`.
6. **Sponsorship firewall.** Karl Finance LLP sponsors the programme and buys no influence
   over scores, scenarios, results or wording. Governance at `/colophon/`.

## Deploying

GitHub Pages serves `main` at https://themeaningmotive.org (CNAME in repo root,
HTTPS enforced). Work lands on a feature branch and merges to `main` only after the
Definition of Done passes: all URLs resolve, no dead links, frozen numbers exact, tags
readable without colour, reduced-motion honoured, noscript fallback present, and the
claim boundary intact on every page that carries a number.

No tracking, no cookies, nothing recorded.
