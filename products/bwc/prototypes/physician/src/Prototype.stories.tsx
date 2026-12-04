import type {Meta,StoryObj} from '@storybook/react-vite';
import {Physician} from './Physician';
import {PrototypeShell} from '../../../../../workspace/presentation/PrototypeShell';
import catalog from '../../../../../workspace/prototypes.json';
const meta={title:'Products/Mock BWC/Prototypes/Physician',parameters:{layout:'fullscreen'},tags:['!autodocs']} satisfies Meta;
export default meta;
export const Prototype:StoryObj={name:'Physician',render:()=> <PrototypeShell currentId="bwc-physician" prototypes={catalog.prototypes.filter(p=>p.productId==='bwc')}><Physician initialScreen="overview"/></PrototypeShell>};
