import { profile } from '../../data/profile'
import { ResumeLink } from '../../components/Links'
import { keepShortWords } from '../../utils/typography'
import { useState } from 'react'

export function ProfileSidebar() {
  const [expanded, setExpanded] = useState(false)
  const contacts = [
    { label: 'Telegram', icon: 'telegram', href: profile.socials.find(item => item.label === 'Telegram')?.href },
    { label: 'Instagram', icon: 'instagram', href: profile.socials.find(item => item.label === 'Ig Portfolio')?.href },
    { label: 'Написать на почту', icon: 'mail', href: profile.contact },
  ]
  return <aside className="profile-sidebar" aria-label="Об Ане" data-expanded={expanded}>
    <div className="profile-sidebar-main">
      <div className="profile-panel">
        <div className="profile-identity">
          <div className="profile-photo"><picture><source media="(max-width: 767px)" srcSet="/media/home-canvas/mobile/avatar.png" /><img src="/media/home-canvas/avatar.jpg" alt="Аня Лаврова" width={75} height={75} /></picture><span className="profile-photo-tint" /></div>
          <div className="profile-name"><h1>Лаврова Аня</h1><span className="profile-experience">9+ лет опыта</span></div>
        </div>
        <div id="profile-bio" className="profile-bio">
          <div className="profile-bio-content">
            <p><span className="profile-desktop-copy">{keepShortWords('Арт-директор, ведущий дизайнер. Работала в знаковых дизайн-студиях (Sulliwan, Charmer, Tuman) и в коллаборациях с бигтехом —')}<br />{keepShortWords('Яндекс, Сбер, Авито, а также частными клиентами и бизнесами.')}</span><span className="profile-mobile-copy">Арт-директор, ведущий дизайнер. Работала в&nbsp;знаковых дизайн-студиях (Sulliwan, Charmer, Tuman) и&nbsp;в&nbsp;коллаборациях с&nbsp;бигтехом&nbsp;— Яндекс, Сбер, Авито, а&nbsp;также&nbsp;частными клиентами и&nbsp;бизнесами.</span></p>
            <p>{keepShortWords('Запустила 3 всероссийских спецпроекта и визуально сопровождала более 5 локальных мероприятий.')}</p>
          </div>
        </div>
        <div className="profile-details">
          <div className="profile-details-divider" aria-hidden="true" />
          <button type="button" className="profile-details-toggle" aria-expanded={expanded} aria-controls="profile-bio" onClick={() => setExpanded(value => !value)}>
            {expanded ? 'Свернуть' : 'Подробнее'}<span className="profile-details-icon"><img src={`/media/home-canvas/mobile/${expanded ? 'collapse' : 'expand'}.svg`} alt="" /></span>
          </button>
        </div>
      </div>
      {profile.resume && <ResumeLink className="profile-resume" icon={<><span className="profile-resume-desktop-icon">↓</span><img className="profile-resume-mobile-icon" src="/media/home-canvas/mobile/download.svg" alt="" /></>} />}
    </div>
    <nav className="profile-contacts" aria-label="Контакты">
      {contacts.map(contact => contact.href && <a key={contact.icon} className={`profile-contact-${contact.icon}`} href={contact.href} aria-label={contact.label} title={contact.label} target={contact.icon === 'mail' ? undefined : '_blank'} rel={contact.icon === 'mail' ? undefined : 'noopener noreferrer'}><img className="profile-contact-desktop-icon" src={`/media/home-canvas/${contact.icon}.svg`} alt="" width={24} height={24} /><img className="profile-contact-mobile-icon" src={`/media/home-canvas/mobile/${contact.icon}.svg`} alt="" /></a>)}
    </nav>
  </aside>
}
