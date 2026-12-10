import { ButtonLink, PageIntro } from '../components/shared';
export default function NotFound() {
  return <><PageIntro label="404" title="Page not found" description="Use the navigation to find services, projects or contact information." /><div className="wrap section"><ButtonLink href="/">Return Home</ButtonLink></div></>;
}
