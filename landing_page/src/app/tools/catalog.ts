export const catalog = {
 'salary-to-hourly':{name:'Salary to hourly calculator',topic:'Pay',title:'Salary to Hourly Calculator | Compare Paid and Worked Hours',summary:'Compare gross pay per scheduled hour with pay per hour actually worked after paid leave. Include regular unpaid extra hours.',formula:'Scheduled rate = annual salary ÷ (weekly hours × 52). Effective rate uses weeks worked and extra hours.',example:'At $62,400 a year for 40 hours a week, scheduled pay is $30 per hour. With four paid weeks off and five extra hours each working week, $62,400 ÷ 2,160 is $28.89.',question:'Should I subtract unpaid leave?',answer:'Use the gross amount you actually expect to receive for the year. The weeks off field here assumes paid leave.',limit:'This comparison excludes tax, benefits and additional overtime pay. It does not determine a legal pay rate.',link:'/tools/overtime-calculator',action:'Compare overtime pay'},
 'project-profitability':{name:'Freelance project profitability calculator',topic:'Pricing',title:'Project Profit Calculator | Include Your Own Time',summary:'Find your effective hourly earnings, break-even fee and profit after allowing for your time.',formula:'Economic profit = fee minus expenses minus hours × target hourly rate.',example:'A $900 project with $120 of expenses leaves $780. After 15 hours at a $50 target, the surplus is $30. One more hour turns it into a $20 shortfall.',question:'Should revisions count?',answer:'Include calls, revisions and admin even if you cannot bill them separately. Add any subcontractor costs to expenses.',limit:'A planning estimate before tax. The allowance for your own time is not a tax deduction.',link:'/blog/freelance-day-rate',action:'Plan a day rate'},

 'minutes-to-decimal-hours':{
 name:'Minutes to decimal hours calculator',topic:'Time entries',title:'Minutes to Decimal Hours Calculator | Add Multiple Entries',
 summary:'Divide total minutes by 60 to get decimal hours. Paste a list of sessions to see the exact total and how much rounding each entry would change it.',
 formula:'Total decimal hours = sum of all minutes ÷ 60.',
 example:'Three 20-minute calls take 60 minutes. Rounded separately they add up to 0.99 hours. Rounding once gives 1.00 hour, a difference of 36 seconds.',
 question:'How many hours is 135 minutes?',
 answer:'135 minutes is 2.25 hours. Two hours use 120 minutes. The remaining 15 minutes are a quarter of an hour.',
 limit:'Use whole minutes separated by commas, spaces or line breaks. Follow your billing agreement for rounding. For hours and minutes together, use the clock converter.',
 link:'/tools/time-to-decimal-calculator',action:'Convert hours and minutes or reverse a decimal entry'
 },
 'hourly-to-daily-rate':{
 name:'Hourly to daily rate converter',topic:'Day bookings',title:'Hourly to Daily Rate Converter | Compare Paid and Reserved Hours',
 summary:'Multiply your hourly rate by paid hours to get a day rate. Compare that with what you earn for each hour you set aside for the client.',
 formula:'Day fee = hourly rate × paid hours. Effective rate = day fee ÷ reserved hours.',
 example:'At $80 an hour, six paid hours bring in $480. If the booking ties up eight hours, you earn $60 for each reserved hour. Covering all eight at $80 requires a $640 fee.',
 question:'How much is a $480 day rate per hour?',
 answer:'It is $80 for each of six paid hours or $60 spread over eight hours. Switch to Daily to hourly to check an offer before accepting it.',
 limit:'Use reserved hours for the full time you cannot sell to someone else. Include unpaid setup or travel if it blocks other work. These figures exclude expenses and taxes.',
 link:'/blog/freelance-day-rate',action:'Build a day quote with direct costs'
 },
 'freelance-writing-price-calculator':{
 name:'Freelance writing price calculator',topic:'Writing quotes',title:'Freelance Writing Price Calculator | Quote by Word or Project',
 summary:'Compare your per-word fee with the project price needed to cover research, drafting, revisions and expenses. See which number sets your minimum quote.',
 formula:'Suggested quote = the higher of word count × word rate and total hours × target hourly rate + expenses.',
 example:'At $0.25 per word, 1,200 words pay $300. Two hours of research, five of drafting and one of edits at $45 per hour plus $20 in costs require $380. The gap is $80.',
 question:'What if the client pays only for published words?',
 answer:'Use the expected paid count. If the editor cuts 1,200 words to 1,000 at $0.25, the fee drops by $50. Agree on a minimum fee or a paid word count before drafting.',
 limit:'The hourly target is yours. This estimate assumes expenses come out of your fee. Leave expenses at zero if reimbursed separately. The minimum per-word rate rounds up to a tenth of a cent.',
 link:'/blog/freelance-writer-per-word-rate',action:'Compare two writing assignments'
 },

 'overtime-calculator': {
 name:'Overtime calculator', topic:'Weekly pay', title:'Overtime Calculator | Time and a Half & Double Time',
 summary:'Estimate weekly gross pay from your regular rate, hours worked and overtime multiplier. See regular wages, overtime wages and the extra premium separately.',
 formula:'Overtime pay = hours above the threshold × regular rate × multiplier.',
 example:'At $24 per hour for 46 hours, the first 40 earn $960. The next six at time and a half earn $216. Weekly gross pay is $1,176. Only $72 of that total is the extra premium.',
 question:'Should I combine two weeks of hours?',
 answer:'For a standard US federal overtime calculation, use each workweek separately. A 35-hour week followed by 45 hours can include five overtime hours even though the two weeks average 40.',
 limit:'The default models a single regular rate for a covered, nonexempt US employee. Daily overtime, bonuses, exemptions and state rules can change the result. Custom multipliers are scenarios. No taxes are deducted.',
 link:'/blog/time-clock-calculator-lunch-break', action:'Subtract unpaid lunch from a shift'
 },
 'time-to-decimal-calculator':{
 name:'Time to decimal calculator',topic:'Timesheets',title:'Time to Decimal Calculator | Convert Timesheets to Excel',
 summary:'Convert hours and minutes to decimal hours for a timesheet or turn decimal hours back into clock time. Compare exact minutes with rounded entries.',
 formula:'Decimal hours = whole hours + minutes ÷ 60.',
 example:'7 hours 45 minutes is 7 + 45 ÷ 60 = 7.75 hours. Entering 7.45 instead records 7 hours 27 minutes. At $60 per hour the missing 18 minutes cost $18.',
 question:'Should I round each entry before adding hours?',
 answer:'Unless your agreement says otherwise, sum the minutes first. Three 20-minute calls total one hour. Adding three rounded entries of 0.33 gives just 0.99 hours.',
 limit:'Reverse conversion rounds to the nearest second. This tool measures a duration. It does not apply a billing increment.',
 link:'/billable-hours-calculator.html',action:'Turn your hours into a PDF invoice'
 },
 'pay-raise-calculator':{
 name:'Pay raise calculator',topic:'Compensation',title:'Pay Raise Calculator | Percentage, Hourly & Annual Pay',
 summary:'Calculate your new salary from a percentage raise or find the percentage increase between two offers. Compare annual, monthly and hourly gross pay.',
 formula:'Raise percentage = (new pay − current pay) ÷ current pay × 100.',
 example:'A 5% raise on $60,000 adds $3,000 a year, or $250 per month before deductions. With 2,080 paid hours per year that is about $1.44 more per hour.',
 question:'Does a raise always improve my hourly pay?',
 answer:'Compare hours as well as salary. At 52 paid weeks, $60,000 for 40 hours per week is $28.85 per hour. At $63,000 for 45 hours it drops to $26.92.',
 limit:'Use paid weeks including paid leave. Monthly amounts are annual averages. Estimates exclude taxes, benefits, bonuses and overtime premiums.',
 link:'/blog/freelance-hourly-rate',action:'Estimate a freelance hourly rate'
 },
 'business-days-calculator':{
 name:'Business days calculator',topic:'Deadlines',title:'Business Days Calculator | Add, Subtract or Count Workdays',
 summary:'Count working days between two dates, find a deadline or estimate delivery. Choose which weekends and holidays to skip.',
 formula:'Business days = calendar dates in the selected interval − weekend dates − weekday closures.',
 example:'From Friday, January 8 to Friday, January 15, 2027, excluding the first Friday, there are five Monday to Friday workdays. Close on Wednesday, January 13 and only four remain.',
 question:'When is five business days after Friday?',
 answer:'With Saturday and Sunday off, start counting on Monday. The fifth day is the following Friday. A weekday holiday pushes the deadline to Monday if that Monday is open.',
 limit:'Add the dates your organization actually closes, including observed holidays. By default, public holidays count as workdays unless you select a calendar or add closures. Duplicate dates and closures on weekends never count twice. Check contract rules for legal deadlines.',
 link:'/blog/invoice-partial-payment',action:'Record a payment before the due date'
 },
 'profit-margin-calculator':{
 name:'Profit margin calculator',topic:'Project pricing',title:'Profit Margin Calculator | Margin, Markup & Target Price',
 summary:'Calculate profit, margin and markup from cost and selling price. Work backwards from a target margin to set a minimum quote for a project.',
 formula:'Margin = profit ÷ revenue × 100. Markup = profit ÷ cost × 100.',
 example:'A project costs $600 and sells for $800. The $200 profit represents a 25% margin and a 33.33% markup. Adding only 25% to cost would give a $750 price and a 20% margin.',
 question:'How do I price a job for a 30% margin?',
 answer:'Divide cost by 0.70. A $600 job needs a quote of at least $857.15. Round up to the next cent to meet your target. Include your own time when deciding whether a job is worth taking.',
 limit:'Use the same basis for revenue and cost. Direct costs give gross margin. Include overhead and other expenses for a more complete estimate. Zero revenue has no defined margin.',
 link:'/invoice-generator',action:'Create an invoice for your quote'
 }
}
export type Tool = keyof typeof catalog
export const keys = Object.keys(catalog) as Tool[]
