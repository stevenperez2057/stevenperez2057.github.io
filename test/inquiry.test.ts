import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inquiryConfig, submitInquiry } from '../src/inquiry.ts';

const valid = {
  name:'Example visitor', email:'example@example.com', category:'IoT',
  stage:'Prototype exists', description:'An example device needs wireless telemetry.',
};
const configured = inquiryConfig({ RESEND_API_KEY:'test-key', INQUIRY_FROM:'Steven <test@example.com>' });
const noNetwork = async () => { assert.fail('Validation should stop before external requests'); };

test('rejects invalid values and honeypot submissions before sending', async () => {
  for (const changes of [{email:'bad'}, {category:'unknown'}, {description:'short'}, {website:'filled'}, {stage:'unknown'}]) {
    const result = await submitInquiry({...valid,...changes}, configured, noNetwork);
    assert.equal(result.status,400);
  }
});

test('requires email configuration and complete optional Turnstile configuration', async () => {
  assert.equal((await submitInquiry(valid,inquiryConfig({}),noNetwork)).status,503);
  assert.equal(inquiryConfig({RESEND_API_KEY:'key',INQUIRY_FROM:'from',TURNSTILE_SECRET_KEY:'half'}).available,false);
});

test('checks the Turnstile action before submitting email', async () => {
  const config = {...configured,siteKey:'widget',secret:'secret'};
  assert.equal((await submitInquiry(valid,config,noNetwork)).status,400);
  const fakeVerification: typeof fetch = async (url,options) => {
    assert.match(String(url),/turnstile/);
    assert.match(String(options?.body),/response=fake/);
    return Response.json({success:true,action:'different'});
  };
  assert.equal((await submitInquiry({...valid,token:'fake'},config,fakeVerification)).status,400);
});

test('maps Resend delivery request and confirms provider acceptance', async () => {
  const fakeResend: typeof fetch = async (url,options) => {
    assert.equal(url,'https://api.resend.com/emails');
    const body = JSON.parse(String(options?.body));
    assert.deepEqual(body.to,['stevenperez2057@gmail.com']);
    assert.equal(body.reply_to,valid.email);
    assert.match(body.text,/Related portfolio project: Intelligent IoT Monitoring System/);
    return Response.json({id:'test-message'});
  };
  const result = await submitInquiry({...valid,project:'intelligent-iot-monitoring-system'},configured,fakeResend);
  assert.equal(result.status,200);
});

test('does not show success when the email provider rejects an inquiry', async () => {
  const result = await submitInquiry(valid,configured,async () => new Response(null,{status:429}));
  assert.equal(result.status,502);
  assert.match(result.message,/could not confirm/);
});
