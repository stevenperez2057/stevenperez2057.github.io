import Image from 'next/image';
import { site } from '../src/site';

export function EngineerPresenter() {
  return <Image className="profile-avatar hero-engineer" src={site.avatar}
    alt={site.name} width={120} height={120} preload />;
}
