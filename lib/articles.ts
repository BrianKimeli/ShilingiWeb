export type ArticleCategory =
  | "Tech"
  | "Business"
  | "Markets"
  | "Wealth"
  | "Policy"
  | "Money";

export type Article = {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  author: string;
  writerId: string;
  date: string;
  category: ArticleCategory;
  readTimeMinutes: number;
  featured?: boolean;
  trending?: boolean;
  isPremium?: boolean;
  likesCount?: number;
  coverImage?: string;
  coverImageAlt?: string;
  coverImageCredit?: string;
  /** ISO 8601 publish date (used for SEO, sitemap, RSS). */
  publishedAt?: string;
  /** ISO 8601 last-updated date. */
  updatedAt?: string;
  subTags?: string[];
};

import { editorialRefresh } from "./editorial-refresh";

export const categoriesList: ArticleCategory[] = [
  "Tech",
  "Business",
  "Markets",
  "Wealth",
  "Policy",
  "Money",
];

export const articles: Article[] = [
  {
    id: "1",
    slug: "mpesa-50-30-20-rule",
    title: "The 50/30/20 Rule: Why Your M-Pesa Statement Tells a Different Story",
    description:
      "Classic budgeting splits break down when money leaves your phone in tiny daily taps. Here is a realistic way to make the 50/30/20 rule hold up in Kenya.",
    content: `Open your M-Pesa statement on the 28th of any month and you will usually notice the same surprise. It is rarely one giant reckless purchase that wiped out your salary. More often, it is forty small ones: a matatu fare here, an unexpected boda ride in the rain, lunch paid via Till number, a quick airtime top-up, and three quiet Fuliza deductions you stopped counting around the 15th.

The classic 50/30/20 rule (half your net pay on needs, thirty percent on wants, twenty percent on saving and debt reduction) was popularized in an economy where rent came out once a month by cheque and groceries left a single supermarket receipt. On mobile money, friction disappears. When sending KES 250 feels effortless, small leaks quietly eat the exact margin meant for your future.

> [!NOTE]
> **The Short Version:** The 50/30/20 rule still works as a compass, not a rigid prison. To make it survive mobile money, separate fixed bills from small daily taps and move your 20% savings out on payday before the month starts.

## Why Your Statement Feels Out of Sync With Your Memory

Psychologists call it the pain of paying. Handing over a crisp KES 1,000 note makes your brain pause for a second. Entering a four-digit PIN on a Till number barely registers. Add transaction fees across thirty to sixty transfers a month, and you can easily lose KES 1,200 to KES 2,500 simply moving your own money around.

Most people try to fix this by downloading a spreadsheet, typing in categories for four days, getting busy on Friday, and abandoning the sheet until January. A workable budget has to match how you actually spend, not how you wish you spent.

## A Realistic 50/30/20 Breakdown for Nairobi and Beyond

### 1. 50%: The Essentials Floor

Your survival bucket covers rent, electricity tokens, water, internet, basic groceries, transport, and unavoidable family support. If these essentials already cross 60% of your net income, the problem is rarely willpower. You might simply be over-rented.

Paying 40% of a junior or mid-level salary on rent leaves almost no room for a sick relative, a laptop repair, or a sudden jump in transport costs. Even moving one estate further out to cut rent by KES 7,000 saves KES 84,000 a year, enough to fund a solid emergency cushion.

> [!WARNING]
> **Fixed Cost Trap:** Once you sign a lease, that number follows you for twelve months. Trim housing, subscriptions, and recurring debt before obsessing over the occasional cup of coffee.

### 2. 30%: Living Well Without Guilt

This bucket pays for Friday dinners, weekend road trips, streaming, clothes, and spontaneous plans with friends. Giving yourself a clear, guilt-free ceiling matters. People who budget zero shillings for fun almost always rebound by overspending twice as much three weeks later.

The trick is splitting this bucket mentally into four weekly allowances. If your monthly wants budget is KES 16,000, knowing you have KES 4,000 for the week keeps a single Saturday from swallowing the entire month.

### 3. 20%: Paying Your Future Self First

Treat this 20% like rent owed to yourself. Move it on the same day your salary or invoice lands, ideally into a regulated Money Market Fund, a SACCO deposit, or a locked goal account where you cannot tap it via quick USSD at midnight.

| Income Bucket | Target Share | Example on KES 60,000 Net | Where It Lives |
| --- | --- | --- | --- |
| Essentials | 50% | KES 30,000 | Main bank or bills wallet |
| Wants & Lifestyle | 30% | KES 18,000 | Weekly M-Pesa allowance |
| Savings & Investing | 20% | KES 12,000 | MMF, SACCO, or T-Bills |

## Three Small Habits That Beat Willpower

1. **Bundle your transfers.** Instead of moving KES 500 four times a day, move a planned weekly amount once. You cut transaction fees and gain an instant visual limit.
2. **Audit your top five Paybills.** At the end of the month, circle the five merchants taking the most cash. Cutting one habit there beats micromanaging twenty tiny receipts.
3. **Clear short-term overdrafts first.** Fuliza and high-fee mobile loans quietly charge daily costs that wipe out any interest you earn elsewhere. Build a small KES 5,000 to KES 10,000 buffer in your wallet so you never lean on overdraft for routine lunches.

> [!TIP]
> **Friday Sweep Rule:** Set a recurring calendar note every payday to move your savings share immediately. Whatever remains in your spending wallet is genuinely yours to use.

## The Real Goal of a Budget

Budgeting is not about squeezing joy out of every shilling. It is about replacing end-of-month guesswork with calm clarity. When you know your bills are covered and your 20% is already working quietly in the background, you can actually enjoy the dinner with friends without checking your balance under the table.`,
    author: "Finesse",
    writerId: "finesse",
    date: "Jan 12, 2026",
    category: "Money",
    readTimeMinutes: 4,
    featured: true,
    likesCount: 142,
    subTags: ["budgeting", "mpesa", "personal-finance"],
  },
  {
    id: "2",
    slug: "chamas-digital-wealth",
    title: "Chamas Are Growing Up: What Changes When the Books Go Digital",
    description:
      "Saving circles built homes and paid school fees long before fintech arrived. Here is how better records turn trusted groups into lasting wealth engines.",
    content: `Ask almost anyone in East Africa how their parents bought a first plot of land or survived a tough school-fees term, and you will probably hear about a chama. Long before mobile apps, friends, cousins, and market neighbours pooled modest monthly amounts, passed a counter-book across a living room table, and turned small individual incomes into real assets.

That social foundation still works better than most formal products. Peer accountability gets people to save consistently in a way a solitary bank app rarely does. Yet the way many chamas keep records has barely changed since the 1990s. When money grows from KES 50,000 a round into millions earmarked for land, rentals, or T-bills, a dog-eared notebook and a noisy WhatsApp thread stop being enough.

> [!NOTE]
> **Core Principle:** Trust built the chama, but transparent records protect it. Groups that eliminate accounting guesswork graduate faster from merry-go-rounds to real investments.

## Where Manual Books Quietly Break Good Groups

Every seasoned chama member knows at least one painful story. Usually it does not start with malice. A treasurer mixes group funds with a personal M-Pesa balance, forgets to record a late penalty, or covers a personal emergency expecting to replace the cash before the next meeting. Two months later, the numbers no longer match, feelings turn sharp, and a ten-year friendship stalls over KES 18,000 nobody can trace.

Even when everyone is completely honest, manual tracking wastes energy:

* **Late reconciliation:** Members argue over screenshots sent at 11 PM three weeks ago instead of discussing their next investment move.
* **Idle cash:** Money collected for six months sits in a zero-interest bank account while inflation chips away at the deposit goal.
* **Uneven accountability:** The same conscientious treasurer ends up playing debt collector every single month, burning out the most reliable person in the room.

## Moving From Merry-Go-Round to Mini Investment Fund

Rotating payouts are great for short-term liquidity, like buying inventory or paying January fees. Still, rotating the same KES 5,000 forever does not multiply the group's net worth. Digital record-keeping frees up meeting time so the group can graduate into table banking, Money Market Funds, SACCO shares, or Treasury instruments.

| Stage | Primary Focus | Typical Record Setup | Biggest Risk |
| --- | --- | --- | --- |
| Merry-Go-Round | Rotating monthly cash | Notebook or WhatsApp list | Missed turns and disputes |
| Accumulating Pool | Saving for a shared goal | Shared ledger plus Paybill | Cash sitting idle without yield |
| Investment Chama | Earning compounding returns | Audited digital books plus constitution | Poor asset due diligence |

> [!TIP]
> **Make Your Float Work:** While waiting to hit a target deposit for land or construction, keep pooled chama contributions inside a regulated Money Market Fund or short-term Treasury Bill in the group's name. Check signatory rules with the fund manager first.

## Four Ground Rules Before Upgrading Your Chama

1. **Write a short, boring constitution.** Put contribution dates, late penalties, exit rules, and loan terms in plain language. Read it when everyone is smiling so you do not have to invent rules during a disagreement.
2. **Separate collection from personal wallets.** Use a dedicated chama bank account, SACCO account, or regulated group wallet that requires at least two signatories for withdrawals.
3. **Give every member read-only visibility.** When everyone can see the live balance, who paid, and what was invested, suspicion disappears before it starts.
4. **Automate the awkward reminders.** Let scheduled messages nudge late contributors so friends can talk about business, family, and opportunity instead of chasing arrears.

## Protecting the Relationships Alongside the Money

The real superpower of a chama has never been spreadsheets. It is the network of people showing up for each other month after month, sharing job leads, reviewing deals, and pooling courage to buy assets none of them could afford alone. Putting clean digital books underneath that circle does not make it cold or corporate. It keeps the trust intact long enough for the compounding to actually pay off.`,
    author: "Finesse",
    writerId: "finesse",
    date: "Jan 05, 2026",
    category: "Wealth",
    readTimeMinutes: 4,
    likesCount: 98,
    subTags: ["chamas", "group-wealth", "investing"],
  },
  {
    id: "3",
    slug: "inflation-proof-savings",
    title: "Inflation-Proofing Your Savings Without Becoming a Day Trader",
    description:
      "Cash sitting quietly in a basic account loses buying power every year. Here is a calm, legal guide to parking money where it actually keeps pace.",
    content: `Think back to what KES 1,000 bought at your local supermarket five years ago compared to today. The note looks identical, the ink has not faded, and your bank statement still proudly prints the same balance. Yet the shopping bag feels noticeably lighter. That quiet gap between the number on your screen and what it buys at the counter is inflation.

Most savers do the hardest part right: they resist spending everything they earn. Then they trip on the second step by leaving that hard-earned cash inside a checking account earning close to zero. Over three to five years, idle money does not stay flat. It shrinks in real purchasing power.

> [!WARNING]
> **The Hidden Loss:** If your savings account pays 3% interest while everyday living costs rise by 7%, your real buying power drops by roughly 4% every single year you wait.

## Start With Time Horizon, Not Hype

You do not need crypto charts, forex signals, or risky side deals to defend your savings. You simply need to match each shilling to **when** you will need it. Money meant for rent next month belongs in a liquid place, never in volatile stocks. Money meant for a home deposit in three years deserves better than an ordinary current account.

### 1. Money Market Funds (MMFs)

For beginners and emergency funds, regulated Money Market Funds are the cleanest starting point. Fund managers pool investor deposits into short-term government bills, fixed deposits, and quality commercial paper. Interest accrues daily and compounds monthly, and withdrawals typically arrive in your bank or M-Pesa within one to three business days.

Before choosing one, check three boring details:

* Is the manager licensed by the Capital Markets Authority (CMA)?
* What is the **net** return after management fees and the 15% withholding tax on interest?
* How fast and smoothly do real investors say withdrawals clear?

### 2. Tier-1 SACCOs

For medium- to long-term goals, a well-run SACCO delivers two benefits at once: annual dividends on deposits and access to affordable loans at multiples of your savings. Check audited financial statements, dividend consistency over five years, and governance before committing. Avoid joining solely because a cousin promised an unusually high payout last December.

### 3. Treasury Bills and Bonds

When you buy a Treasury Bill (91, 182, or 364 days) or a government bond through CBK DhowCSD, you are lending directly to the government for a fixed rate. Infrastructure bonds, when issued, have historically appealed to retail investors because of favourable tax treatment, though every auction carries its own terms and should be checked directly on the official CBK notice.

| Vehicle | Best Time Horizon | Liquidity | Key Watch-Out |
| --- | --- | --- | --- |
| Money Market Fund | 1 to 18 months | High (1 to 3 days) | Compare net yield after fees and tax |
| Tier-1 SACCO | 2+ years | Low to medium | Verify governance and audited books |
| Treasury Bills | 3 to 12 months | Fixed to maturity | Early exit can reduce payout |
| Treasury Bonds | 2 to 15+ years | Medium (secondary market) | Price moves if interest rates shift |

> [!TIP]
> **The 3-Bucket Setup:** Keep 2 weeks of spending in your daily wallet, 3 to 6 months of emergency costs in a regulated MMF, and surplus long-term cash split between Treasury instruments, a strong SACCO, or diversified equities.

## Consistency Beats Cleverness

Trying to guess the exact month inflation peaks or chasing whichever fund topped a social media screenshot last week usually costs more than it earns. Build an automatic habit instead: save first, confirm your account is regulated, net out tax and fees, and give compounding enough quiet months to do the heavy lifting.

> [!NOTE]
> **Bottom Line:** Saving protects your discipline, while smart placement protects your effort. Keep your cash safe, liquid when needed, and earning a fair return above everyday inflation.`,
    author: "Finesse",
    writerId: "finesse",
    date: "Dec 28, 2025",
    category: "Wealth",
    readTimeMinutes: 4,
    trending: true,
    likesCount: 175,
    subTags: ["inflation", "mmfs", "treasury-bills"],
  },
  {
    id: "4",
    slug: "tech-fintech-micro-yields-2026",
    title: "Fintech Micro-Yields: How Everyday Float Started Earning Interest",
    description:
      "Small cash balances sitting between payday and bills used to earn nothing. Automated yield wallets are quietly changing that math for young earners and SMEs.",
    content: `For decades, only big corporations and wealthy families bothered optimizing idle cash. Large finance teams swept spare balances into overnight money markets at 5 PM and brought them back at 9 AM the next day. Everyone else kept working cash sitting inside zero-interest wallets, simply accepting that small balances were not worth the paperwork.

Mobile money and API-linked investment rails changed that equation. Across Kenya and much of East Africa, fintech platforms now let salaried workers, freelancers, and small shopkeepers earn daily accrued interest on amounts as small as KES 100, with withdrawals settling straight back to a mobile wallet.

> [!NOTE]
> **Why It Matters:** Putting short-term float to work does not magically turn KES 5,000 into a fortune overnight. What it does is build the muscle of expecting every idle shilling to carry its weight while remaining reachable for real life.

## What Actually Powers a Micro-Yield Product

Strip away the sleek app interface and most micro-yield products rely on a familiar engine underneath: a regulated Money Market Fund or pooled fixed-income mandate held by a licensed trustee and custodian. The technology layer simply solves the friction that kept ordinary people away:

* **Instant onboarding:** Digital KYC replaces thick paper forms and branch visits.
* **Small minimums:** You can park KES 500 left over from a client payment instead of waiting to accumulate KES 100,000.
* **Visible daily growth:** Seeing a few shillings added every morning reinforces saving far better than waiting twelve months for a single bank statement.

## Who Benefits Most Right Now

### Freelancers and Side Hustlers

Irregular income creates awkward cash buffers. A designer who invoices on the 10th might need part of that cash for rent on the 30th and tax obligations in six weeks. Parking the tax and rent portions inside a fast-liquidity yield wallet protects those obligations from impulse spending while collecting modest interest along the way.

### Small Business Owners

Retailers handling daily Till collections often carry working capital for supplier restocks every Friday or end of month. Sweeping resting cash into a liquid yield vehicle turns dead days into quiet margin. Even a modest annual return on rotating stock capital can offset a surprising chunk of monthly electricity or delivery expenses.

## Questions to Ask Before You Deposit a Shilling

Convenient apps still deserve strict due diligence. Before trusting any platform with operating cash, run through a quick checklist:

| Check | What Good Looks Like | Red Flag |
| --- | --- | --- |
| Licensing | Backed by a CMA-licensed fund manager and custodian | Vague promises about "proprietary trading pools" |
| Yield Clarity | Quotes net annual rate after fees and tax | Promises unusually high guaranteed monthly returns |
| Withdrawal Speed | Clear published timeline (instant, T+1, or T+2) | Surprise lock-in periods or exit penalties |
| Transparency | Regular downloadable statements in your name | Balance only shown inside an unverified app screen |

> [!WARNING]
> **Speed Is Not Safety:** A fast, modern app design never replaces regulatory oversight. If you cannot verify which licensed trustee holds the underlying client money, keep your cash out.

## How to Put Micro-Yields on Autopilot Without Overthinking It

Start small and keep the rules simple. Pick one regulated provider, deposit a test amount like KES 500, wait a few days to see daily interest post, and then test a full withdrawal back to your mobile wallet. Seeing money leave and return smoothly tells you more than any glowing advert on social media.

Once you trust the plumbing, give your float a job. Keep enough cash in your daily wallet for this week's transport, meals, and bills, and sweep the rest over at the start of every week. Over twelve months, those quiet transfers do two things at once: they protect your money from random midnight spending, and they leave you with a real emergency reserve that actually grew while waiting to be used.

## The Quiet Cultural Shift

The real story of micro-yields is less about chasing an extra percentage point and more about habits. When moving spare cash into an earning bucket takes ten seconds on a phone, people stop treating investing as something reserved for "later when I earn more." They start early, learn how compounding behaves on small balances, and carry better instincts into every raise and business milestone that follows.`,
    author: "Steve Sumbi",
    writerId: "steve-sumbi",
    date: "Feb 14, 2026",
    category: "Tech",
    readTimeMinutes: 4,
    trending: true,
    likesCount: 112,
    subTags: ["fintech", "micro-yields", "liquidity"],
  },
  {
    id: "5",
    slug: "markets-policy-interest-rate-shifts",
    title: "Central Bank Rate Shifts: A Plain Guide for Everyday Investors",
    description:
      "When benchmark policy rates move up or down, loan repayments, MMF yields, and Treasury auctions all shift together. Here is how to respond calmly.",
    content: `Every couple of months, the Central Bank's Monetary Policy Committee releases a short statement about its benchmark rate. Within hours, economists debate basis points on television while ordinary borrowers and savers mostly wonder one practical question: what does this actually mean for my loan, my MMF, and my savings?

You do not need a macroeconomics degree to read the ripple effects. Policy rates work a bit like the thermostat for the price of money across the whole economy. Turn the rate up to cool inflation, and borrowing gets pricier while savers finally get paid more. Turn it down to support business growth, and credit gradually eases while short-term savings yields drift lower.

> [!NOTE]
> **The Short Version:** High-rate cycles reward patience and locking in fair fixed returns. Falling-rate cycles favour borrowers who refinance carefully and investors who prepared their mix before yields slipped.

## How Rate Moves Show Up in Real Life

### 1. Your Loan Repayments

Variable-rate bank loans and mobile credit facilities respond over time as lenders reprice their cost of funds. When rates rise, monthly instalments can climb or loan tenors stretch quietly if you only look at the minimum payment. Whenever rates ease, it is worth asking your bank when your risk-based pricing review kicks in rather than assuming the reduction will happen automatically.

### 2. Money Market Funds and Short-Term Bills

MMFs hold short-dated paper that matures constantly. That means MMF yields track policy rate shifts fairly quickly. During a high-rate cycle, your monthly yield climbs noticeably. Once central banks begin cutting, MMF rates gradually come back down as older high-yield bills mature and get reinvested at lower coupons.

### 3. Longer-Term Treasury Bonds

Bonds behave differently from MMFs because their coupon is fixed for years. Locking in a solid bond during a peak-rate window protects your cashflow even after short-term savings rates fall. On the flip side, if you buy a long bond right before rates spike higher, its secondary market price can dip temporarily if you need to sell before maturity.

| Environment | Short-Term Cash (MMF / 91-Day Bill) | Longer Fixed Income (Bonds) | Borrowing Strategy |
| --- | --- | --- | --- |
| Rates Rising | Yields improve quickly | Wait or ladder carefully | Avoid stretching variable debt |
| Rates Peaking | Strong income, still flexible | Attractive window to lock rates | Prioritize clearing costly debt |
| Rates Falling | Yields slowly drift lower | Existing fixed coupons look stronger | Ask lender about rate review |

> [!TIP]
> **Use a Simple Ladder:** Instead of guessing the exact top of an interest rate cycle, split fixed-income money across staggered maturities, such as 91-day, 182-day, 364-day bills, and a slice in longer bonds. Every few months, part of your money unlocks so you can adapt to current rates without panic.

## Three Mistakes to Avoid Around Rate Headlines

1. **Overreacting to a single meeting.** A quarter-point cut or hold rarely changes a long-term financial plan overnight. Look at the multi-quarter trend and your own cash needs.
2. **Ignoring withholding tax and inflation.** Always compare the **real, after-tax** return rather than the headline auction number splashed across social media.
3. **Locking up money you might need next quarter.** A slightly higher bond coupon loses all its appeal if an emergency forces you to exit at a discount in the secondary market.

## Keep Your Plan Steadier Than the News Cycle

Policy shifts matter, and smart savers pay attention to them. Still, the investors who come out ahead over five to ten years are rarely the ones trying to outsmart every central bank press release. They keep an emergency cushion liquid, ladder their fixed income calmly, watch debt costs closely, and keep adding steadily regardless of which way the thermostat turns next.`,
    author: "Felix Omariba",
    writerId: "felix-omariba",
    date: "Feb 18, 2026",
    category: "Markets",
    readTimeMinutes: 3,
    isPremium: true,
    likesCount: 94,
    subTags: ["policy", "markets", "bonds"],
  },
];

for (const [slug, update] of Object.entries(editorialRefresh)) {
  const existing = articles.find((article) => article.slug === slug);
  if (existing) {
    Object.assign(existing, update);
    continue;
  }

  if (update.title && update.description && update.content && update.category) {
    articles.push({
      id: `editorial-${slug}`,
      slug,
      title: update.title,
      description: update.description,
      content: update.content,
      author: "Finesse",
      writerId: "finesse",
      date: "Dec 22, 2026",
      category: update.category,
      readTimeMinutes: 5,
      likesCount: 0,
      coverImage: update.coverImage,
      coverImageAlt: update.coverImageAlt,
      coverImageCredit: update.coverImageCredit,
      subTags: update.subTags,
    });
  }
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getFeaturedArticle(): Article {
  return articles.find((a) => a.featured) ?? articles[0];
}

export function getArticlesByCategory(category: ArticleCategory): Article[] {
  return articles.filter((a) => a.category.toLowerCase() === category.toLowerCase());
}

export function getArticlesByWriter(writerId: string): Article[] {
  return articles.filter(
    (a) => a.writerId === writerId || a.author.toLowerCase() === writerId.toLowerCase()
  );
}
