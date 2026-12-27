# Company and product content map

The company website is being built first. BUILD.Store routes remain available until the company destinations have been reviewed, deployed and verified. A separate cleanup PR can then link each old URL to the new page and add redirects for approved moves.

| BUILD.Store route | Future Modern destination | Rollout |
| --- | --- | --- |
| `/about` | `https://afuturemodern.com/about` and the existing homepage | Compare unique material and FAQ before choosing a redirect. Do not remove content without a matching destination. |
| `/team` | `https://afuturemodern.com/about` introduces selected people; `/team` remains the live roster | Keep the members-only roster, filters, permissions and profile links on BUILD.Store. |
| `/partners` | `https://afuturemodern.com/about` explains the network and links to the product list | Keep the live product partner and affiliate listing on BUILD.Store. Service partners are not this public list. |
| `/portfolio` | `https://afuturemodern.com/work` contains the landing site's selected work; it also links to the live member portfolio | Keep the live listing, filters, publication checks, contributor credits and profile and external links. The collections are not interchangeable. |
| `/case-studies` | `https://afuturemodern.com/work` links to the case-study index | Keep the live index and client-consent publication process until a matching company-side destination is available. |
| `/case-studies/[id]` | No equivalent company detail route yet | Keep each URL and its published content, attribution and visibility rules. Map each published ID to a verified matching destination before any move. |
| `/governance` | `https://afuturemodern.com/governance` | The page carries the existing framework, diagram, FAQ and section IDs. Once the destination is deployed and verified, a separate BUILD.Store PR can redirect the old URL and preserve its anchors and query strings. Formal policies and admin tools remain on BUILD.Store. |
| `/articles` | Paragraph remains the article source | Keep the existing directory and article links. |
| `/glossary`, `/community`, `/jobs`, `/contracts`, `/u/[handle]`, `/store` | Product surfaces remain on BUILD.Store | Preserve routes and behavior. |

## Comparison and rollout

On 27 December 2026 the public case-study index displayed no published cases. The public portfolio displayed two entries, with contributor attribution and links, while the landing page contained a separate static selection of 16 works. This is a public-page observation, not a database inventory; both collections can change.

The governance text, diagram and glossary definitions are a snapshot of BUILD.Store main at `fe575c6`. Compare them with the live page again before redirecting, so later policy edits are not lost. The glossary remains on BUILD.Store and the company page's structured data points to its canonical terms.

Before moving any live record, compare the then-current published rows, approved copy, client consent, contributor attribution, external links and visibility with the proposed destination. Verify every detail URL individually. Preserve query parameters, relevant anchors, metadata, sitemap entries and canonical URLs. Do not redirect a detail page to an unrelated or generic destination. This change does not move or remove product records.
