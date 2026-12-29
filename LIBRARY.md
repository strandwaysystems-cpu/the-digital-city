# The Digital City — content plan and weekly routine

## How the pieces fit

| Piece | Job | Where |
|---|---|---|
| **TikTok, Instagram, X** | Get found. Short posts that tease each article. | @thedigitalcity · @buildyourdigitalcity · @bydigitalcity |
| **The Library** | The home base. Permanent articles that get found on Google. | buildyourdigitalcity.com/library |
| **The newspaper** (weekly email) | Bring people back. A short roundup in fixed sections. | Hostinger Reach |
| **Gumroad products** | Earn now. One product linked at the end of each article. | buildyourdigitalcity.gumroad.com |
| **Affiliate links** | Earn later. Added to tool articles once you're approved. | Inside Library articles |

Each social post points to a Library article. Each article links to your
social accounts, the newspaper signup and one product. Each newspaper issue
leads with the newest article.

## What goes in the Library

| Type | Examples | Notes |
|---|---|---|
| **Yearly guides** | "Affiliate Marketing in 2027", "Selling Digital Products in 2027" | Update every December with the new year in the title and URL |
| **Idea lists** | "7 Semi-Passive Online Business Ideas to Try" | Best for social: each idea can be its own short video |
| **Tools & platforms** | "Best Platforms to Sell Digital Products", "Kit vs Beehiiv vs MailerLite" | Where affiliate links go later. Only review tools you've actually used. |

## First five weeks

| Week of | Article | Type | Product at the end |
|---|---|---|---|
| Nov 30 | Affiliate Marketing in 2027: What's Changed and What Still Works | Yearly guide | District Selector Worksheet ($7) |
| Dec 7 | 7 Semi-Passive Online Business Ideas to Try in 2027 | Idea list | Owner vs. Renter Self-Assessment ($12) |
| Dec 14 | The Best Platforms to Sell Digital Products in 2027 | Tools | The 90-Day Digital Property Builder ($57) |
| Dec 21 | Hostinger Reach vs Kit vs Beehiiv vs MailerLite: Which Newsletter Platform to Use | Tools | The Digital City Prompt Kit ($19) |
| Dec 28 | Your Year-End Owner-or-Renter Audit | Yearly guide | Owner vs. Renter Self-Assessment ($12) |

You've used all three newsletter platforms across your brands, so the Dec 21
comparison can draw on real experience. That firsthand detail is what makes
tool reviews trustworthy, and it's what Google rewards.

## Weekly routine (about 5 hours)

| Day | Task | Time |
|---|---|---|
| Monday | Publish the week's Library article and send the issue in Reach (scheduled sending isn't on the current plan, so send it by hand) | 15 min |
| Tuesday | Write or edit next Monday's article, then the newspaper issue (`newsletter/issue-template.md`). In Reach, copy last week's campaign (or start from the "The Digital City Times - weekly issue" template), fill it in and send a test to yourself | 3 h |
| Wednesday | Make 3 short posts from the article and schedule them on TikTok, Instagram and X | 1.5 h |
| Friday | Weekly scorecard (below) | 30 min |

### Weekly scorecard

| Metric | Where to find it |
|---|---|
| New newspaper subscribers / total | Reach → Contacts (Claude can pull this) |
| Open rate and click rate | Reach → Campaigns (Claude can pull this) |
| Gumroad product views and sales | Gumroad → Analytics (Claude can pull this) |
| Library page views | Site analytics |
| Search impressions and clicks | Google Search Console → Performance |
| Followers on TikTok, Instagram, X | Each app |

Search traffic usually takes 2–3 months to show up for a new section. In the
first 8 weeks, watch subscriber growth and clicks on product links.

## The newsletter on Hostinger Reach

- **Signups:** every signup box on the site (homepage hero, homepage footer
  section, every Library page) is the Reach form "Website signup". It's
  embedded with Reach's script, so no API keys live on the website. Each
  subscriber gets the tag `form:Website signup`.
- **Sending:** from hello@buildyourdigitalcity.com. The domain is verified
  in Reach (SPF, DKIM and DMARC records are in place).
- **Template:** "The Digital City Times - weekly issue" in Reach, also kept in
  `newsletter/reach-template.html`. Issue #1 is waiting as a draft.
- **Plan limits (trial, until Nov 2027):** 100 subscribers and 200 emails a
  month. Weekly sends hit the monthly cap at about 50 subscribers, so plan to
  upgrade around then. Scheduled sending, automations (welcome emails),
  personalization and pop-up forms are not included.

## Publishing a Library article

1. Copy `content/library/_template.md` to `content/library/<slug>.md`.
   The file name becomes the URL: `affiliate-marketing-2027.md` →
   `/library/affiliate-marketing-2027`.
2. Fill in the fields at the top and write the article.
3. An article is live when `status: published` **and** its `date` has
   arrived. Set a future date to queue articles ahead of time.
4. Commit and push. Hostinger pulls the change. Articles are cached for
   5 minutes; restart the Node app if a change doesn't appear.
5. Optional: in Google Search Console, use **URL Inspection → Request
   indexing** on the new URL to speed up the first indexing.

The server turns articles into full HTML pages (not part of the React app)
so Google can read them. `/sitemap.xml` lists every live article
automatically, and `/robots.txt` points search engines to it.

## Affiliate links (later)

- Many tools you already use have affiliate or referral programs (for
  example Kit and Hostinger). Apply once a tool article is live and getting
  some traffic, since some programs review your site first.
- Any article with affiliate links needs a short disclosure near the top,
  e.g. *"Some links in this article are affiliate links. If you sign up
  through them I may earn a commission, at no extra cost to you."*

## Product ladder (Gumroad, as of 2026-12-19)

All nine products are published. Prices are in USD (switched from CAD on 2026-12-19; Gumroad shows buyers their own currency at checkout).

| Step | Product | Price |
|---|---|---|
| Entry | The Invisible Economy | Pay what you want (suggested $1) |
| Low-cost tools | The Digital City Quick Reference | $5 |
| | District Selector Worksheet | $7 |
| | Owner vs. Renter Self-Assessment | $12 |
| | The Digital City Prompt Kit | $19 |
| Core | The 90-Day Digital Property Builder | $57 |
| | Digital Asset Valuation Toolkit | $69 |
| | The Digital City E-book | $69 |
| Top | Portfolio OS Worksheet | $89 |

Aug 1 to Nov 27, 2026: 52 product page views in total, all "direct", and
0 sales. The catalog is not the bottleneck; traffic is.
