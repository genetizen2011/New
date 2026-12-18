import './style.css'
import {brand} from './content'
export const metadata={title:brand,description:'Explore scientific evidence, follow research questions and weigh policy choices.',manifest:'/manifest.webmanifest',icons:{icon:'/icon.svg'}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
