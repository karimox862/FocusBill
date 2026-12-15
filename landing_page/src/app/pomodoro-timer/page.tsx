import Resource,{meta} from '../Resource'
import Timer from './Timer'
const path='/pomodoro-timer'
const intro='Start a 25-minute work session, then take a 5-minute break. After four rounds, try a 15-minute rest. Adjust each timer below. No signup needed.'
export const metadata=meta(path,'Online Pomodoro Timer | Free 25-Minute Focus Timer',intro,'01-timer')
export default function Page(){return <Resource path={path} tool title="Online Pomodoro timer" intro={intro} questions={[
 ['What happens when I switch tabs?','The countdown uses the clock to catch up when you return. Your browser can delay the alarm in a background tab or during sleep. Keep the page open. Refreshing resets the session.'],
 ['Are breaks included in billable hours?','Only bill for breaks if the client agreement allows it. The total here includes completed focus rounds only. It does not verify your work or create a client record.'],
 ['Does this timer block websites?','This web timer only counts time. Use the FocusBill Chrome extension to block selected websites during a focus session and associate work with a client.']
 ]}><Timer/><section><h2>How many Pomodoros make two billable hours?</h2><p>Four 25-minute rounds give you 100 minutes of focus. Add one 20-minute round to reach 120 minutes. At $60 an hour that’s $120 if all the work is billable. Three five-minute breaks between the first four rounds add 15 minutes to your schedule.</p>
 <a href="/billable-hours-calculator.html">Convert minutes to an invoice amount</a> · <a href="/alternatives/forest">Compare Forest and FocusBill</a></section></Resource>}
