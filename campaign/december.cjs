// Run from landing_page with node /path/to/december.cjs DAY. No network access required.
const fs=require('fs'), day=Number(process.argv[2]), root='src/app/blog/', base='https://www.focusbill.me';
const formulas=[
['Compare hourly and fixed fees',[['Actual minutes',45],['Hourly rate ($)',80],['Fixed quote ($)',160]],'(m,r,f)=>usd(m*r/60)+" hourly · "+usd(f)+" fixed"'],
['Check an approved revision',[['Extra minutes approved and worked',30],['Minutes already invoiced',0],['Hourly rate ($)',80]],'(m,b,r)=>b>m?"Check previously invoiced minutes":usd((m-b)*r/60)+" remaining"'],
['Calculate the balance',[['Invoice total ($)',1200],['Payments allocated ($)',450],['Credits ($)',0]],'(t,p,c)=>t<p+c?"Check overpayment or credit":usd(t-p-c)+" due"'],
['Estimate review cost',[['Review minutes',30],['Hourly rate ($)',96],['Approved cap ($)',48]],'(m,r,c)=>usd(m*r/60)+(m*r/60>c?" · above cap, seek approval":" · within cap")'],
['Compare next year’s rates',[['Current rate ($)',80],['New rate ($)',92],['Hours',10]],'(a,b,h)=>!a?"Enter a positive starting rate":((b/a-1)*100).toFixed(1)+"% change · "+usd(b*h)+" new total"'],
['Calculate a combined invoice',[['Next retainer ($)',1000],['Approved extra minutes',140],['Credit minutes',0],['Extra hourly rate ($)',90]],'(f,m,c,r)=>usd(f+Math.max(0,m-c)*r/60)+" combined before tax"'],
['Plan your billable days',[['Annual revenue ($)',90000],['Billable days',150],['Billable hours per day',6]],'(t,d,h)=>!d||d>365||!h||h>24?"Check days and hours":usd(t/d)+" per day · "+usd(t/d/h)+" per hour"']
];
const all=[
 {
  "day": 19,
  "p": {
   "slug": "gpt-63-astra-freelance-billing",
   "topic": "AI and pricing",
   "title": "GPT-6.3 Astra cut the work to 45 minutes. What can you bill?",
   "summary": "Bill $60 for 45 minutes at $80 an hour. If the client agreed to $160 for the finished work, that price can still stand. Check the agreement before invoicing.",
   "intro": "OpenAI’s GPT-6.3 Astra announcement raises a practical question for freelancers. Suppose a café asks you to update a menu in two languages. You estimate two hours. With permission to use AI, you draft the changes quickly, check every price and deliver in 45 minutes. The owner asks why the bill still says $160. What can you show them?",
   "caption": "One menu update under two different agreements",
   "columns": [
    "Client agreement",
    "Calculation",
    "Fee"
   ],
   "rows": [
    [
     "Hourly estimate",
     "2 h × $80",
     "$160"
    ],
    [
     "Actual hourly work",
     "0.75 h × $80",
     "$60"
    ],
    [
     "Fixed deliverable",
     "1 menu",
     "$160"
    ]
   ],
   "result": "The $100 difference comes from the contract. This example is hypothetical, not an Astra speed test.",
   "sections": [
    [
     "What counts in the 45 minutes?",
     "Allow 10 minutes to read the brief and prepare the files, 15 to edit the draft and 20 to verify prices, accents and line breaks. These are active tasks within the agreed scope. If you leave the desk while a model runs, separate that wait from your work unless your agreement covers it."
    ],
    [
     "Did the client approve a price or a ceiling?",
     "“Up to two hours at $80” sets a ceiling. “$160 for a bilingual menu, including one proof” sets a price for a result. Search your accepted proposal for the actual wording. If the thread only says “sounds fine,” confirm what the client understood before sending the invoice."
    ],
    [
     "What should the hourly invoice say?",
     "“Bilingual menu update, including price verification and print proof, 0.75 hours at $80, $60.” In FocusBill, pick the client and project before you begin. Compare the saved time with the proof you delivered. Keep the original estimate in your notes so it cannot be mistaken for time worked."
    ],
    [
     "What if the client prefers a predictable price?",
     "Offer a choice for the next update. “I can bill the time at $80 per hour, capped at two hours, or quote $160 for both versions with one proof and same-day delivery. Which works better for you?” Agree before starting. A quick turnaround may be valuable even when the hands-on work is short."
    ],
    [
     "Can I send the menu to an AI service?",
     "Check the contract, confidentiality terms and approved tools first. A public menu and a confidential launch price list deserve different treatment. If permission is missing, use a manual workflow. FocusBill records the client work independently of the writing tool."
    ]
   ]
  },
  "linkedin": "A café approves “up to two hours” for a menu change. You finish in 45 minutes. Would you send a $160 invoice?\n\nAt $80 an hour, I’d send $60. If we had agreed on $160 for the finished bilingual menu, I’d send $160. The words in the proposal decide it.\n\nWith GPT-6.3 Astra in the news, we put both versions of the invoice side by side.",
  "pin": [
   "AI billing",
   "45 minutes",
   "$60 or $160?",
   "Hourly work~$60",
   "Fixed brief~$160",
   "How to bill AI-assisted work after GPT-6.3 Astra",
   "Save these two invoice examples for the next time AI shortens a job. See how to tell an hourly cap from a fixed quote and explain the difference to a client."
  ],
  "ref": [
   "fixed-price-vs-hourly",
   "OpenAI’s GPT-6.3 Astra announcement",
   "https://openai.com/index/introducing-gpt-6-3-astra/"
  ]
 },
 {
  "day": 21,
  "p": {
   "slug": "year-end-unbilled-work",
   "topic": "Year-end billing",
   "title": "Find unbilled December work before clients close for the holidays",
   "summary": "Match each delivered revision to a time entry and an invoice line. Check the scope before adding a charge, then ask the client when their final payment run closes.",
   "intro": "A designer opens her sent folder and finds three files labelled “final.” One was a correction she owed the client. One was included in the original price. The third was a new format the client approved by email. Only one belongs on a new invoice. A search for missing minutes alone would have overstated the bill.",
   "caption": "December revision check at $80 per hour",
   "columns": [
    "Delivered item",
    "Evidence",
    "Extra fee"
   ],
   "rows": [
    [
     "Typo correction",
     "Own error",
     "$0"
    ],
    [
     "Second proof",
     "Included",
     "$0"
    ],
    [
     "Extra poster size",
     "Approved 30 min",
     "$40"
    ]
   ],
   "result": "The right adjustment is $40. Keep the other two entries for project costing.",
   "sections": [
    [
     "Where should I look first?",
     "Open your sent mail, file history and calendar for the period since your last invoice. Search for “also”, “one more size” and “quick call”. Write down a delivery date and file name for each request. File timestamps help locate work but rarely prove how long it took."
    ],
    [
     "How do I prevent a duplicate charge?",
     "In FocusBill, review the project’s time logs beside the most recent invoice. A line called “December artwork” might already include the poster. Check its supporting detail before adding another line. If two sessions overlap, reconcile them against your notes."
    ],
    [
     "What belongs in the worksheet?",
     "Copy this row for every candidate. “Date / request / approval link / delivered file / actual minutes / invoice reference / decision.” For the poster, enter “17 Dec / A3 export / email 16 Dec / poster-A3.pdf / 30 / none / invoice $40.” Leave uncertain amounts pending."
    ],
    [
     "What if I missed the timer?",
     "Use a contemporaneous record such as a documented call duration if the agreement allows it. When a reliable duration is unavailable, explain the gap and ask for approval of a fixed amount. Never turn the interval between two emails into a timesheet."
    ],
    [
     "What do I send before the office closes?",
     "“Hi Jo, I have one approved A3 adaptation to invoice for $40. Is there a purchase order or submission cutoff for your final December payment run? I can send the file and approval together.” If the cutoff has passed, confirm the next run and keep the agreed invoice terms."
    ]
   ]
  },
  "linkedin": "Three files named “final”. Only one extra charge.\n\nA typo I introduced? Mine to fix. A second proof in the quote? Already covered. A new poster size approved at $80 an hour? Thirty minutes adds $40.\n\nBefore your client closes for the holidays, try this five-minute check against your last invoice.",
  "pin": [
   "December audit",
   "3 revisions",
   "1 extra fee",
   "Included~$0",
   "New format~$40",
   "Year-end freelance invoice checklist for missed revisions",
   "Save a seven-column worksheet for checking emails, time entries and invoices before the holidays. Spot a missed charge without billing twice."
  ],
  "ref": [
   "freelance-scope-creep",
   "QuickBooks year-end checklist",
   "https://quickbooks.intuit.com/learn-support/en-global/help-article/year-end-processes/quickbooks-online-year-end-guide-checklist/L12AH6Ukb_ROW_en"
  ]
 },
 {
  "day": 23,
  "p": {
   "slug": "invoice-partial-payment",
   "topic": "Getting paid",
   "title": "How to show a partial payment on an invoice without billing twice",
   "summary": "Keep the original invoice number, show the amount received and its date, then state the remaining balance. A $450 payment against $1,200 leaves $750 due.",
   "intro": "Imagine your client forwards a bank receipt and asks for “a new invoice for the rest.” Before creating a second sale, ask whether accounts payable needs an updated balance, a payment receipt or a separate milestone invoice. Those documents solve different problems.",
   "caption": "Example account statement for invoice FB-214",
   "columns": [
    "Date",
    "Entry",
    "Balance"
   ],
   "rows": [
    [
     "4 Dec",
     "Invoice $1,200",
     "$1,200"
    ],
    [
     "18 Dec",
     "Paid $450",
     "$750"
    ],
    [
     "23 Dec",
     "Payment request",
     "$750"
    ]
   ],
   "result": "The reminder changes nothing in the ledger. Only the payment reduces the balance.",
   "sections": [
    [
     "What should the client receive?",
     "Send a statement tied to FB-214. Include the business and customer names, currency, original total, cleared receipts, credits, outstanding amount and agreed due date. If your invoicing system locks issued records, preserve the original and attach a separate statement. Follow local rules for formal adjustments."
    ],
    [
     "Can I copy a payment acknowledgment?",
     "“Hi Sam, thank you for the $450 received on 18 December against FB-214. The remaining balance is $750, due on 4 January under our agreement. Please use FB-214 as the payment reference. I’ve attached the updated statement.” Replace the date with the actual terms."
    ],
    [
     "What if the transfer covers two invoices?",
     "Ask for a breakdown. If the client allocates $300 to FB-214 and $150 elsewhere, FB-214 still has $900 outstanding. Record both allocations against the same bank reference so the full $450 can be traced without counting it twice."
    ],
    [
     "Is a deposit the same thing?",
     "A deposit agreed before delivery may have its own document and tax treatment. Here the full invoice already exists. Check whether the original total already reflects a deposit before subtracting anything. An installment schedule can also specify several due dates."
    ],
    [
     "How do I close the record?",
     "Use FocusBill’s invoice list to find the original work and reference. Keep a record of each cleared receipt in your bookkeeping system. Mark the invoice paid only once the full balance is settled. If a payment is reversed, reconcile the bank record before chasing the client."
    ]
   ]
  },
  "linkedin": "“Can you send another invoice for the remaining $750?”\n\nA second invoice might make the client’s books show $1,950 of work on a $1,200 job. First ask whether they need an updated statement against the original invoice.\n\nHere’s the exact email I’d send after a $450 payment.",
  "pin": [
   "Partial payments",
   "$1,200 billed",
   "$750 still due",
   "Received~$450",
   "Remaining~$750",
   "Partial payment invoice example and client email",
   "Save a copyable balance reminder and see how to handle one transfer split across two invoices. Includes a remaining balance calculator."
  ],
  "ref": [
   "deposit-invoice-example",
   "Stripe’s guide to partial payments",
   "https://docs.stripe.com/invoicing/partial-payments"
  ]
 },
 {
  "day": 25,
  "p": {
   "slug": "bill-ai-code-review",
   "topic": "AI and development",
   "title": "Can a freelancer bill for reviewing AI-generated code?",
   "summary": "Yes, when the agreement covers review and testing. Record the active work, describe the risk you checked and show what passed. Ask before exceeding the approved budget.",
   "intro": "A client asks for a coupon field in a checkout. A coding assistant produces a patch in minutes. The discount looks correct on screen, but what happens if a shopper refreshes after payment? A developer who only reads the generated summary could miss a second application of the coupon. Here is how to make review time visible.",
   "caption": "Illustrative checkout review at $96 per hour",
   "columns": [
    "Check",
    "Minutes",
    "Fee"
   ],
   "rows": [
    [
     "Read permissions and diff",
     "10",
     "$16"
    ],
    [
     "Run discount cases",
     "15",
     "$24"
    ],
    [
     "Document results",
     "5",
     "$8"
    ]
   ],
   "result": "30 minutes of approved review costs $48. An unattended build is excluded.",
   "sections": [
    [
     "Which checks belong in the brief?",
     "Agree on acceptance criteria before the first edit. In this example the code must reject an expired coupon, apply a valid one exactly once and preserve the correct total after refresh. Ask how the client wants refunds and combined promotions handled. Each new rule may add work."
    ],
    [
     "What proof should I keep?",
     "Use a short test record with the input, expected result, actual result and build reference. For a $100 basket with a 10% coupon, the first total and refreshed total should both be $90 before tax. A second drop to $81 shows the discount ran twice. Record the failure and rerun after the fix."
    ],
    [
     "Can I bill for fixing an AI mistake?",
     "Check the warranty and rework clauses. If the agreed price already includes a tested checkout, correcting a defect may be your responsibility. Additional compatibility tests requested after sign-off may be a separate task. Get approval before treating them that way."
    ],
    [
     "How should I request approval?",
     "“The patch is ready. I recommend up to 30 minutes at $96/hour to test expired codes, duplicate discounts and refresh behavior. The maximum is $48. May I proceed?” If approved, start a FocusBill session under the client’s project and label it with the test set."
    ],
    [
     "What does the client need to see?",
     "Send one sentence with the result and a link to the approved test record. Keep secrets and customer data out of the invoice. Use a sandbox with sample orders and follow the client’s AI policy. A model’s summary alone cannot demonstrate that the payment flow works."
    ]
   ]
  },
  "linkedin": "A $100 basket. A 10% coupon. Refresh the page and the total becomes $81.\n\nThat extra $9 is why “the patch is ready” and “we tested the checkout” are two different promises.\n\nHere’s how to scope 30 minutes of review, get approval and show the client exactly what passed.",
  "pin": [
   "AI code review",
   "The $90 test",
   "Why $81 fails",
   "One discount~$90",
   "Applied twice~$81",
   "Billing for AI code review with a checkout test example",
   "Save three checkout checks and an approval message for freelance development projects. Price active review time with a calculator."
  ],
  "ref": [
   "hourly-invoice-example",
   "GitHub’s guide to agentic engineering",
   "https://github.blog/ai-and-ml/github-copilot/beyond-code-generation-a-developers-guide-to-agentic-engineering/"
  ]
 },
 {
  "day": 27,
  "p": {
   "slug": "freelance-rate-increase-letter",
   "topic": "Client communication",
   "title": "Freelance rate increase letter for 2027 with two email templates",
   "summary": "State the new rate, its effective date and which work it covers. Give the client a clear choice about future work and honor existing commitments.",
   "intro": "A client has a monthly budget of $800. Raising your hourly rate from $80 to $92 sounds like a $12 conversation. For a buyer who books ten hours, the real decision is whether to approve another $120 or reduce the work. Put that decision in the email.",
   "caption": "Two ways to keep the relationship at $92 an hour",
   "columns": [
    "Option",
    "Hours",
    "Total"
   ],
   "rows": [
    [
     "Current plan",
     "10",
     "$800"
    ],
    [
     "Keep hours",
     "10",
     "$920"
    ],
    [
     "Keep near budget",
     "8.5",
     "$782"
    ]
   ],
   "result": "The increase is 15%. At 8.5 hours the client has $18 left in the budget.",
   "sections": [
    [
     "How much notice should I give?",
     "Read the renewal and notice clauses first. If you send a message on December 27, a January 1 start leaves only a few days. Choose a later date that meets the agreement and gives the client a realistic approval window. The examples below assume February 1 is permitted."
    ],
    [
     "Email for a regular client",
     "“Hi Alex, from February 1, 2027, my proposed rate for new design requests is $92 an hour. Your current project stays at the signed price. Ten hours per month would come to $920. If you’d like to stay under $800, I can reserve 8.5 hours and prioritize the newsletter. Which option fits your plans?”"
    ],
    [
     "Email for a returning project client",
     "“Hi Noor, thanks for asking about the spring catalog. My rate for new bookings from February 1 is $92 an hour. I estimate six hours for the existing layout, or $552. I’ll confirm the scope with you before starting. Would you like a fixed quote for the full catalog instead?”"
    ],
    [
     "What if they ask for the old rate?",
     "Ask which deliverable matters most. Cutting a meeting, reducing revision rounds or batching requests may preserve the result within budget. If the client needs all ten hours, avoid promising the same scope in less time without evidence."
    ],
    [
     "How do I avoid changing past invoices?",
     "Save written acceptance and export or retain the prior records before changing billing settings. Review the first new session in FocusBill against the approved rate. Check an older session separately so you can catch any discrepancy before invoicing."
    ]
   ]
  },
  "linkedin": "Your client hears “15% increase” and opens a spreadsheet. Save them the trouble.\n\nAt $92 an hour, ten hours cost $920. If their cap is $800, offer 8.5 hours for $782 and name the work that fits.\n\nWe wrote two emails you can adapt before your next renewal.",
  "pin": [
   "2027 rates",
   "$80 to $92",
   "A 15% raise",
   "10 hours~$920",
   "8.5 hours~$782",
   "Freelance rate increase letter for 2027 with two examples",
   "Copy two client emails and compare a larger budget with a smaller scope. Calculate the impact of changing your hourly rate."
  ],
  "ref": [
   "freelance-hourly-rate",
   "FocusBill’s hourly rate worksheet",
   "https://www.focusbill.me/blog/freelance-hourly-rate"
  ]
 },
 {
  "day": 29,
  "p": {
   "slug": "retainer-invoice-overage",
   "topic": "Retainers",
   "title": "How to invoice a January retainer and December overage",
   "summary": "Separate next month’s prepaid work from last month’s approved extra hours. Label each service period and subtract any usable credits before calculating the balance.",
   "intro": "A studio prepays $1,000 for ten hours each month. Its December log shows 12 hours and 20 minutes. The buyer expects a January invoice for $1,000. Sending a bare total of $1,210 invites a question that two clear lines could answer.",
   "caption": "Sample invoice where combined billing is allowed",
   "columns": [
    "Service period",
    "Basis",
    "Amount"
   ],
   "rows": [
    [
     "January 2027",
     "10 h prepaid",
     "$1,000"
    ],
    [
     "December 2026",
     "140 min at $90/h",
     "$210"
    ],
    [
     "Invoice total",
     "Before tax",
     "$1,210"
    ]
   ],
   "result": "The December base fee was already paid. Charging those ten hours again would duplicate $1,000.",
   "sections": [
    [
     "How do I calculate a 20-minute fraction?",
     "Subtract the 600 included minutes from 740 eligible minutes. Multiply the remaining 140 by $90 and divide by 60. Entering 2.20 hours instead would produce $198. That is $12 short because 0.20 of an hour is only 12 minutes."
    ],
    [
     "What if the client has rollover time?",
     "Check whether the credit is valid for December and whether it applies before the overage. A 30-minute credit leaves 110 extra minutes, or $165. The combined invoice becomes $1,165. Record which balance you used so the credit cannot roll forward twice."
    ],
    [
     "What if only one extra hour was authorized?",
     "At $90 an hour, include $90 of approved overage if the contract permits. Hold the other 80 minutes for discussion. Send the request history and ask the client to confirm whether those tasks fall inside the original scope. A time log documents work but cannot grant permission."
    ],
    [
     "Can I use two invoices instead?",
     "Yes, if the agreement and local requirements allow it. A buyer may require separate purchase orders or a different fiscal period for each charge. Ask accounts payable before combining them. Keep separate references for each document."
    ],
    [
     "What should accompany the invoice?",
     "“January reserves ten hours. December’s approved additional work covers the launch fixes on 16 and 18 December. I’ve attached the time breakdown and approval.” Review the December project entries in FocusBill and include only the relevant detail."
    ]
   ]
  },
  "linkedin": "Typing 2.20 hours for 2 hours and 20 minutes costs you $12 at $90 an hour.\n\nThe fix is simple. Keep all 140 minutes until the last step. Multiply by $90 and divide by 60.\n\nOur January retainer example also shows where to put a December overage and how to apply a rollover credit.",
  "pin": [
   "Retainer math",
   "2 h 20 min",
   "Worth $210",
   "Decimal error~$198",
   "Exact minutes~$210",
   "Retainer invoice example with extra hours and rollover",
   "Use this two-line retainer invoice to separate prepaid hours from approved overages. See exactly how a 30-minute credit changes the total."
  ],
  "ref": [
   "monthly-retainer-hours",
   "FocusBill’s monthly retainer worksheet",
   "https://www.focusbill.me/blog/monthly-retainer-hours"
  ]
 },
 {
  "day": 31,
  "p": {
   "slug": "freelance-income-plan-2027",
   "topic": "Annual planning",
   "title": "2027 freelance income calculator based on billable days",
   "summary": "Divide your annual revenue target by the days you expect to invoice. For $90,000 across 150 billable days, you need an average of $600 per day before costs and taxes.",
   "intro": "Start with last year’s calendar. Pick four normal weeks and mark the days you actually invoiced. If you worked five days but billed three, building next year’s plan around five paid days assumes every proposal, sales call and admin task will disappear.",
   "caption": "Illustrative 2027 capacity plan",
   "columns": [
    "Step",
    "Calculation",
    "Result"
   ],
   "rows": [
    [
     "Available days",
     "46 weeks × 5",
     "230 days"
    ],
    [
     "Nonbillable time",
     "230 minus 80",
     "150 days"
    ],
    [
     "Required rate",
     "$90,000 ÷ 150",
     "$600/day"
    ]
   ],
   "result": "At six billable hours per paid day the target is $100 per billable hour.",
   "sections": [
    [
     "How do I count half days?",
     "Choose one standard day length. If yours is six hours, two three-hour client sessions equal one billable day even when they occur on different dates. Add the eligible hours first and divide once. Use FocusBill’s client logs to check your estimate against completed work."
    ],
    [
     "What should the annual target include?",
     "Work backward from the business revenue you need. For example, $78,000 for owner compensation and reserves plus $12,000 of overhead gives a $90,000 sales target. This simplified total is before personal taxes. Check your own costs and tax obligations separately."
    ],
    [
     "What if January starts slowly?",
     "Try 135 paid days instead of 150. The same $90,000 target needs about $666.67 per day. At the original $600 rate you would bring in $81,000, leaving a $9,000 gap. Decide whether to raise future quotes, book more paid days or revise the goal."
    ],
    [
     "How do I price a fixed project?",
     "For a three-day assignment, $600 per day gives a starting point of $1,800 before separate expenses. Include briefing, revisions and handoff in the estimate. A fourth day at the same fixed price brings the realized rate down to $450."
    ],
    [
     "What should I check each month?",
     "Write down revenue earned, money collected, billable days and remaining booked work. Divide remaining target revenue by remaining billable capacity. Keep late payments on a separate cash-flow list so a collection delay does not distort the price of your next project."
    ]
   ]
  },
  "linkedin": "What happens if you lose 15 billable days next year?\n\nAt $600 a day, that’s a $9,000 gap. To keep a $90,000 target across 135 days, your average day needs to earn about $667.\n\nTry your own numbers before you quote the first project of 2027.",
  "pin": [
   "2027 planning",
   "$90,000 goal",
   "How many days?",
   "150 days~$600/day",
   "135 days~$667/day",
   "2027 freelance income calculator and billable day planner",
   "Plan a realistic day rate from paid workdays, annual revenue and hours per day. Save the worksheet for your January pricing review."
  ],
  "ref": [
   "freelance-day-rate",
   "FocusBill’s freelance day-rate guide",
   "https://www.focusbill.me/blog/freelance-day-rate"
  ]
 }
];
const item=all.find(x=>x.day===day);if(!item)throw Error('Choose 19,21,23,25,27,29,31');
const {p,pin,linkedin,ref}=item,{slug}=p,date='2026-12-'+day,idx=all.indexOf(item),[title,fields,compute]=formulas[idx];
const read=f=>fs.readFileSync(f,'utf8'), write=(f,v)=>fs.writeFileSync(f,v), json=JSON.stringify;
function change(f,needle,repl){const s=read(f);if(!s.includes(needle))throw Error('Review '+f+' at '+needle);write(f,s.replace(needle,()=>repl))}
const file=root+'[slug]/page.tsx',guides=root+'guides.ts',calc=root+'Calculator.tsx';
if(!read(file).includes('const releases:')){
 change(file,'const published = "2026-12-14";','const releases: Record<string,string[]> = {\n};');
 change(file,'const image =','const published=releases[p.slug]?.[0] ?? "2026-12-14";\n  const image = releases[p.slug] ? "/guides/"+p.slug+".svg" :');
 change(file,'const interactive=pricing','const release=releases[p.slug], published=release?.[0] ?? "2026-12-14";\n  const interactive=!!release || pricing');
 change(file,'14 December 2026','{published.slice(-2)} December 2026');
 change(file,'</article>','{release && <p><a className="underline text-emerald-300" href={release[2]}>{release[1]}</a></p>}\n    </article>');
}
if(!read(guides).includes('"'+slug+'"')){
 change(file,'const releases: Record<string,string[]> = {','const releases: Record<string,string[]> = {\n  '+json(slug)+': '+json([date,ref[1],ref[2]])+',');
 change(file,'const groups = [','const groups = [\n  '+json([slug,ref[0]])+',');
 change(guides,'export const guides = [','export const guides = [\n'+json(p,null,2)+',\n');
 change(calc,'const tools:Record<string,Tool>={','const tools:Record<string,Tool>={\n '+json(slug)+':{title:'+json(title)+',fields:'+json(fields)+',compute:'+compute+'},');
 change('public/sitemap.xml','</urlset>','  <url><loc>'+base+'/blog/'+slug+'</loc><lastmod>'+date+'</lastmod></url>\n</urlset>');
}
const accent=['#4ff2c1','#ffe195','#96dbff','#ffa991','#e0bbff','#8cf0ed','#d6f678'][idx];
function graphic(v){
let h=v?1500:500;
function label(x,y,size,str,color='#ffffff',weight=700,anchor='start'){return '<text x="'+x+'" y="'+y+'" font-family="DejaVu Sans, sans-serif" font-size="'+size+'" font-weight="'+weight+'" fill="'+color+'" text-anchor="'+anchor+'">'+str+'</text>'}
let out='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="'+h+'" viewBox="0 0 1000 '+h+'"><title>'+pin[5]+'</title><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#06143c"/><stop offset="1" stop-color="#153ca2"/></linearGradient></defs><rect width="1000" height="'+h+'" fill="url(#g)"/>';
for(let i=0;i<14;i++)out+='<circle cx="960" cy="10" r="'+(45+i*21)+'" fill="none" stroke="'+accent+'" stroke-opacity=".22" stroke-width="2"/>';
out+=label(60,v?120:70,v?39:26,'FocusBill    /    '+pin[0],accent);
out+=label(55,v?370:188,v?98:64,pin[1])+label(55,v?495:272,v?94:64,pin[2],accent);
for(let j=0;j<2;j++){let [k,n]=pin[j+3].split('~'),x=v?60:60+j*453,y=v?690+j*240:330;
out+='<rect x="'+x+'" y="'+y+'" width="'+(v?880:425)+'" height="'+(v?216:125)+'" rx="24" fill="#fff" fill-opacity=".1"/>'+label(x+30,y+(v?70:44),v?39:24,k,'#e4edff',400)+label(x+30,y+(v?164:99),v?74:42,n);}
if(v)out+=label(60,1310,42,'Try the calculator →',accent)+label(60,1390,32,'www.focusbill.me', '#fff',400);
return out+'</svg>'}
write('public/guides/'+slug+'.svg',graphic(false));
const dir='campaign-'+day;fs.mkdirSync(dir,{recursive:true});write(dir+'/pin.svg',graphic(true));
const url=base+'/blog/'+slug, link=s=>url+'?utm_source='+s+'&utm_medium=organic_social&utm_campaign=dec26_'+slug;
write(dir+'/post.json',json({date,url,p,source:ref[2],linkedin:linkedin+'\n\n'+link('linkedin')+'\n\n#Freelancing #FocusBill',pinterest:{title:pin[5],description:pin[6],alt:pin.slice(0,5).join('. ').replaceAll('~',' '),link:link('pinterest')}},null,2));
