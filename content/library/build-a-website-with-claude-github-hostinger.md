---
title: How to Build a Website with Claude, GitHub and Hostinger
seo_title: How to Build a Website with Claude, GitHub and Hostinger
description: Build a website with Claude that you fully own: plan in Claude, build with Claude Code, store it on GitHub and auto-deploy to Hostinger.
district: intelligent-autonomous
date: 2026-11-28
status: published
product_name: The 90-Day Digital Property Builder
product_url: https://buildyourdigitalcity.gumroad.com/l/90-day-builder
---

> **Disclosure:** this article contains a referral link to Hostinger. If you sign up through it, I may earn a commission at no extra cost to you. I only recommend tools I use to run my own sites.

If you searched "build a website with Claude," most of what you found probably ended with the same pitch: connect Claude to a website builder, describe your site, and let the platform host it. That works, and it's fast. But the site you get lives inside someone else's system. You can't move the code, you pay whatever the platform charges next year, and the moment you want something the builder doesn't support, you're stuck.

There's another way to build a website with Claude, and it's the one I use to run a portfolio of live sites: a travel guide network across seven destinations and a software review site. Claude plans the site and writes the instructions. Claude Code writes the actual files. GitHub stores every version of those files. Hostinger serves them to the world, and redeploys automatically every time something changes.

The result is a website you own outright. The code is yours, it's portable to any host, and you update it by describing changes in plain English rather than editing HTML by hand. In Digital City terms, it's the difference between renting a storefront and owning the building.

Below is the full workflow: the setup, the four steps, how to run more than one site this way, and the mistakes that cost me time.

## Why build a website with Claude instead of a website builder

Website builders with Claude integrations, such as Wix and B12, solve a real problem: they remove hosting from the equation. You describe the site, and the platform handles everything else. For a one-off site you never plan to grow, that's a reasonable trade.

The trade is ownership. A builder stores your site in its own format on its own servers. You can't take the code to another host, you can't hand a buyer a clean repository if you ever sell the site, and your costs are set by the platform rather than by you.

The stack in this guide works differently. Every page is a plain file in a GitHub repository you control. Hostinger is just the place those files are served from. If Hostinger raised its prices tomorrow, you could point the same repository at a different host in an afternoon.

This matters most if you think of websites as assets rather than projects. An asset compounds: it ranks, it earns affiliate commissions, it sells products, and it can eventually be sold. Assets built on rented infrastructure are worth less because the next owner inherits the same dependency. A site that is just a folder of files on GitHub is the cleanest thing you can hand a buyer.

There's a practical benefit too. Because every change is a commit in GitHub, you get a complete history of the site. If an update breaks something, you roll back to the previous version instead of trying to remember what you changed.

## The four roles: who does what

The workflow only clicks once you see that each tool has one job.

**Claude is the brain.** All the thinking happens here: what the site is for, which pages it needs, how it makes money, what the copy says, and what should change next. Claude's output is usually not code. It's a clear, specific set of instructions.

**Claude Code is the hands.** Claude Code is Anthropic's coding tool. It works directly on the files in your GitHub repository. You paste in the instructions Claude wrote, and Claude Code creates or edits the pages, commits the changes and pushes them to GitHub.

**GitHub is the memory.** The repository is the single source of truth for the site. Every file, every version, every change, with a record of when it happened.

**Hostinger is the storefront.** Hostinger watches the repository. When new changes land on the main branch, it pulls them and publishes the updated site automatically.

Keeping the brain and the hands separate is the most important habit in this workflow. When you ask one tool to plan and build in the same breath, you get rushed decisions baked into code. When Claude does the planning and hands Claude Code a precise brief, the build is faster and the output is closer to what you wanted on the first try.

## What you need before you start

You need three accounts and a domain.

**A paid Claude plan.** Claude Code isn't part of the free plan. It requires a Pro, Max, Team or Enterprise plan, or a Claude Console account with pay-as-you-go credits. Check Anthropic's current plans at [claude.com/pricing](https://claude.com/pricing) before you sign up.

**A GitHub account.** Free accounts are enough. Private repositories are fine; Hostinger can deploy from them.

**A Hostinger hosting plan.** A standard web hosting plan handles static HTML sites, which is what this workflow produces by default. If you plan to build web apps with Node.js, Hostinger also offers plans built for that. Get Hostinger here: <a href="https://www.hostinger.com?REFERRALCODE=COFCITYBOU3U" rel="sponsored noopener" target="_blank">Hostinger</a>

**A domain.** Many Hostinger plans include a free domain for the first year. If you already own a domain elsewhere, you can point it at Hostinger instead.

You don't need to know how to code. You do need to be able to read a site in your browser and say clearly what's wrong with it. That's the whole skill.

## Step 1: Plan the website in Claude

Start in a normal Claude conversation, not in Claude Code. The goal of this step is a site brief, and then a build prompt written from that brief.

A good brief answers five questions:

1. **What is the site for?** One sentence. "A travel guide to Riga that earns from hotel and tour bookings" is a brief. "A travel site" is not.
2. **Who is it for, and what did they search for?** This shapes every page. Someone searching "things to do in Kotor" wants a different page from someone searching "Kotor cruise port day trip."
3. **How does it make money?** Affiliate links, a digital product, lead capture, ads. Decide this before the build, because it determines where links, buttons and forms go.
4. **Which pages does it need at launch?** Homepage, three to six core content pages, an about page, a contact page, a privacy policy and terms. Keep the launch set small.
5. **What should it look like?** Colors, fonts, mood, two or three reference sites you like.

Once the brief is settled, ask Claude to turn it into a build prompt for Claude Code. The build prompt should list every file to create, what goes on each page, the design rules, and the affiliate or product links with their real URLs.

That last part matters more than it seems. If the build prompt says "add affiliate links here" without the actual links, the site will go live with placeholders. I've had that happen. Give Claude Code finished inputs, not reminders.

## Step 2: Build it with Claude Code into a GitHub repository

Create a new, empty repository on GitHub and name it after the site. Then open Claude Code, connect it to the repository, and paste in the build prompt from Step 1.

Claude Code will create the files, usually an `index.html` homepage, one HTML file per page, a stylesheet, and any images or scripts the design needs. When it's finished, it commits the files and pushes them to the repository's main branch.

Before you connect hosting, review what was built. Hostinger's own guide to deploying Claude Code projects recommends checking the code for leftover files and exposed keys, and previewing every page before going live. Both are worth doing on the first build.

Three things to check:

* **Every page opens and every link goes somewhere real.** Click through the navigation, the footer and every button.
* **No secrets in the code.** API keys, passwords and private tokens should never be in the repository, even a private one.
* **No placeholder text.** Search the files for "lorem," "TODO," "example.com" and "#" links.

If anything is wrong, don't fix it by hand. Write the correction down in plain English, give it back to Claude Code, and let it commit the fix. That keeps every change in the repository's history.

## Step 3: Deploy from GitHub to Hostinger

This is the step that turns a folder of files into a live website, and Hostinger has made it simpler than most hosts.

In Hostinger's dashboard (hPanel):

1. Open your website's dashboard and go to **Advanced → Git**.
2. Click **Continue with GitHub** and sign in to connect your GitHub account.
3. When GitHub asks, install and authorize the Hostinger extension on your account or on the specific repository.
4. Select the repository for this site and confirm the deployment settings.
5. Leave auto-deployment on.

With auto-deployment on, any change merged into your deployment branch triggers a new deployment automatically. There's also a Redeploy button if you ever want to force a fresh pull. Because the connection uses GitHub sign-in rather than SSH keys, there's nothing technical to configure.

Point your domain at Hostinger if it isn't already, wait for the SSL certificate to activate, and open the domain in your browser. You should see the site Claude Code built.

From now on, the deployment step is invisible. Claude Code pushes to GitHub, and Hostinger publishes. You never upload a file.

## Step 4: Update the site by prompt, not by hand

Building the site is the easy part. The real advantage of this workflow shows up over the following months, when the site needs new pages, fixed links, updated prices and better copy.

Every update follows the same loop:

1. **Decide the change in Claude.** Look at the live site, your analytics or your search data, and work out what should change and why.
2. **Have Claude write it as a numbered change list.** Specific, file by file, with exact text and exact links.
3. **Paste the list into Claude Code.** It already knows the repository and where to push. It makes the changes, commits and pushes.
4. **Hostinger redeploys automatically.** Refresh the live site and check.

Here's the shape of a real change list I used on my software review site, which deploys from GitHub to Hostinger:

```
Make these three changes to the site:

1. Update the nav on every .html file. Remove "Best Tools".
   Keep and reorder to: Reviews, Compare Tools, GDPR Guide,
   GDPR vs CCPA, About.

2. Create /reviews.html, a page listing four review cards,
   each linking to its review page. Match the existing site style.

3. Fix the homepage cards. Update three links from # to their
   review pages, and remove the "coming soon" text from those cards.
```

Notice what's not in it: no explanation of the hosting, no reminder of the repository, no request for opinions. Claude Code already has that context. A short, exact list gets done in one pass.

This loop is why the workflow suits someone running sites on limited time. Your effort goes into deciding what to change. Writing and publishing the change takes minutes.

## Running more than one site this way

The workflow scales better than any website builder I've used, because every site has the same structure: a repository, a connection to Hostinger, and a change list when something needs to happen.

I run seven travel guide sites from the same Claude Code environment. That means a change that applies to every site can happen in one session instead of seven. When I gave all seven sites a shared logo identity, with a landmark emblem and serif wordmark in each site's own colors, it was one brief and one session rather than a week of manual uploads.

Three habits make a multi-site portfolio manageable:

### Keep one brief per site

Each site's purpose, audience, revenue model and design rules live in one document that Claude can read. When you start a new change, Claude works from the brief instead of from your memory.

### Use the same structure everywhere

Same page names, same folder layout, same footer and legal pages. When every site is built alike, a single change list can be applied across all of them.

### Run a recurring checklist per site type

AI works best on consistent, recurring tasks. A weekly checklist for affiliate sites, covering broken links, outdated prices, new pages to add and pages to improve, keeps every site current without you having to remember what each one needs.

## Mistakes to avoid

**Letting placeholders go live.** If Claude Code doesn't have the real affiliate link, product link or business email, it fills the gap with something that looks finished. Put every real value in the build prompt, then search the files for placeholders before the first deploy.

**Editing files by hand.** It's tempting to open a file in GitHub and fix one word. Then the next Claude Code change overwrites it, or you forget it exists. Route every change through a change list so the history stays clean.

**Vague prompts.** "Make the homepage better" produces a guess. "Move the hotel booking section above the fold and change the button text to 'Check prices in Riga'" produces exactly that.

**Skipping the review.** Auto-deployment means a mistake goes live as fast as a fix does. Click through the live site after every change, especially the pages that earn money.

**Putting secrets in the repository.** API keys belong in your hosting settings or in Claude, never in the site's code.

## Key takeaways

* You can build a website with Claude that you fully own by pairing Claude for planning, Claude Code for building, GitHub for storage and Hostinger for hosting.
* Keep the brain and the hands separate: Claude writes a precise brief or change list, and Claude Code executes it.
* Hostinger's GitHub integration redeploys your site automatically whenever changes land on the main branch, so you never upload files by hand.
* Every update should run through the same loop: decide in Claude, write a numbered change list, paste it into Claude Code, check the live site.
* Because every site is just a repository, the same workflow scales to a portfolio and produces assets that are portable and easy to sell.

## Conclusion

Most guides to building a website with Claude stop at the first version. That's the least valuable part. A website earns over months and years, through the pages you add, the links you fix and the improvements you make once you see what visitors actually do.

That's why the stack matters. A site built inside a platform is rented: useful, but never fully yours. A site built with Claude, stored on GitHub and served from Hostinger is a digital property. You own the code, you control the costs, and every improvement compounds on an asset you could one day sell.

If you want a structured plan for building your first digital property this way, from choosing the niche to having it live and earning, start with [The 90-Day Digital Property Builder](https://buildyourdigitalcity.gumroad.com/l/90-day-builder) at buildyourdigitalcity.com.
