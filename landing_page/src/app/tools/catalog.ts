export const catalog = {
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
 name:'Time to decimal calculator',topic:'Timesheets',title:'Time to Decimal Calculator | Hours and Minutes Conversion',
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
 name:'Business days calculator',topic:'Deadlines',title:'Business Days Calculator | Count Workdays or Add Days',
 summary:'Count working days between two dates or add business days to a start date. Choose your weekend, exclude holidays and control whether the first day counts.',
 formula:'Business days = calendar dates in the selected interval − weekend dates − weekday closures.',
 example:'From Friday, January 8 to Friday, January 15, 2027, excluding the first Friday, there are five Monday to Friday workdays. Close on Wednesday, January 13 and only four remain.',
 question:'When is five business days after Friday?',
 answer:'With Saturday and Sunday off, start counting on Monday. The fifth day is the following Friday. A weekday holiday pushes the deadline to Monday if that Monday is open.',
 limit:'Add the dates your organization actually closes, including observed holidays. No public holidays are assumed. Duplicate dates and closures on weekends never count twice. Check contract rules for legal deadlines.',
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
