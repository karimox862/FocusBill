import {guides} from "./guides";
export const posts = [...guides,
  {
    slug: "hourly-invoice-example",
    topic: "Invoicing",
    title: "How do you invoice a client for hourly work?",
    summary: "List each task, its date, the time worked and the agreed rate. Add up the charges, subtract any deposit and show the balance and due date.",
    intro: "Imagine you’re a freelance designer finishing a logo. Your client wants to see how a two-and-a-half-hour job breaks down. Here’s a sample you can copy into an invoice.",
    caption: "Logo refresh · 7–9 December · $60 per hour",
    columns: ["Work delivered", "Time", "Fee"],
    rows: [["7 Dec · Drew three logo options", "75 min", "$75"], ["8 Dec · Updated the palette", "45 min", "$45"], ["9 Dec · Tested two typefaces", "30 min", "$30"]],
    result: "150 minutes ÷ 60 × $60 = $150 before tax",
    sections: [
      ["What should appear above the tasks?", "Add your business details, the client’s billing details, a unique invoice number and the issue date. If the client gave you a purchase order number, include it so the accounts team can match the invoice to the job."],
      ["How do you show a deposit?", "Suppose the client already paid $50. Show the full $150 service total, a separate $50 payment received and $100 still due, assuming no tax applies. This keeps the record of your hours intact. Check the invoice and tax rules where you operate."],
      ["What should the payment request say?", "For an invoice issued on 10 December with an agreed 14-day payment period, try this wording. “Thanks for reviewing the logo options. Invoice FB-104 covers the design work delivered 7–9 December. After your $50 deposit, the remaining $100 is due by 24 December. Please use FB-104 as the payment reference.”"],
      ["What do you check before sending?", "Compare the dates with your last invoice, check the rate against the agreement and open the PDF to inspect the totals. Keep the time log with your copy in case the client asks how you reached the amount."]
    ]
  },
  {
    slug: "round-billable-time",
    topic: "Time tracking",
    title: "Should freelancers round billable time to 15 minutes?",
    summary: "Only use quarter-hour rounding if your agreement allows it. Record actual minutes first. Rounding every task can produce a very different invoice from rounding the daily total.",
    intro: "A client sends three revisions in one day. You spend 7 minutes changing a headline, 8 minutes replacing an image and 11 minutes checking the mobile layout. At $80 an hour, what should you charge?",
    caption: "Same 26 minutes of work · three possible agreements",
    columns: ["Method", "Billed", "Fee"],
    rows: [["Exact time", "26 min", "$34.67"], ["Round the day up once", "30 min", "$40"], ["Round each task up", "45 min", "$60"]],
    result: "Rounding each task up adds $25.33 compared with exact time.",
    sections: [
      ["Why does the total change?", "Each task is shorter than 15 minutes. If you round each one up, you bill three full quarters of an hour. If you add the minutes first, 26 minutes rounds up to two quarters. Rounding to the nearest quarter is a different rule again. Seven minutes rounds to zero when considered alone."],
      ["How do you convert minutes without rounding twice?", "Multiply the total minutes by the hourly rate and divide by 60. For the exact-time example, 26 × $80 ÷ 60 gives $34.666… . Round the final money amount to $34.67. Entering 0.43 hours instead gives $34.40."],
      ["What can you put in your proposal?", "For exact time, try “I log each task in minutes and calculate the invoice from the total minutes worked at the agreed hourly rate.” If you use a minimum, list its size, when it applies and whether it resets per task or per day. Get agreement before starting."],
      ["What if the contract says nothing?", "Keep the actual time log. Ask your client to agree on a rule before applying an increase. For a disputed entry, share the original task durations alongside your calculation."]
    ]
  },
  {
    slug: "freelance-hourly-rate",
    topic: "Pricing",
    title: "How much should you charge per hour as a freelancer?",
    summary: "Add your target annual pay, business expenses and reserves. Divide that amount by the hours you expect to bill clients each year. This gives you a starting rate.",
    intro: "Say you want $48,000 in annual pay before personal taxes. You budget $8,000 for software, services and other costs, plus a $4,000 buffer. You need $60,000 in yearly revenue. The next question is how many hours you can actually sell.",
    caption: "$60,000 annual target · 46 working weeks",
    columns: ["Billable hours/week", "Hours/year", "Rate*"],
    rows: [["15", "690", "$86.96"], ["20", "920", "$65.22"], ["25", "1,150", "$52.18"]],
    result: "*Minimum hourly rates rounded up to the next cent.",
    sections: [
      ["Which hours count?", "Take a typical 32-hour workweek. Subtract five hours for finding clients, three for admin and four for learning or gaps between projects. That leaves 20 billable hours if you can fill them with paid work. Allow for holidays and sick days when choosing the number of working weeks."],
      ["How do you test the estimate?", "Track four normal weeks. If you bill 16, 22, 18 and 20 hours, your average is 19. At 46 weeks that gives you 874 billable hours. Divide $60,000 by 874 and round up to $68.65. Repeat this after a quiet period to see how much the estimate changes."],
      ["How does this work for a fixed fee?", "A $700 project that takes ten hours earns $70 per hour before expenses. Two extra hours of revisions bring that down to $58.33. Include meetings and revisions in your estimate and specify how many rounds the price covers."],
      ["When should you change your quote?", "Compare your starting rate with what clients will pay, the value of the work and your actual costs. If a quote falls short, consider reducing the scope or changing the timeline before promising a lower price. Adapt the figures for local taxes and benefits."]
    ]
  }
];
