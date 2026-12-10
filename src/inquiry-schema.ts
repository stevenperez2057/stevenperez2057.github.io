import { z } from 'zod';
import { categories, stages } from './site.ts';

export const inquiryFields = [
  ['name','Full name'], ['email','Email'], ['company','Company'],
  ['category','Project category'], ['stage','Project stage'], ['budget','Estimated budget'],
  ['timeline','Desired timeline'], ['description','Project description'],
] as const;

const optionalText = (max:number) => z.string().max(max).trim().optional();
export const inquirySchema = z.object({
  name:z.string().max(100).trim().min(1,'Enter your full name.'),
  email:z.string().max(254).trim().pipe(z.email('Enter a valid email address.')),
  company:optionalText(120),
  category:z.string().refine(value=>categories.includes(value),'Select a project category.'),
  stage:z.string().refine(value=>stages.includes(value),'Select a project stage.'),
  budget:optionalText(100),
  timeline:optionalText(100),
  description:z.string().max(4000).trim().min(20,'Describe your project in at least 20 characters.'),
  website:optionalText(0),
  token:z.string().max(2048).optional(),
  project:z.string().max(150).optional(),
});
export type InquiryValues = z.input<typeof inquirySchema>;
