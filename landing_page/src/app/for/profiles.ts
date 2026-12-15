export const profiles = {
 designers: {
 title:'Graphic design invoice template',
 intro:'Quote a design package, separate approved revisions and download an editable invoice. Try a brand identity project with two rounds of feedback included.',
 image:'04-invoice', heading:'What should you bill for the third round?',
 fields:['Package price ($)','Approved extra minutes','Revision rate ($/hour)'], defaults:[900,90,80],
 rule:'Add only approved extra minutes × hourly rate ÷ 60 to the package price.',
 rows:['Brand identity · two rounds included','Extra revisions'], example:'A $900 logo package includes two rounds. The client approves another 90 minutes at $80/hour. Show $900 for the package and $120 for the change. If they already paid a $450 deposit, the remaining balance is $570.',
 advice:'List the files you will deliver, such as SVG and PNG. Identify the approved version and reference the usage rights in your agreement. Keep a correction to your own export separate from a new client request.',
 message:'The package includes two revision rounds. A new color direction would take about 90 minutes at $80 per hour. Can you approve up to $120 before I start?',
 questions:[['What goes on a graphic design invoice?','Include both parties, an invoice number, issue and due dates, deliverables, fees, credits, applicable tax and payment instructions. Identify the design milestone so the client can match it to the brief.'],['Should I charge for every revision?','Follow the signed scope. Ask for approval before starting extra work. Set extra minutes to zero when changes are covered.']],
 link:'/invoice-generator',action:'Create a PDF invoice',caption:'Use the invoice dashboard to check which design milestones have been paid.'
 },
 developers:{
 title:'Time tracking for developers',
 intro:'Turn coding, review and testing time into one clear invoice line per ticket. Keep internal admin out of the bill and download a reusable time log.',
 image:'03-review',heading:'How much is this ticket worth?',
 fields:['Implementation (min)','Review and QA (min)','Internal admin (min)','Hourly rate ($)'], defaults:[95,25,15,90],
 rule:'Add approved implementation and QA minutes before dividing by 60. Internal admin is excluded.',
 rows:['API-42 · implementation','API-42 · review and QA','Internal admin · excluded'],example:'A checkout retry fix took 95 minutes to implement and 25 to test. At $90/hour the client pays $180. A separate 15-minute internal planning call brings your workday to 135 minutes while the invoice stays at two hours.',
 advice:'Start a new session when you change tickets. Stop the timer before an unrelated interruption. On the invoice, describe the outcome and include the issue number. Leave private repository links, credentials and customer data out.',
 message:'API-42 · Fixed duplicate checkout requests and added a retry test. Implementation took 95 minutes and verification took 25 minutes. Total billable time was 2 hours.',
 questions:[['Is code review billable?','Count review when the contract covers it. Move excluded minutes to the internal field. Never count a meeting twice when it overlaps with a running timer.'],['How do I convert minutes to decimal hours?','Divide total minutes by 60. For example, 75 minutes equals 1.25 hours. Keep the original minutes until you calculate the final amount.']],
 link:'/pomodoro-timer',action:'Start a focus timer',caption:'Check ticket descriptions and durations in Recent Sessions before billing.'
 },
 consultants:{
 title:'Consulting invoice template',
 intro:'Build a monthly retainer invoice with included hours and approved overages. Download the editable spreadsheet or create a PDF for your client.',
 image:'02-clients',heading:'Has this month’s retainer run over?',
 fields:['Monthly fee ($)','Included hours','Approved hours worked','Extra rate ($/hour)'],defaults:[1500,10,12.5,175],
 rule:'Charge the base fee plus hours above the allowance × extra rate. This example assumes no rollover.',
 rows:['Monthly advisory retainer','Approved overage'],example:'A $1,500 retainer covers ten hours. Six hours of workshops, four of research and two and a half of follow-up use 12.5 hours. At $175 per extra hour, add $437.50. If the retainer was prepaid, only the overage remains due.',
 advice:'Use one service period per invoice. State the allowance, show the hours used and reference the written approval for extra work. Attach a short activity summary so procurement can reconcile the amount.',
 message:'We have used the ten hours included this month. The follow-up analysis needs another 2.5 hours at $175 per hour. May I proceed with a cap of $437.50?',
 questions:[['How do I invoice consulting services?','List your business and client details, invoice number, service dates, purchase order if required, base fee, additional hours, tax, credits and payment terms.'],['What if I work fewer hours?','For a fixed availability retainer, the base fee usually stays the same. Check your agreement for credits or rollover. For hourly contracts, bill the actual approved hours instead.']],
 link:'/invoice-generator',action:'Create a PDF invoice',caption:'Review hours and revenue by client before reconciling the retainer.'
 }
}
export type Role=keyof typeof profiles
