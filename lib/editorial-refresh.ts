import type { Article } from "./articles";

export type EditorialRefresh = Partial<
  Pick<Article, "title" | "description" | "content" | "coverImage" | "coverImageAlt" | "coverImageCredit" | "category" | "subTags">
>;

const unsplash = (photo: string) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1600&q=80`;

export const editorialRefresh: Record<string, EditorialRefresh> = {
  "mpesa-50-30-20-rule": {
    title: "Making a 50/30/20 Budget Work When You Spend With M-Pesa",
    description:
      "Use the familiar 50/30/20 budget as a flexible starting point. A practical guide to sorting M-Pesa spending, bills, savings, and irregular costs without counting transfers twice.",
    category: "Money",
    subTags: ["budgeting", "mpesa", "personal-finance"],
    coverImage: "/editorial/mpesa-budget.jpg",
    coverImageAlt: "Calculator, notebook, coins, and a hand-drawn chart on a desk",
    coverImageCredit:
      "Photo by Numbers On Your Tip via Unsplash, used under the Unsplash License. https://unsplash.com/photos/calculator-and-notebook-on-beige-surface--tb6j_YMNmg",
    content: `A budget can look tidy on payday and feel confusing by the last week of the month. In Kenya, a lot of everyday spending happens through M-Pesa: fares, food, airtime, family support, bills, and small business purchases. The transaction record is useful, but it does not automatically tell you which spending was essential or whether one transfer has already been counted somewhere else.

The 50/30/20 rule is a starting framework. It suggests assigning about half of take-home income to needs, 30 percent to wants, and 20 percent to savings and debt payments. It is not a rule set by a Kenyan regulator, and it will not fit every household. Rent, school costs, dependants, irregular income, and debt can make a different split more realistic.

## Start with the money you actually receive

Use the amount that reaches you after deductions, not your gross salary. If income changes from month to month, build the first version of the budget around a conservative month. Treat a better month as a chance to catch up on an emergency reserve or an upcoming bill rather than immediately raising recurring spending.

Then list obligations that are due whether or not you use your phone: rent, utilities, transport to work, food at home, school costs, insurance, and agreed family support. Give each item a monthly amount. If the essentials already take more than half your income, write down the real number. Hiding the gap inside a percentage target will not make the budget useful.

## Read the M-Pesa record as a ledger

Download or review the statement and sort transactions by purpose. A payment to a shop is usually spending. Sending money to your own bank account or another wallet is a transfer, not a second expense. If you classify both the original payment and the transfer as spending, the total becomes misleading.

Make a few categories you can maintain: bills, food, transport, family, debt, savings, and flexible spending. The goal is not to label every shilling perfectly. Look for the repeat payments and the dates when your balance gets tight. Separate business collections from household money where you can, and keep receipts or notes for cash transactions that do not appear in the statement.

M-Pesa charges depend on the type and amount of transaction. Check Safaricom's current [consumer tariffs and limits](https://www.safaricom.co.ke/main-mpesa/m-pesa-for-you/tariffs-limits/consumer-tariffs-limits) and read the confirmation screen before approving a payment. Do not use an old fee estimate as a permanent line in your budget.

## Make the percentages fit the month

Here is an illustration, not a recommended salary plan. On KSh 60,000 of take-home income, a 50/30/20 first pass would assign KSh 30,000 to needs, KSh 18,000 to wants, and KSh 12,000 to savings and debt. If rent and other essential costs are KSh 38,000, the useful move is to record that honestly. You might reduce the wants target, set a smaller savings amount while paying expensive debt, or make a longer-term plan to lower a recurring cost.

| Budget line | First question to ask | Practical habit |
| --- | --- | --- |
| Needs | What must be paid this month? | Move bill money aside before flexible spending |
| Wants | What can I enjoy without borrowing? | Set a weekly amount that matches the month |
| Savings and debt | What future bill or balance needs attention? | Schedule a realistic transfer after income arrives |

## Give savings a job

Do not send money to an investment just because a percentage says so. First build a cash buffer that is reachable when an urgent expense arrives. Money needed soon should stay somewhere you understand and can access on time. For longer goals, compare regulated products, their risks, charges, and withdrawal conditions before choosing one.

At the end of the month, compare the plan with the statement and adjust one or two categories. A budget is a repeatable conversation with your real life, not a scorecard. If the first plan was too strict, lower the target and try again. The useful result is knowing what has been committed, what is still available, and which goal the next shilling is meant to serve.`
  },
  "chamas-digital-wealth": {
    title: "A Chama Ledger That Members Can Trust",
    description:
      "Digital records can make chama meetings clearer, but the important work is agreeing who records, checks, approves, and can see each transaction.",
    category: "Wealth",
    subTags: ["chamas", "group-savings", "record-keeping"],
    coverImage: "/editorial/chama-records.jpg",
    coverImageAlt: "A small group reviewing papers together around a table",
    coverImageCredit:
      "Photo by Sweet Life via Unsplash, used under the Unsplash License. https://unsplash.com/photos/people-collaborate-around-a-table-with-papers-y6JJNISNUXs. Illustrative meeting photo.",
    content: `A chama can have a clear purpose and still lose time to a basic question: who paid, when did the money arrive, and where is the receipt? A notebook, bank message, spreadsheet, and WhatsApp thread may each hold part of the answer. When the records disagree, the group can spend its meeting resolving old transactions instead of making the next decision.

Putting records on a phone or shared computer can help, but software does not create trust by itself. Members first need an agreed process. Decide what the group records, who enters it, who checks it, and how every member can review it. Make those rules part of the group’s normal meeting notes so a new treasurer does not have to guess.

## Agree on one transaction record

For every contribution or payment, record the date, amount, member or payee, purpose, payment reference, and the person who entered it. Keep a link or image of the receipt where practical. Use a consistent naming format so a member can find a transaction months later. If the group handles cash, record who counted it and who confirmed the amount.

Keep the ledger separate from the group’s chat. A chat can notify members that a payment arrived, but it should not be the only record. Messages are easy to miss, delete, or confuse with a later correction. When a mistake is fixed, keep a note of the correction rather than silently changing a balance.

## Separate recording from approval

One person should not be expected to collect money, approve every payment, reconcile the account, and report the balance without a second check. Agree on a second sign-off for withdrawals or transfers. At each meeting, compare the ledger with the bank, mobile money, or investment statement and record who performed the check.

If the group uses a digital tool, set member permissions deliberately. Some people may enter transactions while every member can view reports. Protect shared accounts with unique passwords and two-step verification where available. Do not post full account statements, identity documents, or personal phone numbers in a large group chat when a smaller secure channel will do.

## Put the group’s rules in writing

Before pooling money, members should agree on the contribution amount and due date, late-payment process, loan rules if the group lends, exit arrangements, meeting frequency, and how disputes are handled. Record how a member can challenge an entry and who decides when records differ. Keep the wording plain enough that all members can explain it back.

The group should also be precise about what its money is for. A rotating payout, a short-term goal, a member loan fund, and a long-term investment pool need different records and different access rules. Do not describe the balance as available cash if some of it has been committed or placed in a product with a withdrawal notice.

## Choose products only after checking the structure

An informal savings group is not automatically a SACCO or an eligible investment client. Before opening a financial account or investing pooled contributions, ask the institution what legal documents and signatories it requires. Read the terms that explain ownership, fees, withdrawal timing, and what happens if the group changes its membership. If a product is described as regulated, verify the provider and the product with the relevant regulator.

For a SACCO, SASRA publishes current [licensed and authorised society lists](https://www.sasra.go.ke/regulated-saccos/). The correct list depends on the activity and category. A list entry is a starting check, not a substitute for reading the SACCO’s own member terms.

## A simple monthly close

At the end of each month, reconcile the opening balance, contributions, approved payments, fees, and closing balance. Have another member review the totals. Share a short report that shows the amounts and the supporting references, then keep the report with the meeting minutes.

The strongest digital ledger is the one members actually use. Start with a small set of fields, keep the process visible, and review it together. A tool can make the numbers easier to find. The group still has to decide what the numbers mean and how the money may be used.`
  },
  "inflation-proof-savings": {
    title: "How to Protect the Buying Power of Your Savings",
    description:
      "Inflation changes what a balance can buy. Learn how to compare cash needs, interest, fees, access, and investment risk without chasing a promised inflation-proof return.",
    category: "Money",
    subTags: ["inflation", "savings", "personal-finance"],
    coverImage: "/editorial/inflation-market.jpg",
    coverImageAlt: "Custard apples for sale at Marikiti market in Mombasa, Kenya",
    coverImageCredit:
      "Photo by Ingeborg Korme via Unsplash, used under the Unsplash License. https://unsplash.com/photos/a-pile-of-green-custard-apples-at-a-market-cZgGw0QNziY",
    content: `A bank balance tells you how many shillings you have. It does not tell you how much those shillings will buy later. Inflation is a broad increase in prices over time, measured through a basket of goods and services. The Central Bank of Kenya explains how changes in the Consumer Price Index are used to measure inflation, while the underlying CPI data is produced by the Kenya National Bureau of Statistics.

That national measure is useful context, but it is not a personal cost-of-living calculator. Your own spending may be more exposed to rent, food, transport, school fees, medicine, or another category. A household that spends heavily on a category rising faster than the overall index can feel a different squeeze from the headline rate.

## Compare what money earns with what it costs to hold

When a savings product pays interest, compare the return with the fees, tax treatment, inflation, and the time you need the money. A simple approximation is the quoted return minus inflation, but the exact real return is calculated as (1 + return) divided by (1 + inflation), minus 1. This is a way to understand past or hypothetical numbers, not a promise about future results.

For example, if a product earned 4 percent over a period when prices rose 6 percent, the balance grew in shillings while its buying power still fell. The result is before any product fees or tax that may apply. Always check the statement and the product documents for how the quoted rate is calculated and whether it is gross or net.

The [CBK inflation series](https://www.centralbank.go.ke/statistics/inflation-rates/) and the [KNBS statistical releases](https://www.knbs.or.ke/?wpdmpro=leading-economic-indicators) are useful places to check published data. Make a note of the month and measure you are comparing. A 12-month rate and an annual average are not the same series.

## Match the account to the date you need the money

Start with your next known costs. Rent due next month, a school payment, stock for a business, or an emergency repair should not depend on selling a volatile investment at a convenient time. Keep the near-term amount somewhere you understand, with access that matches the due date.

Then set a separate goal for money you do not expect to need soon. For each possible account or investment, write down the provider, regulator, underlying assets, charges, tax treatment, withdrawal process, and main risks. A product name that includes words like “growth” or “yield” does not tell you those details.

## A practical order for reviewing savings

1. **Protect the basics.** Keep bill money and an emergency reserve accessible. Avoid locking the whole buffer into a product with notice periods or penalties.
2. **Deal with expensive debt.** Compare the cost of borrowing with the likely return from saving. Paying down a costly balance can be more valuable than chasing a headline yield, but keep enough cash for essentials.
3. **Compare regulated choices.** Read the prospectus or account terms, not just an advertisement. Check fees, withdrawal timing, and whether the return can change.
4. **Spread risk thoughtfully.** Do not put money you cannot afford to lose into a product you do not understand. Diversification can reduce some risks, but it cannot guarantee a return.
5. **Review at a steady pace.** Revisit your plan when income, costs, or goals change. Checking balances every day can encourage reactions to short-term movement without improving the plan.

## Do not buy the word “inflation-proof”

No ordinary savings account or investment can promise to preserve purchasing power in every period. Cash is useful for certainty and access. Investments may offer a chance of a higher return, but they bring different risks and can lose value. The right balance depends on when the money is needed and what loss the household can tolerate.

The useful question is not “Which product beats inflation every year?” It is “What job does this money have, and what trade-off am I willing to accept?” Keep a clear record of the answer, compare net results over time, and update the plan when the facts change.`
  },
  "tech-fintech-micro-yields-2026": {
    title: "Before You Put Spare Cash in an App, Check These Details",
    description:
      "A savings feature is more than a rate on a screen. Check who holds your money, how the product is regulated, what it costs, and when you can withdraw.",
    category: "Tech",
    subTags: ["fintech", "digital-savings", "consumer-protection"],
    coverImage: "/editorial/digital-savings.jpg",
    coverImageAlt: "A person holding a phone with a mobile payment app on screen",
    coverImageCredit:
      "Photo by SumUp via Unsplash, used under the Unsplash License. https://unsplash.com/photos/a-person-holding-a-cell-phone-in-their-hand-z6NLKuIFkqE. The interface shown is not M-Pesa or Shilingi.",
    content: `A phone app can make it easy to move a small amount out of a spending wallet and into a savings or investment product. The screen may show a balance, a goal, or an expected return. Before switching on an automatic transfer, find out what the feature actually does after the money leaves your wallet.

“Savings” is a useful product description, but it does not identify the legal structure. A feature might be a bank deposit, a money market fund, a SACCO account, an investment account, or a payment instruction to another provider. These products have different regulators, risks, access rules, and treatment if the provider has a problem.

## 1. Identify the provider and the product

Look beyond the app brand. Find the name of the institution that holds or invests the money, and the name of the licensed manager or custodian where relevant. Ask which regulator oversees that activity. If the feature is a collective investment scheme, use the [Capital Markets Authority licensee register](https://licensees.cma.or.ke/licenses/15/) to check the authorised firms and products. For a SACCO, check the relevant [SASRA register](https://www.sasra.go.ke/regulated-saccos/). If the feature claims to be a bank deposit, confirm the institution and read the deposit terms.

Do not assume that regulation of one company covers every feature in its app. The technology company, payment provider, investment manager, bank, and custodian can be different organisations. The terms should explain who is responsible for each part.

## 2. Find out what the displayed return means

Ask whether the figure is a target, a recent past rate, a gross rate, or a net amount after charges and tax. Check how often it changes and whether it depends on the amount you save. If the app shows a daily estimate, find the product document that explains how the number is calculated.

Do not compare two offers by the largest number on the screen. Compare what you would receive after fees over the same period, and check whether the rate is guaranteed. For investment products, a past return does not guarantee a future one.

## 3. Read the withdrawal rules

Check the minimum withdrawal, cut-off time, settlement time, and any notice period or penalty. A balance can look available in an app while a transfer to your bank or mobile wallet takes longer. Test the normal process with a small amount before making a large deposit, if the provider allows it.

Also read what happens if your phone is lost, your SIM changes, the app is unavailable, or you want to close the account. Keep a statement or confirmation outside the app so you can reconcile your records later.

## 4. Add up every charge

Look for account, management, transfer, withdrawal, inactivity, and early-exit charges. A small recurring fee can make a noticeable difference on a small balance. Check whether a payment fee is charged by the app, the underlying provider, or your mobile money service.

## 5. Understand the risks and keep control

An investment is not the same as cash in a bank account. The product’s assets can lose value, and access can be limited by its terms. Do not send money to a personal number or account when the official instructions direct payment to a named institution. Never share your PIN or one-time code with a support agent.

Automating a savings habit can be helpful when the amount and date fit your budget. Start with a sum that will not interfere with rent, food, transport, or debt payments. Recheck the statement after the first transfer. The best feature is not the one with the loudest promise. It is the one whose provider, costs, risks, and exit route you can explain before you commit your money.`
  },
  "markets-policy-interest-rate-shifts": {
    title: "What a Central Bank Rate Change Means for Borrowers and Savers",
    description:
      "The Central Bank Rate can influence market rates, but it does not reset every loan or savings product automatically. Here is what to check after an MPC decision.",
    category: "Markets",
    subTags: ["central-bank", "interest-rates", "markets"],
    coverImage: "/editorial/central-bank-rate.jpg",
    coverImageAlt: "CBK Pension Towers rising above Nairobi buildings",
    coverImageCredit:
      "Photo by Jay Omari via Unsplash, used under the Unsplash License. https://unsplash.com/photos/cbk-pension-towers-in-nairobi-nP2uJp_xWAo. The image shows CBK Pension Towers, not the Central Bank headquarters.",
    content: `When the Central Bank of Kenya changes or holds its Central Bank Rate, headlines often suggest that borrowing and saving rates will move next. The policy rate matters, but a decision by the Monetary Policy Committee does not change every bank loan, deposit, Treasury security, or money market fund by the same amount or on the same day.

The CBK describes the CBR as a signal of monetary policy and a base for its monetary policy operations. Movements in the rate can influence short-term interest rates. The route from a policy decision to a household’s loan or savings account depends on the product, its contract, market conditions, and the provider’s pricing.

## What happened in the latest decision

On 9 December 2026, the MPC retained the CBR at 8.75 percent. A hold is still a decision. It tells markets that the committee kept the policy setting unchanged at that meeting. It does not mean every rate in the economy is fixed, and it does not predict the next MPC decision.

The official [CBR history](https://centralbank.go.ke/statistics/central-bank-rate-cbr) lists past decisions and dates. The CBK’s [monetary policy page](https://centralbank.go.ke/monetary-policy/) explains the role of the MPC and the purpose of policy. For the reason behind a specific decision, read the MPC statement itself rather than relying only on a headline.

## If you have a loan

Start with your signed loan agreement or current statement. Check whether the rate is fixed or variable, which benchmark is used, how often the lender can change it, and how much notice it must give. A change in the CBR alone is not enough to calculate your next instalment.

If the lender has notified you of a new rate, ask for the calculation in writing. Compare the old and new repayment, total interest over the remaining term, and any fees for refinancing. If a monthly payment is already tight, contact the lender before missing a payment and ask what options exist. Do not borrow more because you expect a policy decision to lower your cost later.

For a variable-rate loan, a simple household plan is to test whether the budget still works if the instalment rises. Keep the difference in a buffer while you check the contract. For a fixed-rate loan, review the reset date or end of the fixed period so a later change does not catch you by surprise.

## If you are saving or investing

Ask your bank or fund manager whether a product rate has changed, when the change takes effect, and whether the figure is before fees and tax. Compare the net amount, not just the advertised percentage. For a Treasury bill, use the current auction results and terms. Its yield is set through the auction, so it is not simply the CBR copied into a new product.

For a money market fund, review the latest fact sheet and prospectus. The portfolio, fees, and valuation affect its return. A recent yield is historical information, not a promise. Keep money needed for near-term bills in a product whose withdrawal timing fits those bills.

## A short checklist for MPC days

1. Read the CBK statement and note the meeting date and decision.
2. Check your own loan contract or savings product terms.
3. Ask the provider for any actual change to your rate, fee, or instalment.
4. Compare the net cost or return with an alternative that has similar risk and access.
5. Update your budget only when a change applies to your account.

Interest-rate news is useful context, not a personal instruction to buy, sell, or refinance. The next step depends on the terms of the product you already have and the dates when you need your money.`
  },
  "sacco-dividends-versus-money-market-funds-where-to-put-your-bonus": {
    title: "SACCO Savings or a Money Market Fund? Compare Before Moving Your Bonus",
    description:
      "A SACCO and a money market fund serve different needs. Compare access, regulation, return calculation, borrowing terms, and fees before committing a lump sum.",
    category: "Wealth",
    subTags: ["sacco", "money-market-funds", "bonus-planning"],
    coverImage: "/editorial/sacco-vs-mmf.jpg",
    coverImageAlt: "Calculator and blank paper on a desk beside a pen",
    coverImageCredit:
      "Photo by Mediamodifier via Unsplash, used under the Unsplash License. https://unsplash.com/photos/black-calculator-beside-black-pen-on-white-printer-paper-I3HPUolh5hA",
    content: `A lump sum can make it tempting to compare a SACCO and a money market fund by one figure: the announced dividend or the latest yield. That comparison leaves out the questions that matter when you need the money. How quickly can you withdraw it? What does the return apply to? What are the fees? Are you joining a product whose rules and risks you understand?

A SACCO is a member-owned cooperative. The exact accounts, access, and benefits depend on the society and its member rules. A money market fund is a collective investment scheme that invests in short-term instruments. It is not a bank account, and its return is not guaranteed. The two products can be useful for different jobs, so compare the specific account or fund documents rather than assuming one category always pays more.

## First, decide when the money is needed

Write down the next date the bonus may be needed: school fees, rent, an emergency, a business purchase, or a planned asset. Do not put money needed soon into a product whose withdrawal terms you have not checked. Keep enough accessible cash for known bills and a reasonable emergency reserve before deciding what to invest or contribute.

Some SACCO deposits are withdrawable through a front office account. Other member deposits may be locked or refundable only when a member exits, subject to the rules and any loan guarantees. SASRA explains these distinctions in its [member FAQs](https://www.sasra.go.ke/frequently-asked-questions/). Read the rules for the specific SACCO and account. Do not assume every deposit has the same access conditions.

Money market fund withdrawals also depend on the provider’s cut-off time and settlement process. Review the prospectus and current fact sheet. A screen showing a balance does not guarantee that cash will reach your bank or mobile wallet on the same day.

## Then compare returns on the same basis

For a SACCO, find out which balances can earn interest or dividends, how the society calculates them, when a payment is approved, and what happens if a member joins or deposits late in the year. A rate announced at an annual meeting is not necessarily a guaranteed rate for the next year.

For a fund, check whether the quoted yield is gross or net of management fees, whether withholding tax applies, how often the yield changes, and what assets the fund holds. The [CMA register of collective investment schemes](https://licensees.cma.or.ke/licenses/15/) helps you check the manager and scheme. Read the prospectus for charges, risks, and redemption rules.

Do not use an old comparison table for a decision today. Rates, fees, tax rules, product terms, and licences can change. Ask for dated documents from both providers and put the figures on the same period and after-cost basis.

## Include borrowing, but do not overstate it

Some SACCOs offer members access to loans under their own eligibility, collateral, guarantee, and pricing rules. A borrowing benefit may matter if you have a specific plan and understand the repayment obligation. It is not free return. Before joining for a loan, request the current loan terms, total repayment, guarantor requirements, and what happens if you leave the society.

A money market fund does not create a SACCO-style member loan entitlement. It can still be useful for money that needs a more defined redemption route, but the fund’s investments can carry risk and the redemption timing is governed by its documents.

## Use this comparison before transferring

| Question | SACCO account | Money market fund |
| --- | --- | --- |
| Who oversees it? | Check the society’s category and current SASRA status | Check the scheme and manager on the CMA register |
| How do I get money out? | Read the account rules, exit terms, and loan conditions | Read cut-off, settlement, and redemption terms |
| How is return decided? | Check the society’s rules and annual approval process | Check the portfolio, fees, tax, and current fact sheet |
| What else matters? | Membership, shares, guarantors, and member rights | Market risk, management, custody, and fund documents |

SASRA publishes [current licensed and authorised SACCO lists](https://www.sasra.go.ke/regulated-saccos/). Verify the society before sending money. For a fund, verify both the manager and the specific scheme. A listing is an important check, but you should still read the terms and understand the product.

The practical choice may be to split the bonus by purpose: keep upcoming bills liquid, then compare the remaining amount against a SACCO goal or a regulated investment. Avoid making a transfer because a deadline or dividend headline creates pressure. Take time to verify the documents, calculate what you would receive after costs, and keep a copy of the decision and payment confirmation.`
  },
};
