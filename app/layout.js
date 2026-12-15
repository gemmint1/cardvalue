import './style.css';
const url='https://cardvalue-gemmint-1.vercel.app';
export const metadata={metadataBase:new URL(url),title:'CardValue | AI Sports Card Scanner & Collection Tracker',description:'Identify sports cards with AI, compare recent sold prices and track your card collection. CardValue is currently in private beta.',alternates:{canonical:'/'},robots:{index:true,follow:true},openGraph:{title:'CardValue | Sports Card Scanner',description:'Snap. Identify. Value. Explore sports card identification and collection tracking.',url,type:'website'}};
export default function Layout({children}){return <html lang="en"><body>{children}</body></html>}
