import { profile } from '../../data/profile'
import { ResumeLink } from '../../components/Links'
import { keepShortWords } from '../../utils/typography'

export function ProfileSidebar() {
  const contacts = [
    { label: 'Telegram', icon: 'telegram', href: profile.socials.find(item => item.label === 'Telegram')?.href },
    { label: 'Instagram', icon: 'instagram', href: profile.socials.find(item => item.label === 'Ig Portfolio')?.href },
    { label: 'Написать на почту', icon: 'mail', href: profile.contact },
  ]
  return <aside className="profile-sidebar" aria-label="Об Ане">
    <div className="profile-sidebar-main">
      <div className="profile-panel">
        <div className="profile-identity">
          <div className="profile-photo"><img src="/media/home-canvas/avatar.jpg" alt="Аня Лаврова" width={75} height={75} /></div>
          <div className="profile-name"><h1>Лаврова Аня</h1><span className="profile-experience">9+ лет опыта</span></div>
        </div>
        <div id="profile-bio" className="profile-bio">
          <p>{keepShortWords('Арт-директор, ведущий дизайнер. Работала в знаковых дизайн-студиях (Sulliwan, Charmer, Tuman) и в коллаборациях с бигтехом —')}<br />{keepShortWords('Яндекс, Сбер, Авито, а также частными клиентами и бизнесами.')}</p>
          <p>{keepShortWords('Запускала крупные всероссийские спецпроекты и оформляла локальные мероприятия.')}</p>
        </div>
      </div>
      {profile.resume && <ResumeLink className="profile-resume" />}
    </div>
    <nav className="profile-contacts" aria-label="Контакты">
      {contacts.map(contact => contact.href && <a key={contact.icon} href={contact.href} aria-label={contact.label} title={contact.label} target={contact.icon === 'mail' ? undefined : '_blank'} rel={contact.icon === 'mail' ? undefined : 'noopener noreferrer'}><img src={`/media/home-canvas/${contact.icon}.svg`} alt="" width={24} height={24} /></a>)}
    </nav>
  </aside>
}
