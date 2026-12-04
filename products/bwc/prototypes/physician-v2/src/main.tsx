import {createRoot} from 'react-dom/client';
import './standalone.css';
import catalog from '../../../../../workspace/prototypes.json';
import {PrototypeShell} from '../../../../../workspace/presentation/PrototypeShell';
import {Physician,type Screen} from './Physician';
const value=new URLSearchParams(location.search).get('screen');
const screen:Screen=['patient','results','trends'].includes(value??'')?value as Screen:'overview';
createRoot(document.getElementById('root')!).render(<PrototypeShell currentId="bwc-physician-v2" prototypes={catalog.prototypes.filter(p=>p.productId==='bwc')}><Physician initialScreen={screen}/></PrototypeShell>);
