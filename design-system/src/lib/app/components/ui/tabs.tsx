import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { createContext, useCallback, useContext, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type Ref } from 'react';
import { ChevronDownRounded } from '@/lib/app/components/app/icons';
import { Badge } from './badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './dropdown-menu';
import './tabs.css';

function Tabs({className,orientation='horizontal',...props}:TabsPrimitive.Root.Props){
  return <TabsPrimitive.Root orientation={orientation} data-slot="tabs" className={cn('group/tabs flex min-w-0 gap-3 font-sans data-[orientation=horizontal]:flex-col data-[orientation=vertical]:flex-row',className)} {...props}/>;
}
const tabsListVariants=cva('cds-tabs-list relative inline-flex w-max items-center justify-start',{
  variants:{variant:{default:'',pills:'',line:'',standard:'',folder:''},tabVariant:{default:'',line:''},size:{default:'',sm:'',lg:''}},
  defaultVariants:{variant:'default',tabVariant:'default',size:'default'},
});
/** Folder counts follow the tab size (Figma: 20 in sm, 24 in default and lg); other variants keep 20. */
const TabsBadgeSizeContext=createContext<'sm'|'default'>('sm');
/** `size`: Standard has default / sm; Folder has sm 32, default 40 and lg 48. */
type TabsListProps=TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants> & {stretch?:boolean;color?:'primary'|'secondary';/** Folder: label of the menu that holds the tabs that do not fit. */moreLabel?:string;/** Folder: `TabsContent` next to the list is a white panel that continues the selected tab. `false` when the content brings its own cards. */panel?:boolean};
/**
 * Standard and Pills wider than their container scroll sideways. This keeps the selected tab in view, whatever selected it,
 * and marks the sides that hide more tabs so the CSS can fade them.
 */
function useTabsScroll(enabled:boolean){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!enabled)return;
    const scroller=ref.current;
    const list=scroller?.querySelector<HTMLElement>('[data-slot="tabs-list"]');
    if(!scroller||!list)return;
    const mark=()=>{
      const box=scroller.getBoundingClientRect(),inner=list.getBoundingClientRect();
      scroller.toggleAttribute('data-more-start',inner.left<box.left-1);
      scroller.toggleAttribute('data-more-end',inner.right>box.right+1);
    };
    const reveal=(behavior:ScrollBehavior)=>{
      const tab=list.querySelector<HTMLElement>('[role="tab"][data-active]');
      if(!tab||scroller.scrollWidth<=scroller.clientWidth)return;
      const box=scroller.getBoundingClientRect(),item=tab.getBoundingClientRect(),room=40; // room for the Folder curve and the fade
      const before=item.left-room-box.left,after=item.right+room-box.right;
      if(before<0||after>0)scroller.scrollBy({left:before<0?before:Math.min(after,before),behavior});
    };
    const calm=window.matchMedia('(prefers-reduced-motion: reduce)');
    const resize=new ResizeObserver(()=>{reveal('instant');mark();});
    const selection=new MutationObserver(()=>reveal(calm.matches?'instant':'smooth'));
    resize.observe(scroller);resize.observe(list);
    selection.observe(list,{subtree:true,attributes:true,attributeFilter:['data-active']});
    scroller.addEventListener('scroll',mark,{passive:true});
    return ()=>{resize.disconnect();selection.disconnect();scroller.removeEventListener('scroll',mark);};
  },[enabled]);
  return ref;
}
type TabContent={icon?:ReactNode;label?:ReactNode;badge?:ReactNode;notification?:boolean;disabled?:boolean;name?:string};
const TabsMenuContext=createContext<((tab:HTMLElement,content:TabContent)=>void)|null>(null);
/**
 * Folder tabs that do not fit, by the width of their own container: 1. drop the icons (a tab without a label keeps
 * its icon), 2. move the tabs that still do not fit into a menu. The selected tab always stays in the row, and
 * one picked from the menu keeps the last place until another is picked from it. Every tab stays mounted: the ones in the menu are only hidden, so the menu selects them through Base UI as usual.
 */
function useFolderMenu(enabled:boolean,size:unknown){
  const ref=useRef<HTMLDivElement>(null);
  const [hidden,setHidden]=useState<HTMLElement[]>([]);
  useLayoutEffect(()=>{
    const box=ref.current;
    const list=box?.querySelector<HTMLElement>('[data-slot="tabs-list"]');
    const more=box?.querySelector<HTMLElement>('[data-slot="tabs-more"]');
    const spacer=box?.querySelector<HTMLElement>('[data-slot="tabs-spacer"]');
    if(!enabled||!box||!list||!more||!spacer)return;
    let lastWidth=-1;
    let kept:HTMLElement|null=null; // the tab last picked from the menu
    const fit=()=>{
      const tabs=[...list.querySelectorAll<HTMLElement>(':scope > [role="tab"]')];
      const style=getComputedStyle(list),gap=parseFloat(style.columnGap)||0;
      const picked=tabs.find(tab=>tab.hasAttribute('data-active')&&tab.hasAttribute('data-in-menu'));
      if(picked)kept=picked;
      // Measure with everything shown; nothing paints until this function ends.
      box.removeAttribute('data-compact');box.removeAttribute('data-overflow');box.removeAttribute('data-tight');
      for(const tab of tabs)tab.removeAttribute('data-in-menu');
      const vertical=style.flexDirection==='column';
      const natural=list.offsetWidth;
      spacer.style.width=vertical?'0':`${natural}px`; // keeps a shrink-to-fit parent from collapsing with the row
      const width=lastWidth=box.clientWidth;
      const room=width-parseFloat(style.getPropertyValue('--curve-w')); // the last tab's curve
      const show=(next:HTMLElement[])=>setHidden(old=>old.length===next.length&&old.every((tab,i)=>tab===next[i])?old:next);
      if(vertical||!width||natural<=room)return show([]);
      box.setAttribute('data-compact','');
      if(list.offsetWidth<=room)return show([]);
      box.setAttribute('data-overflow','');
      const widths=tabs.map(tab=>tab.offsetWidth+gap);
      const selected=tabs.findIndex(tab=>tab.hasAttribute('data-active'));
      const free=width-more.offsetWidth-8; // 8: the count in the menu button can gain a digit
      const keptIndex=kept?tabs.indexOf(kept):-1;
      let row:number[]=[];
      for(let count=tabs.length-1;count>=1;count--){
        row=tabs.map((_,i)=>i).slice(0,count);
        if(selected>=count)row[count-1]=selected;
        else if(keptIndex>=count&&selected!==count-1)row[count-1]=keptIndex;
        if(row.reduce((sum,i)=>sum+widths[i],0)<=free)break;
      }
      box.toggleAttribute('data-tight',row.reduce((sum,i)=>sum+widths[i],0)>free);
      if(!row.includes(keptIndex))kept=null;
      const menu=tabs.filter((_,i)=>!row.includes(i));
      for(const tab of menu)tab.setAttribute('data-in-menu','');
      show(menu);
    };
    fit();
    const resize=new ResizeObserver(()=>{if(box.clientWidth!==lastWidth)fit();});
    const change=new MutationObserver(fit);
    resize.observe(box);
    change.observe(list,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['data-active']});
    let live=true;void document.fonts?.ready.then(()=>{if(live)fit();});
    return ()=>{live=false;resize.disconnect();change.disconnect();};
  },[enabled,size]);
  return {ref,hidden};
}
function FolderList({size,stretch,panel,moreLabel,children}:{size:TabsListProps['size'];stretch:boolean;panel:boolean;moreLabel:string;children:ReactNode}){
  const {ref,hidden}=useFolderMenu(!stretch,size);
  const [contents]=useState(()=>new WeakMap<HTMLElement,TabContent>());
  const register=useCallback((tab:HTMLElement,content:TabContent)=>{contents.set(tab,content);},[contents]);
  const badgeSize=useContext(TabsBadgeSizeContext);
  const [open,setOpen]=useState(false);
  const chosen=useRef<HTMLElement|null>(null);
  // Read when the menu opens, so its items show the tabs' current content.
  const items=useMemo(()=>open||hidden.length?hidden.map(tab=>({tab,...contents.get(tab)})):[],[open,hidden,contents]);
  return <TabsMenuContext.Provider value={register}><div ref={ref} data-slot="tabs-folder" data-size={size} data-panel={panel||undefined} className="relative isolate flex w-full min-w-0 items-end gap-1">
    {children}
    <span aria-hidden data-slot="tabs-spacer" className="absolute h-0 max-w-full"/>
    {!stretch&&<div data-slot="tabs-more" data-variant="folder" data-size={size} className="cds-tabs-list relative shrink-0"><DropdownMenu open={open} onOpenChange={next=>{if(next)chosen.current=null;setOpen(next);}}>
      <DropdownMenuTrigger className="cds-tab relative inline-flex shrink-0 cursor-pointer items-center justify-center border-0 font-sans text-sm leading-5 font-medium whitespace-nowrap outline-none">
        <span>{moreLabel}</span>
        <Badge variant="standard" size={badgeSize} color="default">{hidden.length}</Badge>
        <span aria-hidden data-slot="tabs-icon" className="inline-flex shrink-0"><ChevronDownRounded/></span>
        {items.some(item=>item.notification)&&<span aria-hidden data-slot="tabs-notification" className="absolute right-0 top-0"><Badge variant="dot" color="error" className="size-[6px]"/></span>}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-max max-w-(--available-width)" finalFocus={()=>chosen.current??true}>
        {items.map(({tab,icon,label,badge,notification,disabled,name},i)=><DropdownMenuItem key={tab.id||i} disabled={disabled} aria-label={label==null?name:undefined} onClick={()=>{chosen.current=tab;tab.click();}}>
          {icon&&<span aria-hidden className="inline-flex size-5 shrink-0 *:size-full">{icon}</span>}
          <span className="min-w-0 flex-1 truncate">{label??name}</span>
          {notification&&<Badge aria-hidden variant="dot" color="error" className="size-[6px]"/>}
          {badge!=null&&<Badge variant="standard" size="sm" color="default">{badge}</Badge>}
        </DropdownMenuItem>)}
      </DropdownMenuContent>
    </DropdownMenu></div>}
  </div></TabsMenuContext.Provider>;
}
function TabsList({className,variant='default',tabVariant='default',size='default',stretch=false,color='primary',moreLabel='เพิ่มเติม',panel=true,style,children,...props}:TabsListProps){
  const recipe=variant==='default'?'pills':variant==='line'?'standard':variant;
  const folder=recipe==='folder';
  const scrollRef=useTabsScroll(!folder);
  const list=<TabsPrimitive.List data-slot="tabs-list" data-variant={recipe} data-tab-variant={tabVariant} data-size={size} data-color={color} data-stretch={stretch||undefined} className={cn(tabsListVariants({variant,tabVariant,size}),className)} style={{...(stretch?{width:'100%'}:{}),...style}} {...props}>{children}<TabsPrimitive.Indicator aria-hidden data-slot="tabs-indicator" className="cds-tabs-indicator"/></TabsPrimitive.List>;
  return <TabsBadgeSizeContext.Provider value={recipe==='folder'&&size!=='sm'?'default':'sm'}>{folder?<FolderList size={size} stretch={stretch} panel={panel} moreLabel={moreLabel}>{list}</FolderList>:<div ref={scrollRef} data-slot="tabs-scroll" data-variant={recipe} className="min-w-0 max-w-full" style={{width:stretch?'100%':'fit-content'}}>
    {list}
  </div>}</TabsBadgeSizeContext.Provider>;
}
type TabsTriggerProps=TabsPrimitive.Tab.Props & {icon?:ReactNode;badge?:ReactNode;notification?:boolean};
function TabsTrigger({className,children,icon,badge,notification,ref,...props}:TabsTriggerProps){
  const badgeSize=useContext(TabsBadgeSizeContext);
  const register=useContext(TabsMenuContext);
  const tabRef=useRef<HTMLButtonElement>(null);
  useImperativeHandle(ref as Ref<HTMLElement>,()=>tabRef.current!);
  useLayoutEffect(()=>{if(tabRef.current)register?.(tabRef.current,{icon,label:children,badge,notification,disabled:props.disabled,name:props['aria-label']});});
  return <TabsPrimitive.Tab ref={tabRef} data-slot="tabs-trigger" className={cn('cds-tab relative inline-flex shrink-0 items-center justify-center gap-2 border-0 font-sans text-sm leading-5 font-medium outline-none',className)} {...props}>
    {icon&&<span aria-hidden data-slot="tabs-icon" className="inline-flex shrink-0">{icon}</span>}
    {children!=null&&<span data-slot="tabs-label" data-rich={typeof children!=='string'&&typeof children!=='number'||undefined} className="min-w-0 truncate">{children}</span>}
    {notification&&<span aria-hidden data-slot="tabs-notification" className="absolute right-2 top-2"><Badge variant="dot" color="error" className="size-[6px]"/></span>}
    {badge!=null&&<span data-slot="tabs-badge" className="inline-flex shrink-0"><Badge variant="standard" size={badgeSize} color="default">{badge}</Badge></span>}
  </TabsPrimitive.Tab>;
}
function TabsContent({className,...props}:TabsPrimitive.Panel.Props){return <TabsPrimitive.Panel data-slot="tabs-content" className={cn('min-w-0 flex-1 text-sm leading-5 outline-none',className)} {...props}/>;}
export {Tabs,TabsContent,TabsList,tabsListVariants,TabsTrigger};
export type {TabsListProps,TabsTriggerProps};
