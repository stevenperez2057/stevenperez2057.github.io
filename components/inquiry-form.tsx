'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { categories, site, stages } from '../src/site';
import { inquirySchema, type InquiryValues } from '../src/inquiry-schema';
import { inquiryContextEvent, type InquiryContext } from './quote-link';

type Turnstile = {
  render: (element:HTMLElement, options:Record<string,string|((token:string)=>void)>)=>string;
  reset: (widget:string)=>void;
};
type Props = {available:boolean;siteKey?:string;category?:string;project?:{slug:string;title:string}};
type Feedback = {kind:'error'|'success';message:string};
const emptyInquiry = {name:'',email:'',company:'',category:'',stage:'',budget:'',timeline:'',description:'',website:''};

export function InquiryForm({available,siteKey,category,project}:Props) {
  const {register,handleSubmit,reset,setValue,formState:{errors,isSubmitting}} = useForm<InquiryValues>({
    resolver:zodResolver(inquirySchema), defaultValues:{...emptyInquiry,category:category ?? ''},
  });
  const [feedback,setFeedback] = useState<Feedback>();
  const [relatedProject,setRelatedProject] = useState(project);
  useEffect(()=>{
    function applyContext(event:Event) {
      const {category,project} = (event as CustomEvent<InquiryContext>).detail;
      setRelatedProject(project);
      if (category && categories.includes(category)) setValue('category',category);
    }
    window.addEventListener(inquiryContextEvent,applyContext);
    return ()=>window.removeEventListener(inquiryContextEvent,applyContext);
  },[setValue]);

  const verification = useRef<HTMLDivElement>(null);
  const turnstile = useRef<Turnstile | undefined>(undefined);
  const widget = useRef<string | undefined>(undefined);
  const token = useRef('');
  const fallback = 'You can email ' + site.email + ' with your project details.';

  function renderVerification() {
    const api = (window as Window & {turnstile?:Turnstile}).turnstile;
    if (!api || !siteKey || !verification.current || widget.current) return;
    turnstile.current = api;
    widget.current = api.render(verification.current,{
      sitekey:siteKey, action:'inquiry', size:'flexible',
      callback:value=>{token.current=value;},
      'expired-callback':()=>{token.current='';},
      'error-callback':()=>{token.current='';},
    });
  }

  async function send(values:InquiryValues) {
    if (!available) return;
    if (siteKey && !token.current) {
      setFeedback({kind:'error',message:'Complete the spam verification before sending.'});
      return;
    }
    setFeedback(undefined);
    try {
      const response = await fetch('/api/inquiry',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...values,token:token.current,project:relatedProject?.slug}),
        signal:AbortSignal.timeout(20_000),
      });
      const result = await response.json();
      setFeedback({kind:response.ok ? 'success' : 'error',message:result.message});
      if (response.ok) reset({...emptyInquiry,category:values.category});
    } catch {
      setFeedback({kind:'error',message:'The server could not confirm your inquiry. ' + fallback});
    } finally {
      token.current='';
      if (widget.current) turnstile.current?.reset(widget.current);
    }
  }

  function errorFor(name:keyof InquiryValues) {
    const error = errors[name];
    return error ? <small id={name+'-error'} className="field-error">{error.message}</small> : null;
  }
  function accessibility(name:keyof InquiryValues) {
    return {'aria-invalid':Boolean(errors[name]),'aria-describedby':errors[name] ? name+'-error' : undefined};
  }
  return <form className="contact-form panel" id="inquiry" method="post" action="/api/inquiry" onSubmit={handleSubmit(send)} noValidate>
    <h2>Tell me about your project</h2>
    <p>{relatedProject ? 'Related project: ' + relatedProject.title : 'Optional fields are marked.'}</p>
    {!available && <p role="status">The inquiry form is currently unavailable. {fallback}</p>}
    <fieldset disabled={isSubmitting}>
      <div className="form-grid">
        <label>Full name<input {...register('name')} {...accessibility('name')} autoComplete="name" maxLength={100} required />{errorFor('name')}</label>
        <label>Email<input {...register('email')} {...accessibility('email')} type="email" autoComplete="email" maxLength={254} required />{errorFor('email')}</label>
        <label>Company <span>(optional)</span><input {...register('company')} autoComplete="organization" maxLength={120} /></label>
        <label>Project category<select {...register('category')} defaultValue={category ?? ''} {...accessibility('category')} required><option value="">Select one</option>{categories.map(value=><option key={value}>{value}</option>)}</select>{errorFor('category')}</label>
        <label>Project stage<select {...register('stage')} {...accessibility('stage')} required><option value="">Select one</option>{stages.map(value=><option key={value}>{value}</option>)}</select>{errorFor('stage')}</label>
        <label>Estimated budget <span>(optional)</span><input {...register('budget')} maxLength={100} placeholder="Include currency if known" /></label>
        <label>Desired timeline <span>(optional)</span><input {...register('timeline')} maxLength={100} /></label>
        <label className="form-wide">Project description<textarea {...register('description')} {...accessibility('description')} rows={6} maxLength={4000} required placeholder="What should the device do, and what would you like delivered?" />{errorFor('description')}</label>
        <div className="trap" aria-hidden><label>Leave this blank<input {...register('website')} tabIndex={-1} autoComplete="off" /></label></div>
      </div>
      {siteKey && <><div ref={verification} data-verification /><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderVerification} onError={()=>setFeedback({kind:'error',message:'Spam verification could not load. '+fallback})} /></>}
      <p className="form-note">See how inquiry information is handled in the <a href="/privacy">privacy notice</a>.</p>
      <button className="button" disabled={!available || isSubmitting} type="submit">{isSubmitting ? 'Sending…' : 'Send Project Inquiry'}</button>
    </fieldset>
    <p role="status" className="form-status" data-state={feedback?.kind}>{isSubmitting ? 'Sending your inquiry…' : feedback?.message}</p>
    <noscript><p>You can send your project details by email.</p></noscript>
  </form>;
}
