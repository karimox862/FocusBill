export const trendGuides = [
  {
    "slug": "christmas-timesheet-reminder",
    "topic": "Holiday billing",
    "title": "Christmas timesheet reminder emails for freelancers",
    "summary": "Send a reminder before the approver leaves. Give the exact dates, cutoff, time zone and a single action. Ask who can approve if they are away.",
    "intro": "A client closes on Thursday. On Wednesday afternoon, your invoice lands in an unattended inbox. The missing step was a project lead signing off the hours. Work backwards from the last approval slot, even if your invoice is due much later.",
    "caption": "A December approval window",
    "columns": [
      "Step",
      "When",
      "Owner"
    ],
    "rows": [
      [
        "Send log",
        "Mon 21 Dec",
        "You"
      ],
      [
        "Resolve questions",
        "Tue 22 Dec",
        "Lead"
      ],
      [
        "Submit invoice",
        "Wed 23 Dec",
        "You"
      ]
    ],
    "result": "With a Wednesday cutoff and two review days, send on Monday. These sample dates assume the team works all three days.",
    "sections": [
      [
        "What should I send to the client?",
        "Subject — December hours for approval by 22 December. “Hi Ana, could you reply ‘approved’ or flag any changes to the attached 14–18 December log by 3 pm London time on Tuesday 22 December? It covers 11 hours on the winter catalogue. Finance needs the invoice on Wednesday. If you’re away, who can review it instead? Thanks, Jules.”"
      ],
      [
        "What if I need hours from collaborators first?",
        "“Please enter actual time through Friday against each project code by noon Monday. Flag missing approvals in the notes and reply when ready.” Allow a separate review window. For six logs at ten minutes each, reserve an hour before promising a client delivery time. Use the planner below to check your workload."
      ],
      [
        "What if the last week is still open?",
        "Export or copy the completed entries from your project log and label the final date clearly. Start a second list for later work. If the client needs a forecast, send it separately marked as an estimate. An early cutoff gives you no reason to record time you haven’t worked."
      ],
      [
        "How do I follow up after the break?",
        "Reply in the same thread with the original date range and any corrections. Ask for the next processing date. In FocusBill, check whether those sessions already appear on an invoice before creating another one."
      ]
    ]
  },
  {
    "slug": "time-clock-calculator-lunch-break",
    "topic": "Timesheets",
    "title": "Time clock calculator with a lunch break and client admin",
    "summary": "Subtract unpaid breaks from elapsed time, then subtract any remaining work your client doesn’t cover. Convert the final minutes to decimal hours once.",
    "intro": "You start at 8:45 am and leave at 5:15 pm. Your calendar shows eight and a half hours, but the studio wants a breakdown of the time spent editing its catalogue. A lunch break and a call to your accountant explain the difference.",
    "caption": "From desk time to client time",
    "columns": [
      "Record",
      "Minutes",
      "Balance"
    ],
    "rows": [
      [
        "08:45–17:15",
        "510",
        "8h 30m"
      ],
      [
        "Lunch",
        "−45",
        "7h 45m"
      ],
      [
        "Own admin",
        "−15",
        "7h 30m"
      ]
    ],
    "result": "At $64 per hour, 450 client minutes earn $480. Billing the full span would add $64.",
    "sections": [
      [
        "How do I calculate lunch in Excel?",
        "Put start and finish times in A2 and B2. Enter lunch and admin as whole minutes in C2 and D2. For a same-day shift use =ROUND((B2-A2)*1440,0)-C2-D2 and format the result as a number. Divide that cell by 60 to get decimal hours. A negative result means the entries need checking."
      ],
      [
        "Should I deduct lunch if I stopped the timer?",
        "Only deduct it once. A log with sessions from 08:45 to 12:00 and 12:45 to 17:15 already excludes the gap. Those sessions add up to 465 minutes. Remove the separate 15 minutes of admin to reach 450. In the calculator enter 465 as elapsed time and zero for lunch in this case."
      ],
      [
        "What if a client calls during lunch?",
        "Record the actual call and adjust the break. If ten minutes of a 45-minute lunch were approved support, enter a 35-minute break. Adding the call again on top would count it twice. Keep a note of the ticket so the client can recognise it."
      ],
      [
        "What belongs on the invoice?",
        "“Winter catalogue edits, pages 4–18, 7.5 hours at $64.” Keep the detailed break record with your timesheet. This example covers freelance billing under agreed terms. Employee break and pay rules are a separate question."
      ]
    ]
  },
  {
    "slug": "biweekly-timesheet-calculator",
    "topic": "Timesheets",
    "title": "Biweekly timesheet calculator for two weeks of client work",
    "summary": "Add approved minutes for each week, subtract time already billed in that period and apply the agreed rate. Keep separate totals for different clients or rates.",
    "intro": "A print studio pays every other Friday. You already invoiced a two-hour proofing session when it shipped. The client now wants the full fortnight’s log. Leaving the proof off the log hides real work. Charging for it again creates a duplicate.",
    "caption": "Two weeks at $72 an hour",
    "columns": [
      "Period",
      "Hours",
      "Value"
    ],
    "rows": [
      [
        "7–13 Dec",
        "12.5",
        "$900"
      ],
      [
        "14–20 Dec",
        "15.75",
        "$1134"
      ],
      [
        "Already billed",
        "−2",
        "−$144"
      ]
    ],
    "result": "The log shows 28.25 hours. The new invoice covers 26.25 hours, or $1,890. The earlier invoice stays on its own payment schedule.",
    "sections": [
      [
        "How do I set up a reusable sheet?",
        "Use one row per session with date, client, project, minutes, approval and invoice ID. If minutes are in D, status in E and invoice ID in F, use =SUMIFS(D2:D100,E2:E100,\"Approved\",F2:F100,\"\") on a sheet limited to this client and fortnight. Divide by 60 for hours. Fill in the invoice ID as soon as you bill."
      ],
      [
        "Does biweekly mean twice a month?",
        "Every two weeks means a repeating 14-day window. Twice monthly usually uses two calendar cutoffs, such as the 15th and month end. Ask for the first and last covered dates. A 16–31 December sheet contains 16 days, so it won’t fit the same template."
      ],
      [
        "What if rates change halfway through?",
        "Calculate each rate separately. At $72 for the first 10.5 unbilled hours and $80 for the next 15.75, the invoice becomes $756 plus $1,260, or $2,016. Use the calculator twice, setting the unused week to zero. Check which rate applied to the earlier proof."
      ],
      [
        "How do I close the period?",
        "Send the full log with a note identifying the existing invoice. Keep pending sessions on a review list with their original dates. If approved later, include those dates when you bill so the next statement can be reconciled."
      ]
    ]
  },
  {
    "slug": "time-subtraction-calculator",
    "topic": "Time arithmetic",
    "title": "Time subtraction calculator for work across midnight",
    "summary": "For an overnight job, count minutes to midnight and minutes after midnight. Add them, deduct breaks and divide by 60 for invoice hours.",
    "intro": "A website release starts at 22:40 on Friday and ends at 01:15 on Saturday. Typing 1.15 minus 22.40 gives a negative number and treats minutes as hundredths. Anchor the calculation to both dates instead.",
    "caption": "A late release in one time zone",
    "columns": [
      "Segment",
      "Duration",
      "Minutes"
    ],
    "rows": [
      [
        "22:40 to midnight",
        "1h 20m",
        "80"
      ],
      [
        "Midnight to 01:15",
        "1h 15m",
        "75"
      ],
      [
        "Off duty",
        "20m",
        "−20"
      ]
    ],
    "result": "The release took 155 elapsed minutes. After the break, 135 billable minutes equal 2.25 hours. At $96 per hour the fee is $216.",
    "sections": [
      [
        "How do I subtract two timestamps in Excel?",
        "Enter the full date and time in each cell. For example, A2 holds 18 Dec 2026 22:40 and B2 holds 19 Dec 2026 01:15. Put 20 in C2 for break minutes. Use =ROUND((B2-A2)*1440,0)-C2. Format as a number and check for 135. Full dates also expose accidental multi-day entries."
      ],
      [
        "When can I use a shortcut?",
        "For a single crossing of midnight on a normal 24-hour day, subtract the start time from 24:00 and add the finish time. The calculator uses those two durations. If the start and finish read the same, check the dates before assuming zero hours or a full day."
      ],
      [
        "What about daylight saving time?",
        "Check the UTC offset at both ends. A local clock repeating 01:30 can hide an hour. Convert each timestamp to UTC using its own offset, then subtract. A simple spreadsheet clock difference cannot infer the time zone. Keep original timestamps in the log for review."
      ],
      [
        "How should I split the invoice at month end?",
        "If the break fell after midnight, put 80 minutes on the earlier date and 55 on the later one. At the same rate those lines are $128 and $88. Confirm how the client assigns overnight work before sending separate invoices."
      ]
    ]
  },
  {
    "slug": "uk-invoice-generator-checklist",
    "topic": "UK invoicing",
    "title": "UK invoice generator checklist for sole traders",
    "summary": "Check the invoice number, both parties’ details, supply and invoice dates, service description, amounts, applicable VAT and total before sending a UK invoice.",
    "intro": "An illustrator trades as Elm Studio. The PDF shows the studio logo, a price and a payment link. The buyer still needs the sole trader’s name and the service date to match it to a purchase order. Here is a preflight check for a simple non-VAT example.",
    "caption": "Invoice ES-104, supplied 8 December",
    "columns": [
      "Description",
      "Quantity",
      "Amount"
    ],
    "rows": [
      [
        "Illustration",
        "4 hours × £55",
        "£220"
      ],
      [
        "Print adaptation",
        "1 × £40",
        "£40"
      ],
      [
        "Total due",
        "GBP",
        "£260"
      ]
    ],
    "result": "The service lines total £260. This example assumes a supplier who is not VAT registered and no earlier payment.",
    "sections": [
      [
        "What details should a sole trader include?",
        "GOV.UK lists a unique identification number, supplier name, address and contact details, customer company name and address, a clear description, dates, amounts, applicable VAT and the total owed. Include your own name and any trading name. If you use a business name, include an address where legal documents can reach you."
      ],
      [
        "Can the supply date differ from the invoice date?",
        "Yes. For an illustration delivered on 8 December and invoiced on 10 December, label both dates. Add the agreed due date separately. If payment is due 14 calendar days after issue, that example falls on 24 December. Check the client’s purchase order and holiday arrangements before sending."
      ],
      [
        "How can I test an invoice generator?",
        "Enter the two sample lines and compare the downloaded PDF with £260. Check that the pound sign, legal name, postal addresses and dates survive the export. If a required field is unavailable, complete the document in a suitable template before sending. Save the issued version alongside its supporting log."
      ],
      [
        "What changes if I charge VAT?",
        "Use the official VAT invoicing guidance linked from GOV.UK. This calculator checks the service subtotal only. A currency selector alone cannot determine VAT treatment, particularly for overseas work. Ask a qualified adviser if the supply or registration rules are unclear."
      ]
    ]
  },
  {
    "slug": "freelance-contract-template",
    "topic": "Client agreements",
    "title": "Freelance contract template for hours, scope and payment",
    "summary": "Put the deliverable, rate, spending limit, approval process and payment date in writing. Agree what happens when the client asks for more work.",
    "intro": "A client says “take up to ten hours” and later asks for two new pages. At $85 per hour, both sides need to know whether those pages fit inside the original $850 limit. A short billing schedule can settle that question before work starts.",
    "caption": "Budget for a landing page",
    "columns": [
      "Stage",
      "Hours",
      "Amount"
    ],
    "rows": [
      [
        "Original cap",
        "10",
        "$850"
      ],
      [
        "Used so far",
        "8",
        "$680"
      ],
      [
        "Available",
        "2",
        "$170"
      ]
    ],
    "result": "The new pages need three hours. Ask for one additional hour of budget, or agree which part to leave out.",
    "sections": [
      [
        "What wording can I adapt?",
        "“[Client] hires [Freelancer] to deliver [files and formats] by [date]. Work includes [tasks] and one consolidated revision. I will bill actual minutes at $85 per hour up to $850. I will send a time summary at eight hours and pause at ten unless [approver] agrees in writing to a revised cap.”"
      ],
      [
        "How should the payment section read?",
        "“I will send an itemised invoice and dated log to [address] on [date]. Payment in USD is due [date] by [method]. Please send any question about an entry to [contact], identifying the date and task.” Agree how to handle expenses, disputed amounts and cancellation before signing. Keep a copy each."
      ],
      [
        "What should I send when the budget changes?",
        "“We have two hours remaining. Both pages need about three. Would you like me to complete page A within the cap or raise the limit to $935 for both?” Save the reply with your project notes. If approval is pending, stop before the cap. An estimate is a planning figure, so bill only the time actually worked."
      ],
      [
        "Is this a complete legal contract?",
        "This is a sample billing schedule. Address ownership, confidentiality, termination and applicable law separately. Local rules may require additional terms. For an example of jurisdiction-specific protections, see New York City’s freelance worker guidance below. Get legal advice for your own agreement."
      ]
    ]
  },
  {
    "slug": "freelance-writer-per-word-rate",
    "topic": "Remote writing",
    "title": "Freelance writer jobs: what does a per-word rate pay?",
    "summary": "Multiply the paid word count by the price per word. Divide that fee by all the hours the assignment takes, including interviews, research and revisions.",
    "intro": "Two remote writing jobs offer 25 cents a word. One editor supplies a transcript and a brief. The other expects you to find two interviewees and verify every quote. The same 1,200-word assignment can pay $75 or $37.50 an hour.",
    "caption": "A 1,200-word feature for $300",
    "columns": [
      "Task",
      "Brief supplied",
      "Reporting needed"
    ],
    "rows": [
      [
        "Research and calls",
        "30 min",
        "240 min"
      ],
      [
        "Draft",
        "150 min",
        "150 min"
      ],
      [
        "Edits and admin",
        "60 min",
        "90 min"
      ]
    ],
    "result": "The first assignment takes four hours. The second takes eight. To earn $60 per hour on the second, quote $480 or 40 cents per paid word.",
    "sections": [
      [
        "Which word count should I use?",
        "Ask whether the editor pays for assigned, delivered or published words. A cut from 1,200 to 900 at $0.25 drops the fee from $300 to $225 if published length controls. At eight hours that works out to $28.13 an hour rounded to cents. Ask about a minimum fee before accepting."
      ],
      [
        "How can I compare a flat fee?",
        "Divide the offered fee by your target hourly earnings. At $300 and a $60 target, you have five hours. Block time for sourcing, drafting and a revision. If the interviews alone take four hours, negotiate a smaller brief or a larger fee while the editor can still adjust it."
      ],
      [
        "What should I ask the editor?",
        "“Does the $300 cover the assigned 1,200 words and one revision? Can you provide the sources, or should I quote separately for interviews? What fee applies if you cancel after the first draft?” Confirm the deadline and time zone, particularly for remote assignments."
      ],
      [
        "What goes on a per-word invoice?",
        "Use the agreed unit, such as “December profile, 1,200 assigned words at $0.25, $300.” Track reporting, drafting and edits separately in FocusBill to price the next piece. Keep that internal time breakdown separate from the per-word charge."
      ]
    ]
  },
  {
    "slug": "freelance-makeup-artist-quote",
    "topic": "Creative services",
    "title": "Freelance makeup artist quote with travel and a trial",
    "summary": "List the trial, event services and agreed travel separately. Subtract payments already received and check the booking against the hours you will actually spend.",
    "intro": "A client asks for a trial and three event looks. The venue is an hour away. A quote that counts only time in the chair can leave you carrying the cost of travel, setup and cleanup. Start with a schedule before promising a finish time.",
    "caption": "Sample event booking in USD",
    "columns": [
      "Service",
      "Basis",
      "Fee"
    ],
    "rows": [
      [
        "Trial",
        "One appointment",
        "$90"
      ],
      [
        "Event",
        "3 looks × $110",
        "$330"
      ],
      [
        "Travel",
        "Agreed round trip",
        "$60"
      ]
    ],
    "result": "The booking totals $480. With $120 already paid toward the booking, the remaining balance is $360.",
    "sections": [
      [
        "Can I finish before the photographer arrives?",
        "For a 10 am finish, allow three 45-minute appointments, 20 minutes of setup and 15 minutes of buffer. That adds up to 170 minutes. Arrive by 7:10 am and leave by 6:10 am for a one-hour drive, earlier if parking takes time. Confirm access with the venue."
      ],
      [
        "How do I price travel without double charging?",
        "Choose a flat journey fee or an agreed mileage calculation. Specify the starting point, return journey and treatment of parking. In this example the $60 covers both directions. If the trial takes place elsewhere, explain whether travel to that appointment is included before booking."
      ],
      [
        "What should the confirmation say?",
        "“Your quote covers one trial, three event looks and round-trip travel to [venue]. Total $480. I received $120 on [date], leaving $360 due on [date]. Please confirm the 7:10 am access time and let me know before adding another guest.” Include cancellation and rescheduling terms separately."
      ],
      [
        "Did this job cover my time?",
        "If materials cost $45 and the full job takes 7.5 hours, the amount left per hour before other overhead and tax is ($480 − $45) ÷ 7.5 = $58. Use the full service fee for this calculation. The deposit changes the balance due, not the price earned."
      ]
    ]
  },
  {
    "slug": "what-does-freelance-mean",
    "topic": "Getting started",
    "title": "What does freelance mean in a job listing?",
    "summary": "A freelance listing usually offers work for a client under an agreed scope or rate. Check how much work is guaranteed, what counts as paid time and when you can invoice.",
    "intro": "A listing advertises “remote, freelance, $40 an hour, up to 20 hours.” It is tempting to put $800 in next week’s budget. If the client assigns only eight hours, your gross fee is $320. A maximum tells you how much the client allows, not how much they promise.",
    "caption": "One listing, three possible weeks",
    "columns": [
      "Approved time",
      "Rate",
      "Gross fee"
    ],
    "rows": [
      [
        "No assignment",
        "$40",
        "$0"
      ],
      [
        "8 hours",
        "$40",
        "$320"
      ],
      [
        "20 hours",
        "$40",
        "$800"
      ]
    ],
    "result": "An eight-hour assignment plus two hours of unpaid administration yields $32 per working hour before costs and taxes.",
    "sections": [
      [
        "Does freelance mean remote?",
        "Remote describes where you work. Freelance describes the proposed working arrangement. A makeup artist can freelance on location, while a full-time employee can work remotely. Ask about required office days, time zones and availability before comparing offers."
      ],
      [
        "What should I ask before the first assignment?",
        "“Can you confirm the minimum hours, weekly limit and first deliverable? Are onboarding, meetings and edits paid? Who approves the log, where do I submit it and when is payment due?” Ask whether the client provides software or expects you to buy it. Keep the written answers with the agreement."
      ],
      [
        "How do I keep my first time log?",
        "Create a project for the assignment. Record the date, task, duration and result each time you stop. “Tuesday, revised product descriptions 1–6, 90 minutes” gives the reviewer a way to check the work. At $40 per hour that line comes to $60. Mark it billed when it appears on an invoice."
      ],
      [
        "Does the listing decide my tax status?",
        "No. For US federal tax purposes the IRS considers the actual working relationship, including the right to control how work is done. Other rules may apply where you work. Check the relevant authority before relying on a job title or estimating take-home pay."
      ]
    ]
  },
  {
    "slug": "graphic-design-file-handoff",
    "topic": "Graphic design",
    "title": "Freelance graphic design handoff checklist and file fees",
    "summary": "Compare the promised file list with the client’s request. Separate included exports from new layouts, editable source files and any licensing questions before quoting.",
    "intro": "A client approves a square campaign graphic and asks for “the files for social.” That might mean a PNG export or a full vertical redesign. Open the approved layout and mark what would be cropped at the new size. A screenshot can explain the extra work faster than a long email.",
    "caption": "A campaign handoff at $90 per hour",
    "columns": [
      "Requested file",
      "Agreement",
      "Extra fee"
    ],
    "rows": [
      [
        "Square PNG",
        "Included",
        "$0"
      ],
      [
        "Vertical layout",
        "40 min approved",
        "$60"
      ],
      [
        "Wide banner",
        "20 min approved",
        "$30"
      ]
    ],
    "result": "Two additional layouts take 60 minutes and add $90. The included PNG stays inside the original project fee.",
    "sections": [
      [
        "What should go in the delivery folder?",
        "Create one folder for approved exports and another for editable files if those were agreed. Include a short readme listing filename, pixel dimensions, colour space, version and intended channel. Open each export outside your design app. Check spelling, transparency and whether small text survives at display size."
      ],
      [
        "How do I answer a request for source files?",
        "“Your package includes the final PNG and PDF. Do you need editable artwork for future changes or just a different export? I can check the working files and confirm what can be transferred.” Review the agreement and the licence for each font, photo and template. A fee for preparing a file does not itself grant third-party rights."
      ],
      [
        "How should I quote the extra formats?",
        "“Reflowing the headline and moving the product for the vertical and wide versions should take up to one hour at $90. May I proceed with a $90 cap?” Log each adaptation under the same client project. If the work takes 45 minutes under actual-time billing, charge $67.50."
      ],
      [
        "What evidence should I keep?",
        "Save the approved proof, written change request, time entries and delivery link together. A line such as “Campaign 04, vertical and wide adaptations, 60 minutes” is easier to check than “design changes.” Ask for separate permission before publishing client work in a portfolio."
      ]
    ]
  }
];
