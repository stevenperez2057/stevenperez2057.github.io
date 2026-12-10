'use client';

import type { ReactNode } from 'react';

export type InquiryContext = {category?:string; project?:{slug:string;title:string}};
export const inquiryContextEvent = 'portfolio-inquiry-context';

export function QuoteLink({context,onSelect,children}:{context:InquiryContext; onSelect?:()=>void; children:ReactNode}) {
  return <a className="button" href="#contact" onClick={()=>{
    onSelect?.();
    window.dispatchEvent(new CustomEvent<InquiryContext>(inquiryContextEvent,{detail:context}));
  }}>{children}</a>;
}
