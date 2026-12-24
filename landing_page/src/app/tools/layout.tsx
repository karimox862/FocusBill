import '../pulse/pulse.css'
import './tools.css'
export default function Layout({children}:{children:React.ReactNode}){
 return <div className="pulse toolkit"><main>{children}</main></div>
}
