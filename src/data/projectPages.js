// Content for the five project pages. One ProjectPage component reads this
// by route param — see design-handoff-2/pages/*.html for the visual
// reference this was transcribed from.

export const projectPages = [
  {
    id: "mykitchenops",
    title: "MyKitchenOps",
    tagline:
      "A smart kitchen assistant for restaurants. It helps the team know what to prep, how much to order, and what each dish really costs.",
    meta: [
      {
        label: "my role",
        value: [
          "Full-stack software engineer, from intern to ",
          { text: "co-founder", type: "nowrap" },
        ],
      },
      { label: "when", value: "December 2025 to now" },
      { label: "stack", value: "React, Node.js, Postgres on Supabase, Tailwind CSS, Vercel" },
      { label: "see it", links: [{ text: "mykitchenops.com", href: "https://www.mykitchenops.com/" }] },
    ],
    hero: {
      desktop: {
        src: "/images/mykitchenops-home.jpg",
        alt: "MyKitchenOps dashboard with sales, margins, top sellers and a to do list",
        width: 1900,
        height: 942,
        rotate: -0.5,
        tapeLeft: "8%",
      },
      phone: {
        src: "/images/mykitchenops-phone.jpg",
        alt: "MyKitchenOps on a phone",
        width: 368,
        height: 800,
        rotate: 1.6,
      },
    },
    demoNote: "Screens show demo data.",
    problem:
      "In a lot of kitchens, the day still lives on paper. The plan is in someone’s head, orders come from memory, sales stay in the POS, and food cost shows up when the month is already over. I worked in those kitchens, so I knew the problem before I knew the code.",
    myPart:
      "I build features end to end: user research, product design, database, API, interface and testing. I also work on market research, the landing page, and bringing restaurants into the beta.",
    builtHeading: "What I built",
    features: [
      {
        title: "Inventory and purchasing",
        body: [
          "The shopping list builds itself from the plan, what sold and what’s in stock. Orders go out to vendors, and stock updates when they arrive.",
          "In a feedback session, a chef asked to see each vendor’s minimum spend. Orders are now grouped by vendor and show when you’re still below the minimum, before you send them.",
        ],
        imageFirst: false,
        media: {
          src: "/images/mykitchenops-shopping-list.jpg",
          alt: "Shopping list grouped by vendor, with one order still short of the minimum",
          width: 1454,
          height: 1204,
          rotate: -0.6,
          tapeLeft: "12%",
        },
      },
      {
        title: "Menu costs",
        body: [
          "Every dish gets a cost per portion, a margin and a suggested price based on the restaurant’s own food cost target.",
          "Recipes can hold other recipes, so when the price of tomatoes changes, the sauce changes, and so does the lasagna.",
        ],
        imageFirst: true,
        media: {
          src: "/images/mykitchenops-costs.jpg",
          alt: "Menu Costs report with margins, food cost targets and suggested prices",
          width: 1900,
          height: 915,
          rotate: 0.6,
          tapeLeft: "70%",
        },
      },
      {
        title: "Sales and the daily dashboard",
        body: [
          "Sales come in from Toast, Square or Shopify, so the team sees margin next to revenue, by dish.",
          "The home page turns that into a short list: what needs action today, with the button to fix it right there.",
        ],
        imageFirst: false,
        media: {
          src: "/images/mykitchenops-sales.jpg",
          alt: "Sales report with revenue by category and top sellers",
          width: 1900,
          height: 900,
          rotate: -0.6,
          tapeLeft: "10%",
        },
      },
    ],
    problemsHeading: "Problems I solved",
    problemsIntro: "The day in a kitchen is a loop, so the product had to be one too. These are some of the harder parts.",
    loop: {
      ariaLabel:
        "A loop: connect the menu and sales, plan and order, close the day, stay in control, and back to the plan.",
      boxes: [
        { title: "Connect", subtitle: "menu and sales" },
        { title: "Plan and order", subtitle: "the right amount" },
        { title: "Close the day", subtitle: "sales update stock" },
        { title: "Stay in control", subtitle: "catch it early" },
      ],
      closingArrowPath: "M500 192C503 166 498 142 500 116M490 129l10-13 11 13",
    },
    problemRows: [
      {
        title: "Same sauce, two dishes",
        problem: "A kitchen can use the same sauce in two dishes on the same day. Finishing one shouldn’t touch the stock set aside for the other.",
        change: "Each one is now followed on its own, from the plan to the delivery. I tested the full cycle across about 15 orders before calling it done.",
      },
      {
        title: "Stock people can trust",
        problem: "When the number on the screen doesn’t match the walk-in, the team stops looking at the screen.",
        change: "Every change in stock has a reason next to it. If a number looks off, the team can see what happened instead of guessing.",
      },
      {
        title: "Cups, grams and boxes",
        problem: "Chefs write recipes in cups, vendors sell in boxes, and stock gets counted in grams.",
        change: "Everyone keeps using the unit that makes sense for their job, and costs and stock still add up.",
      },
    ],
    closing: [
      {
        title: "How I work on it",
        body: "Research first, then a plan, then small phases with a stop to test after each one. I use AI tools every day, with written rules for our codebase, and I review every change before it’s committed.",
      },
      {
        title: "Where it is now",
        body: "In beta with 5+ restaurants, and one of them uses it every day. Their feedback decides what we build next.",
      },
    ],
    nextId: "earth-table",
  },

  {
    id: "earth-table",
    title: "Earth Table Co",
    tagline:
      "Online ordering, weekly plans and a partner program for a chef who runs an organic meal delivery and catering business.",
    meta: [
      { label: "my role", value: "Full-stack development, working directly with the client" },
      { label: "when", value: "2025 to now" },
      { label: "stack", value: "React, Express, Supabase, Stripe, Resend, Vercel" },
      {
        label: "see it",
        links: [
          { text: "earthtableco.ca", href: "https://www.earthtableco.ca/" },
          { text: "code", href: "https://github.com/TayrineSoares/earth-table" },
        ],
      },
    ],
    hero: {
      desktop: {
        src: "/images/earth-table-home.jpg",
        alt: "Earth Table Co home page, organic meal delivery and catering",
        width: 1892,
        height: 890,
        rotate: -0.5,
        tapeLeft: "8%",
      },
      phone: {
        src: "/images/earth-table-phone.jpg",
        alt: "Earth Table on a phone",
        width: 368,
        height: 801,
        rotate: 1.6,
      },
    },
    problem:
      "Every order took time away from cooking. The business needed a shop that customers could use on their own, and that the team could run without a developer.",
    myPart: [
      "I worked across the full stack: the database, the payments, the emails, the admin, the weekly plans and the partner program. Alejandra Vergara designed the original UI, and Dartanhan Ramos worked with me on the front end.",
      "I’m still the person they talk to when they have a new idea, so the site keeps growing with the business.",
    ],
    builtHeading: "What we built",
    features: [
      {
        title: "A menu that answers questions first",
        body: [
          "Gluten free, dairy free or vegan: customers see it on the photo, before they open a meal. Filters and clear categories do the rest.",
          "Accounts keep the order history, so coming back is quick.",
        ],
        imageFirst: false,
        media: {
          src: "/images/earth-table-menu.jpg",
          alt: "Earth Table menu with three meals, prices and dietary tags",
          width: 1420,
          height: 795,
          rotate: -0.6,
          tapeLeft: "12%",
        },
      },
      {
        title: "Weekly plans",
        body: [
          "After the launch came subscriptions: 10, 15 or 20 meals a week, and customers still pick every meal themselves.",
          "They can add extras to one week without changing the next, and see how much they save compared to ordering one by one.",
        ],
        imageFirst: true,
        media: {
          src: "/images/earth-table-plans.jpg",
          alt: "Weekly plans page: eat well all week and save up to 30 percent",
          width: 1896,
          height: 900,
          rotate: 0.6,
          tapeLeft: "68%",
        },
      },
      {
        title: "Tools for the people behind it",
        body: [
          "The team manages the menu, orders, subscriptions and promo codes from their own admin board, without calling me. Each page explains what it’s for in plain words.",
          "The partner program gives each partner a personal code. Partners can follow their earnings and choose money or store credit.",
        ],
        imageFirst: false,
        media: {
          src: "/images/earth-table-admin.jpg",
          alt: "Earth Table admin board with tabs for menu, orders, subscriptions, promo codes and partners",
          width: 1400,
          height: 576,
          rotate: -0.5,
          tapeLeft: "12%",
        },
      },
    ],
    problemsHeading: "Problems I solved",
    problemsIntro: "A meal plan is a week that keeps repeating. Most of the work was making it repeat without extra work for the kitchen.",
    loop: {
      ariaLabel:
        "The weekly loop: customers pick meals, get a reminder, the week closes, the kitchen cooks, and a new week starts.",
      boxes: [
        { title: "Pick your meals", subtitle: "new menu, new week" },
        { title: "A reminder", subtitle: "before it closes" },
        { title: "The week closes", subtitle: "final list is ready" },
        { title: "The kitchen cooks", subtitle: "and delivers" },
      ],
      closingArrowPath: "M362 246C250 242 160 196 138 114M129 129l9-16 14 12",
    },
    problemRows: [
      {
        title: "A week that runs itself",
        problem: "Subscribers choose their meals every week, and the kitchen needs a final list in time to cook.",
        change: "Reminders, the cutoff and the payment happen on their own, around the kitchen’s real week. Nobody has to chase anyone.",
      },
      {
        title: "Money you can explain",
        problem: "Partners earn from orders that use their code. If all they see is a total, sooner or later someone asks where it came from.",
        change: "Partners and the team can see the order behind every amount.",
      },
      {
        title: "A fair delivery fee",
        problem: "One fee for everyone isn’t fair to the customer around the corner.",
        change: "The fee now depends on how far the order goes, so people nearby pay less.",
      },
    ],
    closing: [
      {
        title: "The result",
        body: "Sales went up 30% in the first month after launch. Since then, it has grown with weekly plans and the partner program.",
      },
      {
        title: "What I learned",
        body: "Most of the work happens before the code. Agreeing on the rules first, like when a week closes or who gets paid when, made the building part much simpler.",
      },
    ],
    nextId: "kiloboy",
  },

  {
    id: "kiloboy",
    title: "KiloBoy Artwork",
    tagline: "An online store for a Toronto artist who paints pop culture, sports and street style.",
    meta: [
      { label: "my role", value: "Design and full-stack development, in a team of two with Anthony Alicea" },
      { label: "when", value: "2025 to now" },
      { label: "stack", value: "Next.js, TypeScript, Postgres on Supabase, Stripe, Canada Post, Resend, Vercel" },
      {
        label: "see it",
        links: [
          { text: "kiloboyartworkstudio.com", href: "https://kiloboyartworkstudio.com/" },
          { text: "code", href: "https://github.com/TayrineSoares/kiloboy-artwork" },
        ],
      },
    ],
    hero: {
      desktop: {
        src: "/images/kiloboy-gallery.jpg",
        alt: "KiloBoy gallery with three framed prints and packs",
        width: 1897,
        height: 903,
        rotate: -0.5,
        tapeLeft: "8%",
      },
      phone: {
        src: "/images/kiloboy-phone.jpg",
        alt: "KiloBoy gallery on a phone",
        width: 368,
        height: 800,
        rotate: 1.6,
      },
    },
    problem:
      "His art is bold and full of color. He needed a place where someone outside the local scene could find it, choose a size and buy it.",
    myPart:
      "We built the store from the first page to the first order. I worked on the UI and design, the sizes and product types, and the shipping, and I talk to the artist about what comes next.",
    builtHeading: "What we built",
    features: [
      {
        title: "More than one kind of art",
        body: [
          "Prints come in two sizes, originals are one of a kind, and collections are sold as a set. Each one has its own price, stock and shipping.",
          "The artist picks the type when he adds a piece, and the store adapts to it.",
        ],
        imageFirst: false,
        media: {
          src: "/images/kiloboy-artwork.jpg",
          alt: "Artwork page with a framed print, two sizes to choose from and the price",
          width: 1240,
          height: 660,
          rotate: -0.6,
          tapeLeft: "12%",
        },
      },
      {
        title: "Custom requests",
        body: [
          "Some people don’t want a print, they want their own idea on a pair of shoes. A simple form collects the details he needs to send a quote.",
          "Everything else lives in one place too: the gallery, his events, the orders and the shipping.",
        ],
        imageFirst: true,
        media: {
          src: "/images/kiloboy-custom.jpg",
          alt: "Request a custom piece form",
          width: 1240,
          height: 640,
          rotate: 0.6,
          tapeLeft: "68%",
        },
      },
    ],
    problemsHeading: "Problems I solved",
    problemsIntro: "Selling art online sounds simple until you have to put it in a box.",
    problemRows: [
      {
        title: "Shipping that matches the real cost",
        problem: "A large print travels in a tube, but it was being quoted like a box. The price came out much higher than what shipping really cost.",
        change: "Customers now get a live Canada Post rate, based on the packaging their order actually ships in.",
      },
      {
        title: "A store that grows with the artist",
        problem: "It started as a print shop. Then he wanted to sell originals and sets, and they don’t work like prints.",
        change: "One store now handles all three. The page, the cart and the checkout change with the piece, and what was already there kept working.",
      },
      {
        title: "After someone pays",
        problem: "Buying art online takes trust. Silence after paying is a bad feeling.",
        change: "Customers see a clear confirmation page with the pieces they bought and where they’re going.",
      },
    ],
    closing: [
      {
        title: "Where it is now",
        body: "The store is live. New pieces, sizes and ideas keep coming, and the store keeps up.",
      },
      {
        title: "What I learned",
        body: "Measure the box before writing the code. The shipping only made sense once we had the real size and weight of the packaging.",
      },
    ],
    nextId: "yogana",
  },

  {
    id: "yogana",
    title: "Yoga’Ana",
    tagline: "A quiet website, in Portuguese, for a yoga and reiki teacher in Belo Horizonte, Brazil.",
    meta: [
      { label: "my role", value: "Design and front-end development, working directly with Ana" },
      { label: "when", value: "2026 to now" },
      { label: "stack", value: "React, TypeScript, Tailwind CSS, Vercel" },
      {
        label: "see it",
        links: [
          { text: "yogana.vercel.app", href: "https://yogana.vercel.app/" },
          { text: "code", href: "https://github.com/TayrineSoares/yogana-portfolio" },
        ],
      },
    ],
    hero: {
      desktop: {
        src: "/images/yogana-retreat.jpg",
        alt: "Autumn retreat section with Ana meditating at sunset",
        width: 1480,
        height: 740,
        rotate: -0.5,
        tapeLeft: "8%",
      },
      phone: {
        src: "/images/yogana-phone.jpg",
        alt: "Yoga’Ana home page on a phone",
        width: 368,
        height: 801,
        rotate: 1.6,
      },
    },
    problem:
      "Ana asked for a website that reflects calm and good vibes. It also had to bring her classes, reiki sessions, retreats and videos together, without making the page feel busy.",
    myPart:
      "I designed and built it: the layout, the colors, the type and every screen size. I also did the technical SEO: page metadata, a canonical URL, and Open Graph and Twitter Card tags, so a shared link opens with its own title, text and image.",
    builtHeading: "What I built",
    features: [
      {
        title: "Ana, before anything else",
        body: [
          "People choose a yoga teacher because of the person. So the site introduces her early, with her own words and her own photos.",
          "Her training and experience are one click away, for those who want to know more.",
        ],
        imageFirst: false,
        media: {
          src: "/images/yogana-about.jpg",
          alt: "About section with a portrait of Ana Cláudia",
          width: 1160,
          height: 600,
          rotate: -0.6,
          tapeLeft: "12%",
        },
      },
    ],
    problemsHeading: "Problems I solved",
    problemsIntro: "A small site, so every detail shows.",
    problemRows: [
      {
        title: "A calm site that still gets messages",
        problem: "Yoga sites can be so quiet that nobody knows what to do next.",
        change: "Every part of the page has one clear next step: practice with Ana, watch a class, or send her a message.",
      },
      {
        title: "Classes in many places",
        problem: "Ana teaches in person, online, on YouTube and on Spotify. Students had to know where to look.",
        change: "It’s all on one page now, and each service takes you to the right place.",
      },
      {
        title: "Retreats that change with the season",
        problem: "Each retreat has new dates, a new place and new photos.",
        change: "There’s a spot near the top just for the next one, so the news is the first thing people see.",
      },
    ],
    closing: [
      {
        title: "Where it is now",
        body: "Live, and it changes with her calendar. The next retreat is already on the page.",
      },
      {
        title: "What I learned",
        body: "Taking things out is also design. The page got better every time we removed something.",
      },
    ],
    nextId: "byte-to-bite",
  },

  {
    id: "byte-to-bite",
    title: "Byte to Bite",
    tagline: "A recipe finder that starts with what’s already in your fridge. First on the web, then as a phone app.",
    meta: [
      {
        label: "my role",
        value: "Full-stack development, with Dartanhan Ramos on both versions and Rhaelyn Lashmar on the web",
      },
      { label: "when", value: "May 2025, final project at Lighthouse Labs" },
      {
        label: "stack",
        value: "Web: React, Node.js, PostgreSQL. Phone: React Native, Expo, Convex, Clerk. Recipes from the Spoonacular API",
      },
      {
        label: "see it",
        links: [
          { text: "web code", href: "https://github.com/TayrineSoares/byte-to-bite" },
          { text: "phone code", href: "https://github.com/TayrineSoares/byte-to-bite-mobile" },
        ],
      },
    ],
    hero: {
      desktop: {
        src: "/images/byte-to-bite-home.jpg",
        alt: "Byte to Bite home page, an illustrated kitchen with a blue fridge",
        width: 1700,
        height: 820,
        rotate: -0.5,
        tapeLeft: "8%",
      },
      phone: {
        src: "/images/byte-to-bite-phone.jpg",
        alt: "Byte to Bite phone app, with favorite recipes pinned to the fridge",
        width: 602,
        height: 1244,
        rotate: 1.6,
      },
    },
    problem:
      "You open the fridge, there’s food in it, and you still don’t know what to make. So you order something, and the food goes to waste.",
    myPart:
      "I built the recipe details and the favorites on both versions, from the database to the screen: opening a recipe, saving it, and on the phone, pinning it to the fridge door.",
    builtHeading: "What we built",
    features: [
      {
        title: "Tell it what you have",
        body: [
          "Write your ingredients on the note, and it finds recipes that use them. Each card shows what you already have at home.",
          "Once you start cooking, there are timers, nutrition facts, a unit converter and ideas for swapping an ingredient.",
        ],
        imageFirst: false,
        media: {
          src: "/images/byte-to-bite-search.jpg",
          alt: "Ingredients on a note next to three recipe cards",
          width: 1500,
          height: 939,
          rotate: -0.6,
          tapeLeft: "12%",
        },
      },
      {
        title: "The same fridge, on your phone",
        body: [
          "The phone app keeps the fridge door: tap the note, add what you have, pick a recipe, and your favorites get pinned to the fridge.",
          "It also has a feed, where people share what they cooked, comment, and save each other’s recipes.",
        ],
        imageFirst: true,
        media: {
          type: "phoneRow",
          phones: [
            { src: "/images/byte-to-bite-phone-list.jpg", alt: "Phone app: a note with chicken, bacon and eggs", width: 602, height: 1244, rotate: -1.4 },
            { src: "/images/byte-to-bite-phone-recipes.jpg", alt: "Phone app: recipe results", width: 602, height: 1244, rotate: 0.8 },
            { src: "/images/byte-to-bite-phone-post.jpg", alt: "Phone app: a shared recipe for nachos", width: 602, height: 1244, rotate: 1.8 },
          ],
        },
      },
    ],
    problemsHeading: "Problems we solved",
    problemsIntro: "It was a school project, but we treated it like a real product.",
    problemRows: [
      {
        title: "A fridge instead of a form",
        problem: "Typing ingredients into a search box feels like work, and nobody wants more work before dinner.",
        change: "The kitchen is the interface. The note on the fridge is where you search, and the fridge door is where your favorites live.",
      },
      {
        title: "One idea, two versions",
        problem: "A web page and a phone app don’t work the same way, but it had to feel like the same kitchen.",
        change: "The fridge, the note and the favorites work the same in both. The phone adds what makes sense there: a profile, posts and live comments.",
      },
      {
        title: "Favorites that stay saved",
        problem: "You could tap the heart on one screen, and another screen still showed the recipe as not saved.",
        change: "Every screen now reads from the same saved list. Tap the heart once, and it stays saved everywhere.",
      },
    ],
    closing: [
      {
        title: "Where it is now",
        body: "We finished it in May 2025. It’s not online, but the code for both versions is on GitHub.",
      },
      {
        title: "What I learned",
        body: "How to build as a team: split the work, talk often, and make it feel like one person made it.",
      },
    ],
    nextId: "mykitchenops",
  },
];

export const getProjectPage = (id) => projectPages.find((p) => p.id === id);
