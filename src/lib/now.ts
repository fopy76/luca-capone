// Single source of truth for the /now page and the landing-page "Now" teaser.
// To refresh the snapshot: edit the items below and bump both date constants.
// Plain strings only (no JSX) so this file can be imported from server
// components and sitemap.ts alike.

export type NowItem = {
  title: string
  description: string
  href?: string
  external?: boolean
  // An affiliate link (Amazon): rendered with rel="sponsored", and the block
  // that holds it must carry the disclosure in its `note`.
  affiliate?: boolean
}

export type NowBlock = {
  id: "building" | "creating" | "learning" | "reading" | "open-to"
  heading: string
  items: NowItem[]
  // A short line printed under the block's entries (the affiliate disclosure).
  note?: string
}

export type NowTeaserItem = {
  label: string
  text: string
}

// ISO date: used by <time dateTime>, JSON-LD dateModified, and sitemap lastModified.
export const nowLastUpdated = "2026-12-14"
export const nowLastUpdatedDisplay = "December 14, 2026"

// Curated one-liners for the landing-page teaser.
export const nowTeaserItems: NowTeaserItem[] = [
  {
    label: "Shipping",
    text: "Six Shorts this week and the first long video, which went up on Sunday evening. Kikko and PairHabit are live and steady.",
  },
  {
    label: "Writing",
    text: "Second-Act Builders, every other Thursday on Substack. Real experiments, real numbers.",
  },
  {
    label: "Learning",
    text: "Distribution, the skill I never built. I'm practising it on short-form video, where the feedback arrives in hours instead of months. This week the question was why the views were not turning into followers, and the answer was a longer video.",
  },
]

export const nowBlocks: NowBlock[] = [
  {
    id: "building",
    heading: "Building",
    items: [
      {
        title: "Kikko",
        description:
          "AI family assistant for schedules and school communication. On the web since July, on the App Store since September 14. Both halves are live and nothing is broken, but it hasn't had my build hours since September. I stopped adding features to a product nobody was finding, and went to learn the finding part somewhere cheaper. The families already using it are still using it, and that's the number I check.",
        href: "https://kikko.ai/",
        external: true,
      },
      {
        title: "PairHabit",
        description:
          "On the App Store. A couples habit tracker with shared micro-habits and reward stakes. Still the product I've launched the most, and still waiting on the same thing Kikko is waiting on: me getting better at distribution. A parent will type \"school email calendar\" into a search box; a couple doesn't type the reason they'd install a habit app. Easier words first, then the same lesson comes back here. It has the first piece of that now: a post on PairHabit's own site written for couples whose days barely overlap, aimed at the words someone would actually type rather than at people who already know the app.",
        href: "https://apps.apple.com/app/id6759855681",
        external: true,
      },
      {
        title: "Starvling",
        description:
          "Closed on September 22. Launched September 8 as a launch directory where every listed product was a pixel creature losing HP around the clock, kept alive only by free daily feeds from real people. I wrote the kill rule before launch: a decision date and the numbers that would make me stop. It came in at 297 feeds, all fifteen listings had starved by September 16, and not one person paid. So the rule fired and I stopped. The site stays up: directory, graveyard, every tombstone. And I published the teardown instead of quietly deleting it.",
        href: "https://starvling.com",
        external: true,
      },
      {
        title: "Fatto",
        description:
          "The landing page is live and the waitlist is open. Still waiting its turn. I'm not starting another product until I can reliably get people to the ones I've already shipped.",
        href: "https://getfatto.com",
        external: true,
      },
    ],
  },
  {
    id: "creating",
    heading: "Creating",
    items: [
      {
        title: "Three YouTube channels",
        description:
          "All three started in the past two months, about eighty videos between them now. Almost everything this week went to the newest one: six Shorts across Saturday and Sunday, and then the first long video, which went up on Sunday evening. Animated in code rather than filmed: no camera, no face, nothing that needs me to be presentable at 6am. I'm keeping the names to myself for now. When I last read the numbers, the best Short had about 1,500 views and the worst had four, for the same effort per video. That spread is the whole reason I'm doing it, and it teaches me more about what makes someone click than another month of planning would. The pace came down from five Shorts a day to three in fixed slots, which is the number I can hold without the quality sliding, and the next fortnight is already built and queued. Every Short goes out to Instagram and TikTok in the same week. The honest part: the other two channels have had nothing new since the end of November, because three channels and a day job do not divide evenly.",
      },
      {
        title: "Second-Act Builders",
        description:
          "The Substack newsletter for 40+ professionals building AI products alongside careers and families. Field reports, playbooks, honest numbers. Every other Thursday.",
        href: "https://secondactbuilders.substack.com",
        external: true,
      },
      {
        title: "Building in public",
        description:
          "Daily progress on X (@LucaCaponeX), plus LinkedIn, YouTube, Instagram, and Reddit. The Starvling teardown ran there for two weeks with the numbers attached. The failure got the same airtime the launch did.",
        href: "https://x.com/LucaCaponeX",
        external: true,
      },
      {
        title: "Field Notes",
        description:
          "Evergreen notes on this site answering the questions second-act builders actually search for.",
        href: "/field-notes",
      },
    ],
  },
  {
    id: "learning",
    heading: "Learning",
    items: [
      {
        title: "Distribution, the skill I never built",
        description:
          "I can ship a product in a weekend. I had no idea how to get one found, and after twenty months of building I stopped pretending that was a scheduling problem. I moved the practice off my own products and onto three YouTube channels, because the loop there is hours instead of months: publish, read the number, publish again. I'd already worked through the marketing books and the channels that hold up. This is the part where I stop reading and run the plays, on something I don't mind getting wrong. The first piece has come back to PairHabit already, as a post written for the words someone would actually search rather than for the product.",
      },
      {
        title: "What actually makes a short get watched",
        description:
          "The first second decides it. After that it's a question you want answered before you've decided to care, and a reason to still be there at the end. Three channels now, and a slot in the week, Friday afternoon, where I read the 48-hour and 7-day numbers on every video instead of guessing, with a second half for Instagram where the Reels get read the same way. The first review told me something about me rather than about the videos: I had been publishing in bursts, several in a day and then nothing for days, which buried half of them under my own uploads. So the schedule became a rule. The subscribe card got tested rather than argued about: a version with the prompt earlier won on three videos, and from this week's uploads that is where it sits. Two more changes this week, both free: the cover now carries the question the video answers, and the caption asks you to send it to the person you were thinking of while you watched. That's the opposite of how I launched every product before this.",
      },
      {
        title: "Kill rules, and when to stop",
        description:
          "Starvling was the first thing I shipped with its stopping condition written down in advance. Writing it took ten minutes in August; on decision day it turned what could have been an argument with myself into arithmetic. The surprise is that the hard part isn't the launch. It's deciding beforehand what result would make you walk away, while you still like the idea. All three channels have one now too, and so does the long video I put up this week.",
      },
      {
        title: "Deeper agentic workflows with Claude Code",
        description:
          "Skills, subagents, and scheduled automation to ship faster in two-hour evening windows. All three Shorts channels run off a production line I built this way. The animation, the voice, and the publishing step are all code, which is the only reason one person can keep three channels fed on three platforms each, and build a long video over a weekend, without taking a day off work.",
      },
      {
        title: "Whether a longer video earns a follower",
        description:
          "The Shorts get watched and then the watcher leaves. That is the problem I spent the first half of this week on, reading my own platform exports beside a dozen channels working the same ground, looking for where a viewer decides to follow and where they don't. What I kept arriving at is that a Short can earn a watch but rarely earns a reason to come back. So on Sunday evening the first long video went up on the newest channel. One video proves nothing, and I know it. It is live with its own stopping condition written down in advance, and in a fortnight the numbers will tell me whether the followers came from it or whether I just spent a weekend finding out they don't.",
      },
      {
        title: "Swift and SwiftUI",
        description:
          "Moving new iOS builds native after shipping the first apps with React Native. Getting Kikko's iOS app through review and onto the App Store was the proving ground.",
      },
    ],
  },
  {
    id: "reading",
    heading: "Reading",
    items: [
      {
        title: "AI Demystified, by Antonio Weiss",
        href: "https://link.amazon/B02gnCThw",
        external: true,
        affiliate: true,
        description:
          "Sharpening the mental models behind the tools I use every day.",
      },
      {
        title: "$100M Offers, by Alex Hormozi",
        href: "https://link.amazon/B0aiXljhw",
        external: true,
        affiliate: true,
        description:
          "How to make offers so good people feel stupid saying no. Applying it to how I package and price my products.",
      },
      {
        title: "In cosa posso esserti utile?, by Raffaele Gaito",
        href: "https://link.amazon/B00qX9v1O",
        external: true,
        affiliate: true,
        description:
          "A very practical, unemotional guide to artificial intelligence. In Italian.",
      },
    ],
    note: "Book links are Amazon affiliate links. As an Amazon Associate I earn from qualifying purchases.",
  },
  {
    id: "open-to",
    heading: "Open to",
    items: [
      {
        title: "Fellow second-act builders",
        description:
          "If you're 40+ and building in the margins, my inbox is open: hello@lucacapone.io.",
        href: "mailto:hello@lucacapone.io",
      },
      {
        title: "Podcast and newsletter collabs",
        description:
          "Happy to talk about non-technical founders shipping real software with AI.",
      },
      {
        title: "Product feedback",
        description:
          "Using PairHabit or Kikko? Tell me what's broken and what's working.",
      },
    ],
  },
]
