"use client";
import {useEffect,useRef,type ReactNode,type CSSProperties} from "react";

export function ScrollReveal({children,className="",delay=0}:{children:ReactNode;className?:string;delay?:number}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const node=ref.current;
  if(!node)return;
  node.classList.add("reveal-ready");
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){node.classList.add("is-visible");return;}
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){node.classList.add("is-visible");observer.unobserve(node);}
  },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  observer.observe(node);
  return()=>observer.disconnect();
 },[]);
 return <div ref={ref} className={`scroll-reveal ${className}`} style={{"--reveal-delay":`${delay}ms`} as CSSProperties}>{children}</div>;
}
