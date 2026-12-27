import type {Tool} from './catalog'
export const art:Partial<Record<Tool,{src:string,alt:string}[]>>={
  "business-days-calculator": [
    {
      "src": "/tools/deadline.png",
      "alt": "Business days from today. Friday start · weekends off. Wednesday. 3 business days later."
    },
    {
      "src": "/tools/workdays.png",
      "alt": "Working days between dates. Monday to Friday · both included. 4 workdays. Wednesday closed."
    }
  ],
  "minutes-to-decimal-hours": [
    {
      "src": "/tools/minutes.png",
      "alt": "Minutes to decimal hours. Three calls · 20 minutes each. 1.00 hour. Round the total once."
    }
  ],
  "hourly-to-daily-rate": [
    {
      "src": "/tools/day-rate.png",
      "alt": "Hourly to daily rate. $80 per hour · 6 paid hours. $480 / day. $60 per hour if you reserve 8 hours."
    }
  ],
  "freelance-writing-price-calculator": [
    {
      "src": "/tools/writing.png",
      "alt": "Freelance writing price. 8 hours at $45 + $20 in costs. $380 quote. $80 above a $300 word fee."
    }
  ]
}
