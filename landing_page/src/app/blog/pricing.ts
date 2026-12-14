export const pricing = [
  {
    slug:"freelance-day-rate", topic:"Day rates", title:"How do you calculate a freelance day rate?",
    summary:"Multiply your hourly target by the hours you can sell in a day. Add direct costs you’ll absorb. State how long the booking lasts and what happens if the client needs more time.",
    intro:"A studio wants to book you from 9 am to 5 pm for a photo shoot. An hour for lunch and another hour for your own admin leave six hours for client work. At $80 an hour, the work is worth $480. A $40 equipment rental brings the quote to $520 before tax.",
    caption:"One shoot at $80 per billable hour with $40 of equipment", columns:["Billable time","Labour","Day quote"],
    rows:[["5 hours","$400","$440"],["6 hours","$480","$520"],["7 hours","$560","$600"]],
    result:"Six billable hours × $80 + $40 rental = $520.",
    sections:[
      ["Should a day rate always cover eight hours?","Define the booking first. A client who buys exclusive availability may reasonably expect you to reserve the full day, including waiting time. A client buying a specific deliverable may care only about the result. Decide whether you are selling a block of time or a finished job before using the calculator."],
      ["What if your hourly rate already includes expenses?","Leave recurring overhead out of the extra costs box if your rate already covers it. Add the rental only if it belongs to this job and you will pay for it. When the client rents the equipment directly, remove the $40 from your quote."],
      ["How do you quote the day in writing?","“The $520 booking covers six hours on set and the agreed camera rental. Lunch is excluded. Please confirm extra on-set time in writing at $80 an hour. Editing and delivery are quoted separately.” Replace these example terms with the ones you and your client agree to."],
      ["How much should a half day cost?","If a three-hour shoot leaves you free to sell the afternoon, $240 plus the rental may work. If travel takes the afternoon too, pricing at half your labour fee could leave three hours unsold. Check the calendar before promising a half-day discount."],
      ["How can you check the price afterwards?","Log setup, shooting, travel and delivery separately. If the booking took eight working hours, the $520 less rental left $60 per hour. Check which tasks ran long before you change the next quote."]
    ]
  },
  {
    slug:"freelance-rush-fee",topic:"Rush work",title:"How much should you charge for a rush job?",
    summary:"Estimate the extra cost of the deadline, then agree on a flat fee or a percentage of the work being rushed. A 25% fee on $600 adds $150, bringing the quote to $750.",
    intro:"A client asks you to finish a presentation tomorrow instead of Friday. You need to move a review meeting and book a proofreader at short notice. Before picking a percentage, check whether you can still deliver what you promised your other clients.",
    caption:"Three possible premiums on a $600 presentation",columns:["Example rate","Extra fee","New quote"],
    rows:[["10%","$60","$660"],["25%","$150","$750"],["50%","$300","$900"]],
    result:"These are examples. There is no single rush percentage that fits every project.",
    sections:[
      ["How do you set a minimum fee?","Suppose rearranging the work takes an hour worth $80 and the proofreader charges $70 extra. You need $150 to cover that disruption. Divide $150 by the original $600 fee to get 25%. If the cost is fixed, quoting the $150 directly can be clearer."],
      ["What if only one part is urgent?","Imagine the first ten slides cost $200 and the rest can wait until Friday. A 25% premium on the urgent portion adds $50, making the whole project $650. Use $200 as the base in the calculator and add the untouched $400 separately."],
      ["What should you say to the client?","“The original Friday delivery is still available for $600. I can deliver by 4 pm tomorrow for $750 if I receive final copy and written approval by noon today. The additional $150 covers rescheduling and priority proofreading. Which option works for you?” Include the time zone for remote work."],
      ["How should the invoice show the rush fee?","Keep the base service and agreed premium on separate lines. Reference the approval date and delivery deadline. If you missed your own deadline, discuss a remedy with the client before charging anything extra."],
      ["When should you decline?","If the reviewer cannot respond in time, a higher fee will not fix the schedule. Offer a smaller first delivery, keep the original deadline or decline. Track the extra hours afterwards to see whether the premium covered your cost."]
    ]
  },
  {
    slug:"project-profit-margin",topic:"Profitability",title:"How do you calculate profit margin on a freelance project?",
    summary:"Subtract project costs from revenue, then divide the profit by revenue and multiply by 100. Include a value for your own time to see whether a fixed fee met your target.",
    intro:"A website project paid $2,000. You spent 20 hours on it and value your time at $60 an hour. Fonts, hosting and a specialist cost $300. Counting your time leaves $500 of economic profit, or 25% of revenue.",
    caption:"Same $2,000 fee and $300 expenses at $60 per hour",columns:["Hours","Profit","Margin"],
    rows:[["15","$800","40%"],["20","$500","25%"],["25","$200","10%"]],
    result:"Five extra hours cost $300 of profit and reduce margin by 15 percentage points.",
    sections:[
      ["Why include the cost of your own time?","If you subtract only the $300 paid to suppliers, you have $1,700 left to cover your labour and profit. That is $85 per hour across 20 hours. Valuing labour at $60 per hour shows how much remains above that target. This is a planning estimate, distinct from taxable profit."],
      ["What is the difference between markup and margin?","With $1,500 of costs and $500 of profit, markup is $500 divided by $1,500, or about 33.3%. Margin uses the $2,000 selling price as its denominator and comes to 25%. Check which figure a spreadsheet expects before entering a percentage."],
      ["How do you quote for a target margin?","Divide expected costs by one minus the target margin as a decimal. For $1,500 of costs and a 30% target, divide by 0.70. Round up to $2,142.86. Multiplying costs by 1.30 would give $1,950 and a margin of only about 23.1%."],
      ["Which expenses should you include?","Use the fee you earn before subtracting costs. Include project-specific purchases, subcontractors and payment fees once. Exclude taxes you collect for the authorities. If your labour rate includes overhead, avoid adding the same overhead again."],
      ["Where does margin usually disappear in this example?","Compare estimated and actual hours by task. If the extra five hours were revisions, propose a revision limit for the next quote. If the work was routine testing, allow more time for it from the start."]
    ]
  },
  {
    slug:"billable-utilization-rate",topic:"Work planning",title:"How do freelancers calculate billable utilization?",
    summary:"Divide billable hours by total hours worked and multiply by 100. If you work 40 hours and can bill 26 of them, your billable utilization is 65%.",
    intro:"Two freelancers can both invoice 26 hours and have very different weeks. One worked 32 hours and the other worked 40. Looking at the hours behind the invoice helps you decide whether you need more client work, a higher rate or less admin.",
    caption:"One 40-hour week split by activity", columns:["Activity","Hours","Share"],
    rows:[["Billable client work","26","65%"],["Sales and proposals","8","20%"],["Admin and training","6","15%"]],
    result:"26 ÷ (26 + 8 + 6) × 100 = 65% billable utilization.",
    sections:[
      ["What goes in the denominator?","For this measure, use all time actually worked, including unpaid meetings, proposals and bookkeeping. Leave out lunch, holidays and other time off. Some agencies divide by available capacity instead. Label the denominator before comparing your numbers with theirs."],
      ["Do fixed-price projects count?","For planning, count hours spent delivering paid work under a fixed fee if that is the rule you choose. Record time lost to unpaid rework separately. Keep the rule consistent so the trend reflects a change in work rather than a change in definitions."],
      ["What is a good utilization rate?","Start with your own revenue requirement. For a weekly target of $2,100 at $75 per hour, you need 28 billable hours. Over 40 working hours that requires 70%. Your actual 26 hours produce $1,950, a $150 gap before expenses."],
      ["Should you try to bill every hour?","Sales work creates future projects and bookkeeping helps you collect payment. Look for a specific improvement instead. If two hours went to rebuilding invoices from memory, record tasks during the week and test whether that reduces Friday admin."],
      ["How do you calculate the monthly figure?","Add the month’s billable hours and divide by the month’s total hours. A 10-hour week billed at 100% and a 40-hour week billed at 50% combine to 30 out of 50 hours, or 60%. Averaging the two percentages would incorrectly give 75%."]
    ]
  },
  {
    slug:"freelance-scope-creep",topic:"Client communication",title:"How do you charge for extra work outside a freelance contract?",
    summary:"Compare the request with the agreed scope. If it adds work, estimate the extra hours, state the fee and revised deadline, and get written approval before starting.",
    intro:"Your quote covers a homepage and a contact page. The client asks for a pricing page too. It will take three hours to design and one hour to test and hand over. At $75 an hour, the extra page costs $300.",
    caption:"Cost of one additional pricing page at $75 per hour",columns:["Task","Time","Fee"],
    rows:[["Design","3 hours","$225"],["Testing","45 min","$56.25"],["Handover","15 min","$18.75"]],
    result:"Four additional hours at $75 per hour add $300 to the original fee.",
    sections:[
      ["Is it a revision or a new deliverable?","Correcting a broken contact form you agreed to deliver is part of completing that work. A separate pricing page may fall outside a two-page brief. Read the deliverables, revision allowance and change process before deciding. If the language is unclear, agree on the boundary together."],
      ["What does a change request look like?","“Change 03 — pricing page. The current booking covers the homepage and contact page. I can add a pricing page for $300 including design, testing and handover. This moves delivery from Thursday to Friday. Please reply ‘Approved’ to confirm the fee and date before I start.” Follow any formal approval process required by your contract."],
      ["What if the budget is fixed?","Offer a trade. The client could replace a planned section with a short pricing block, keep the original scope, or book the extra page later. Document what you removed and whether the original deadline still works."],
      ["How do you track the approved work?","Create a separate task label such as “Change 03 — pricing page” and record the time spent on each stage. Save the written approval with the estimate. For an hourly cap, pause when you approach the limit and ask before exceeding it."],
      ["What goes on the invoice?","Show the approved change as a separate line and reference its date. A $1,200 original fee plus the $300 change makes $1,500 before payments and tax. If the $300 was a fixed fee, don’t charge the same four hours again."]
    ]
  }
];
