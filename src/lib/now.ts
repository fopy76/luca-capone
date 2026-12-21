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
export const nowLastUpdated = "2026-12-21"
export const nowLastUpdatedDisplay = "December 21, 2026"

// Curated one-liners for the landing-page teaser.
export const nowTeaserItems: NowTeaserItem[] = [
  {
    label: "Practising",
    text: "A month without shipping a new feature. The evening hours went into conversations on X instead, one reply at a time, because that is the part I have always been worst at.",
  },
  {
    label: "Writing",
    text: "Second-Act Builders, every other Thursday on Substack. Real experiments, real numbers.",
  },
  {
    label: "Learning",
    text: "Distribution, the skill I never built. The practice moved off video and onto daily conversation, where the people I want to reach are already talking about the problems my products solve.",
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
          "AI family assistant for schedules and school communication. On the web since July, on the App Store since September 14. Both halves are live and nothing is broken, but it hasn't had a build hour from me since November. I stopped adding features to a product nobody was finding, and went to learn the finding part somewhere cheaper. The families already using it are still using it, and that's the number I check.",
        href: "https://kikko.ai/",
        external: true,
      },
      {
        title: "PairHabit",
        description:
          "On the App Store. A couples habit tracker with shared micro-habits and reward stakes. Still the product I've launched the most, and still waiting on the same thing Kikko is waiting on: me getting better at distribution. A parent will type \"school email calendar\" into a search box; a couple doesn't type the reason they'd install a habit app. Easier words first, then the same lesson comes back here.",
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
        title: "Two YouTube Shorts channels",
        description:
          "Both started in November, about thirty Shorts between them. Animated in code rather than filmed: no camera, no face, nothing that needs me to be presentable at 6am. I'm keeping the names to myself for now. When I last read the numbers, the best Short had about 1,500 views and the worst had four, for the same effort per video. That spread is the whole reason I started, and it taught me more about what makes someone click than another month of planning would. Running two at once was the cheapest test I could think of for whether the format travels or the topic does, and so far the topic matters more than the format. The channels are up and the back catalogue keeps working without me. This month my hours went to X instead.",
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
          "Daily progress on X (@LucaCaponeX), plus LinkedIn, YouTube, Instagram, and Reddit. This month X has taken nearly all of it, and the shape of it changed: most mornings now go into other people's replies rather than into posting my own updates. It is slower than a launch and it is the only thing that has put me in front of strangers week after week. The Starvling teardown ran there with the numbers attached, so the failure got the same airtime the launch did.",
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
          "I can ship a product in a weekend. I had no idea how to get one found, and after twenty months of building I stopped pretending that was a scheduling problem. In November I moved the practice off my own products and onto two YouTube channels, because the loop there is hours instead of months: publish, read the number, publish again. This month it moved again, onto replying on X every morning. That one is slower per unit of effort, and it is the first thing I've tried that puts me in front of people while they are already describing the problem one of my products solves. I'd already worked through the marketing books and the channels that hold up. This is the part where I stop reading and run the plays. Then I bring what works back to Kikko and PairHabit.",
      },
      {
        title: "What actually makes a short get watched",
        description:
          "The first second decides it. After that it's a question you want answered before you've decided to care, and a reason to still be there at the end. Thirty Shorts across two channels so far, and there's now a slot in the week, Friday afternoon, where I read the 48-hour and 7-day numbers on every one of them instead of guessing. The first review told me something about me rather than about the videos: I had been publishing in bursts, several in a day and then nothing for days, which buried half of them under my own uploads. The schedule turned out to matter as much as the video. That's the opposite of how I launched every product before this.",
      },
      {
        title: "Kill rules, and when to stop",
        description:
          "Starvling was the first thing I shipped with its stopping condition written down in advance. Writing it took ten minutes in August; on decision day it turned what could have been an argument with myself into arithmetic. The surprise is that the hard part isn't the launch. It's deciding beforehand what result would make you walk away, while you still like the idea. Both channels have one now too.",
      },
      {
        title: "Deeper agentic workflows with Claude Code",
        description:
          "Skills, subagents, and scheduled automation to ship faster in two-hour evening windows. Both Shorts channels run off a production line I built this way. The animation, the voice, and the publishing step are all code, which is the only reason one person can keep two channels fed.",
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
