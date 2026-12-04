import type {Meta,StoryObj} from '@storybook/react-vite';
import {Physician} from './Physician';
import {PrototypeShell} from '../../../../../workspace/presentation/PrototypeShell';
import catalog from '../../../../../workspace/prototypes.json';
const meta={title:'Products/Mock BWC/Prototypes/Physician v2',parameters:{layout:'fullscreen'},tags:['!autodocs']} satisfies Meta;
export default meta;
export const Prototype:StoryObj={name:'Physician v2',render:()=> <PrototypeShell currentId="bwc-physician-v2" prototypes={catalog.prototypes.filter(p=>p.productId==='bwc')}><Physician initialScreen="overview"/></PrototypeShell>};
