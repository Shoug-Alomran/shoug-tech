"""FIN420 questions for Chapter 1. Major 1 also covers Chapters 6 and 13, which have no slides yet."""
from . import MATCH, MCQ, NUM, ORDER, SCENARIO, SHORT, TF

QUIZZES = {
"01-investments-background-and-issues": {"minutes": 45, "blurb": "Assets, market roles, the investment process, the players and the 2008 crisis.", "items": [
    MCQ("Which of these is a financial asset?", "A corporate bond", "An office tower", "A patent in use", "A delivery truck", why="A bond is a claim on the firm's income. The others help produce goods and services.", tag="Assets"),
    MCQ("All sectors' balance sheets are added together. What remains?", "Real assets", "Financial assets", "Bank deposits", "Government bonds", why="Each financial asset cancels against someone's liability.", tag="Assets"),
    MCQ("What promise does a fixed-income security make?", "A specified cash flow", "A share of ownership", "A rising price", "A vote at meetings", why="Debt pays a specified cash flow over a specific period.", tag="Securities"),
    MCQ("A contract pays more as the price of wheat rises. What kind of security is it?", "Derivative", "Equity", "Fixed-income", "Deposit", why="Its payoff depends on another asset's value.", tag="Securities"),
    MCQ("A worker buys shares now to spend the money in retirement. Which market role is this?", "Consumption timing", "Risk allocation", "Informational role", "Separation of ownership", why="Securities move consumption from the present to the future.", tag="Market roles"),
    MCQ("A promising firm's share price rises and it raises capital easily. Which market role is this?", "Informational role", "Consumption timing", "Risk allocation", "Agency control", why="Prices direct capital to companies with the best prospects.", tag="Market roles"),
    MCQ("Which of these reduces agency problems?", "The threat of a takeover", "A larger company jet", "Fewer board meetings", "Fixed pay for life", why="A takeover could replace managers who perform badly.", tag="Agency"),
    MCQ("An investor first sets 70% stocks and 30% bonds, then looks at individual shares. Which approach is this?", "Top-down", "Bottom-up", "Passive only", "Technical", why="Starting from asset classes is top-down.", tag="Process"),
    MCQ("Which activity belongs to active management?", "Searching for underpriced shares", "Holding every share in the market", "Never changing the weights", "Avoiding all research", why="Active managers look for mispricing or forecast trends.", tag="Active vs. passive"),
    MCQ("Which group is described as net savers?", "Households", "Business firms", "Governments", "Investment banks", why="Firms are net borrowers, and governments can be either.", tag="Players"),
    MCQ("Which institution specializes in helping firms sell new securities?", "Investment bank", "Pension fund", "Hedge fund", "Insurance company", why="Investment bankers work in the primary market.", tag="Players"),
    MCQ("Which part of a commercial bank's balance sheet is unusually small compared with other firms?", "Real assets", "Financial assets", "Deposits", "Total liabilities", why="Only 0.8% of bank assets are real.", tag="Players"),
    MCQ("Who paid the ratings agencies that rated CDOs?", "The issuers", "The government", "The homeowners", "The investors", why="Being paid by issuers put pressure on them to give high ratings.", tag="Crisis"),
    MCQ("Which rule limits banks' trading for their own profit?", "Volcker Rule", "Sarbanes-Oxley Act", "Case-Shiller Index", "TED spread", why="It's part of Dodd-Frank.", tag="Regulation"),
    TF("In the 2022 household balance sheet, financial assets were larger than real assets.", True, "66.8% against 33.2%.", tag="Assets"),
    TF("The slide's 25% figure means that stock portfolios fall by a quarter each year.", False, "It means they lose money in about one year out of four.", tag="Risk-return"),
    TF("Venture capital mainly finances new firms.", True, "Private equity is the broader term for investing in privately held companies.", tag="Players"),
    TF("Under \"originate to hold\", lenders sold their mortgages quickly.", False, "They kept them. The new way was originate to distribute.", tag="Crisis"),
    TF("Sarbanes-Oxley was passed in response to the 2008 mortgage crisis.", False, "It answered accounting scandals such as Enron. Dodd-Frank answered 2008.", tag="Regulation"),
    TF("If markets are efficient, a passive strategy makes sense.", True, "Prices already reflect information, so searching for mispricing rarely pays.", tag="Active vs. passive"),
    MATCH("Match each crisis term to its meaning.", [("MBS", "Claim on a pool of mortgages"), ("CDO", "Loan pool divided into tranches"), ("CDS", "Insurance against default"), ("Systemic risk", "Trouble spreading between markets")], tag="Crisis"),
    MATCH("Match each player to its role.", [("Business firms", "Net borrowers"), ("Households", "Net savers"), ("Commercial banks", "Intermediaries"), ("Investment banks", "Primary market specialists")], tag="Players"),
    ORDER("Put these events in order.", ["Lenders make weak mortgage loans", "Loans are pooled into securities", "House prices fall and defaults rise", "Fannie Mae and Freddie Mac enter conservatorship", "The government lends to AIG", "The Dodd-Frank Act is passed"], tag="Crisis"),
    NUM("A bank has total assets of $500 billion and liabilities of $455 billion. What is its net worth as a percentage of assets?", 9, "%", "(500 − 455) ÷ 500 = 9%", tag="Balance sheet", pts=2),
    NUM("Real assets are 53,984 and total assets are 162,686. What percentage of household assets is real?", 33.2, "%", "53,984 ÷ 162,686 = 33.2%", tol=0.3, tag="Balance sheet", pts=2),
    SCENARIO("Manager trouble", "Orbit Co. has thousands of shareholders. Its CEO spends company money on a private club and takes little risk, because the CEO's pay never changes.", [
        MCQ("What is this conflict called?", "An agency problem", "A systemic risk", "A tranche conflict", "A primary offering", why="The manager's interests differ from the owners'."),
        MCQ("Which feature of large companies makes it possible?", "Separate owners and managers", "High turnover of its products", "Too many bondholders", "Low market prices", why="Separation of ownership and management allows it."),
        SHORT("Suggest two ways to reduce the problem.", [("Performance-based pay", ["performance", "pay", "compensation", "bonus", "shares"]), ("Board or takeover threat", ["board", "takeover", "fire", "replace"])],
              "Link the CEO's pay to performance, and let the board, or the threat of a takeover, replace a poor manager."),
    ], tag="Agency"),
    SHORT("Explain the difference between the primary and secondary markets.", [("Primary: new securities, issuer gets the money", ["new", "issue", "first"]), ("Secondary: existing securities among investors", ["existing", "among investors", "between investors", "already", "other investor"])],
          "The primary market sells newly issued securities, and the issuer receives the money. The secondary market trades existing securities among investors.", tag="Players"),
    SHORT("Name the two fees taken from the homeowner's payment before it reaches the MBS investor.", [("Servicing fee", ["servic"]), ("Guarantee fee", ["guarant"])], "The servicing fee and the guarantee fee.", tag="Crisis"),
]},
}

EXAMS = {
"major-1": {"minutes": 45, "blurb": "Practice for the Chapter 1 part of Major 1: multiple choice, short answers and essay-style questions.", "items": [
    MCQ("A country prints more shares and bonds but builds nothing new. What happens to its domestic net worth?", "It stays the same", "It doubles", "It falls to zero", "It equals its debt", why="Only real assets count.", tag="Assets"),
    MCQ("A cautious investor buys a bank CD while a bold one buys shares. Which market role allows this?", "Risk allocation", "Consumption timing", "Informational role", "Corporate governance", why="Each investor picks a preferred level of risk.", tag="Market roles"),
    MCQ("An asset offers a high return with no extra risk. What do competitive markets predict?", "Buyers push its price up", "Its return keeps rising", "Nobody wants to buy it", "Its risk disappears", why="Demand raises the price until the extra return is gone.", tag="Competitive markets"),
    MCQ("Why did the slides ask whether auditors were watchdogs or consultants?", "They sold advice to clients", "They worked for the government", "They owned stock exchanges", "They refused to sign accounts", why="Consulting income created a conflict, as with Arthur Andersen and Enron.", tag="Governance"),
    MCQ("Bank A's net worth is 9% of assets and Firm B's is 55%. Both lose 10% of their asset value. What happens?", "Bank A becomes insolvent", "Firm B becomes insolvent", "Both become insolvent", "Neither is affected", why="A 10% loss is more than Bank A's 9% cushion.", tag="Balance sheet"),
    MCQ("Which of these is an example of decentralized finance?", "Peer-to-peer lending", "A savings bank branch", "A pension fund", "A stock exchange floor", why="It connects lenders and borrowers without a middleman.", tag="Fintech"),
    MCQ("What does a wide TED spread suggest?", "Banks see each other as risky", "House prices are rising", "Treasury bills are worthless", "Inflation has ended", why="LIBOR rises above the T-bill rate when banks fear lending to each other.", tag="Crisis"),
    TF("Private equity means investing in companies that aren't publicly traded.", True, "These are privately held companies.", tag="Players"),
    TF("Governments are always net borrowers.", False, "It depends on tax revenue and spending.", tag="Players"),
    TF("ESG investing considers environmental, social and governance factors.", True, "It adds these factors to investment decisions.", tag="ESG"),
    TF("Security selection usually has more effect on return than asset allocation.", False, "Asset allocation is the primary determinant.", tag="Process"),
    MATCH("Match each law or index to its purpose.", [("Sarbanes-Oxley Act", "Improve corporate accounting"), ("Dodd-Frank Act", "Reform finance after 2008"), ("Case-Shiller Index", "Track house prices"), ("Volcker Rule", "Limit proprietary trading")], tag="Regulation"),
    NUM("A household has real assets of 900,000, financial assets of 600,000 and debts of 450,000. What is its net worth?", 1050000, "", "900,000 + 600,000 − 450,000 = 1,050,000", tol=500, tag="Balance sheet", pts=2),
    SCENARIO("The mortgage machine", "SwiftLoan approves mortgages without checking income and sells each one within a week. The loans are pooled and cut into slices, and the riskiest-looking pool still gets a top rating.", [
        MCQ("Which model does SwiftLoan follow?", "Originate to distribute", "Originate to hold", "Buy and hold", "Peer-to-peer lending", why="It sells loans instead of keeping them."),
        MCQ("What are the slices called?", "Tranches", "Swaps", "Shares", "Spreads", why="CDOs divide payments into tranches."),
        SHORT("Why does SwiftLoan have little reason to check borrowers?", [("It doesn't keep the default risk", ["sell", "sold", "risk", "not keep", "doesn't keep", "pass"])], "It sells the loans, so someone else bears the loss if borrowers default."),
        SHORT("Why might the rating be too high?", [("The agency is paid by the issuer", ["paid", "issuer", "pressure", "conflict", "fee"])], "Ratings agencies are paid by the issuers, who pressure them for high ratings."),
    ], tag="Crisis"),
    SHORT("Essay practice: explain how the change in housing finance led to the 2008 crisis. Cover lending standards, securities, credit default swaps and systemic risk.",
          [("Weak lending standards", ["documentation", "standard", "weak", "nonconforming", "loan-to-value", "adjustable", "subprime"]),
           ("Pooling into MBS or CDOs with high ratings", ["mbs", "mortgage-backed", "cdo", "securitiz", "pool", "rating"]),
           ("CDS sold without enough backing", ["cds", "credit default", "aig", "insurance"]),
           ("Systemic risk: losses spread between leveraged institutions", ["systemic", "spread", "spill", "leverag", "domino"])],
          "Lenders moved from holding loans to selling them, so standards fell: little documentation, high loan-to-value ratios and adjustable rates. The loans were pooled into MBS and CDOs that received high "
          "ratings from agencies paid by the issuers. Firms such as AIG sold credit default swaps far beyond what they could pay. When house prices fell and defaults rose, highly leveraged institutions "
          "suffered losses together, and the trouble spread from market to market.", tag="Essay", rows=8),
    SHORT("Essay practice: compare active and passive management. Say what each believes, what each does, and which one an efficient market favors.",
          [("Belief: prices fair vs. some mispriced", ["fair", "mispric", "undervalu", "wrong price"]), ("Action: hold diversified vs. search or time the market", ["hold", "diversif", "forecast", "search", "find", "timing"]), ("Efficient markets favor passive", ["efficient", "passive makes", "favor passive", "favour passive"])],
          "Passive managers believe prices are fair, so they buy and hold a diversified portfolio at low cost. Active managers believe some securities are mispriced and search for them or forecast the market. "
          "In an efficient market, prices already reflect information, so passive management is favored.", tag="Essay", rows=6),
]},
}
