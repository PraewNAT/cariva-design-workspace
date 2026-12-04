import type {Meta,StoryObj} from '@storybook/react-vite';
const meta={id:'products-bwc-canvas-physician',title:'Products/Mock BWC/Canvas/Physician',parameters:{layout:'fullscreen'}} satisfies Meta;
export default meta;
export const Board:StoryObj={name:"Physician",render:()=> <iframe title="BWC Physician Canvas" src="./canvas/index.html?frames=frames.bwc-physician" style={{position:'fixed',inset:0,width:'100%',height:'100%',border:0}}/>};
