import Resource,{meta} from '../Resource'
import Invoice from './Invoice'
const path='/invoice-generator'
const intro='Create an itemized invoice for hourly work or a fixed fee. Add tax and a deposit, then download a PDF. No signup or watermark.'
export const metadata=meta(path,'Free PDF Invoice Generator for Freelancers | FocusBill',intro)
export default function Page(){return <Resource path={path} tool title="Free PDF invoice generator" intro={intro} questions={[
 ['How do I invoice a fixed-price project?','Use 1 as the quantity and enter the agreed fee as the rate. Use separate rows for approved extras.'],
 ['What should a freelance invoice include?','Include the seller and buyer details, unique invoice number, issue and due dates, currency, services, rates, taxes and payment instructions. Check local requirements for tax IDs and mandatory wording.'],
 ['Where is the invoice saved?','Only the file you download or print persists. This page keeps edits in memory and clears them when reloaded. The Chrome extension has its own invoice records.']
 ]}><Invoice/><section><h2>How do I subtract a deposit from an invoice?</h2>
 <p>Calculate the full service total, apply any required tax and deduct the amount already paid. For example, 2.5 hours at $60 plus a $30 fixed fee comes to $180. With an illustrative 10% tax and a $50 deposit, the balance is $148.</p>
 <p>Use this calculation when the deposit is a credit against the full taxed amount. If you already accounted for tax on a deposit, check your local rules before issuing the final document.</p>
 <a href="/blog/deposit-invoice-example">See a deposit invoice example</a> · <a href="/blog/overdue-invoice-email">Write a payment reminder</a></section></Resource>}
