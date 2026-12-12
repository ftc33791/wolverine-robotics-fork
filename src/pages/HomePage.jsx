import React, { useState } from 'react';
import { Btn, BlueField, Reveal, SectionHead, Block, Card, Photo } from '../components/ui/Kit';
import { HOME_HIGHLIGHTS } from '../data.js';
import { byTag } from '../photos.js';

const allStudents = (t) => t.roster.length + t.newMembers.length + t.extended.length;

const MemberPhoto = ({ member }) => {
  const [err, setErr] = useState(false);
  return err
    ? <div className="flex h-full w-full items-center justify-center text-2xl font-medium" style={{ background: 'var(--tint-blue)' }}>{member.initials}</div>
    : <img src={member.image} alt={member.name} loading="lazy" className="v-photo" onError={() => setErr(true)} />;
};

const HomePage = ({ onNavigate, teamMembers }) => {
  const robotPhoto = byTag('robot')[0];
  const n = allStudents(teamMembers);
  const featured = teamMembers.roster.filter((m) => m.name !== 'Kalvik Das').slice(0, 6);

  const tiles = [
    { cls: 't-cream', label: 'OUR ROBOTS', num: '01', title: 'Built for competition.', link: 'Meet our robots', to: 'robots', image: '/photos/c-gsp_4345.jpg', alt: 'Wolverine Robotics robot 33791 on the field' },
    { cls: 't-blue', label: 'THE TEAM', num: '02', title: `${n} students, one pack.`, link: 'Meet the pack', to: 'team', image: '/data/team-pack.jpg', alt: 'Wolverine Robotics team members at competition' },
    { cls: 't-peach', label: 'SPONSORS', num: '03', title: 'Help us compete this season.', link: 'Become a sponsor', to: 'sponsors', image: '/data/logo.svg', alt: 'Wolverine Robotics logo', logo: true },
    { cls: 't-yellow', label: 'CONTACT', num: '04', title: 'Questions? Send us an email.', link: 'Get in touch', to: 'contact', image: '/data/logo.svg', alt: 'Wolverine Robotics logo', logo: true },
  ];

  return (
    <div>
      <BlueField hero>
        <Reveal><p className="v-mono" style={{ opacity: 0.85 }}>FTC TEAM 33791 · SEASON 2026-27</p></Reveal>
        <h1 className="v-h1 mt-6" style={{ animation: 'fade-up 0.9s 0.1s var(--ease-out-expo) both' }}>Wolverine<br />Robotics</h1>
        <p className="v-lead mx-auto mt-8" style={{ maxWidth: '34rem', animation: 'fade-up 0.9s 0.25s var(--ease-out-expo) both' }}>
          A second-year FIRST Tech Challenge team from Wakeland High School in Frisco, Texas.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" style={{ animation: 'fade-up 0.9s 0.4s var(--ease-out-expo) both' }}>
          <Btn variant="onBlue" onClick={() => onNavigate('robots')}>Meet our robots</Btn>
          <Btn variant="line" onClick={() => onNavigate('team')}>The pack</Btn>
        </div>
      </BlueField>

      <Block>
        <div className="v-tiles">
          {tiles.map((t) => (
            <button key={t.num} className={`v-tile ${t.cls}`} onClick={() => onNavigate(t.to)}>
              <span className="top v-mono"><span>{t.label}</span><span>{t.num}</span></span>
              <span className="my-4 block w-full overflow-hidden rounded-lg border" style={{ aspectRatio: '4 / 3', borderColor: 'var(--rule)', ...(t.logo ? { background: '#ffffff', padding: '0.5rem' } : {}) }}>
                <img src={t.image} alt={t.alt} loading="lazy" className={t.logo ? 'h-full w-full object-contain' : 'h-full w-full object-cover'} />
              </span>
              <span>
                <span className="v-h3 block">{t.title}</span>
                <span className="link block">{t.link} →</span>
              </span>
            </button>
          ))}
        </div>
      </Block>

      <Block>
        <SectionHead
          eyebrow="ENGINEERING · FTC 33791"
          title="Our robots"
          intro="From custom CAD and drivetrain fabrication to autonomous pathing and vision tracking, we design, build, and program every robot in-house."
        />
        {robotPhoto && (
          <div className="mx-auto max-w-3xl">
            <Card><div className="v-ratio-43"><Photo src={robotPhoto.src} alt={robotPhoto.alt} /></div></Card>
          </div>
        )}
        <div className="mt-10"><Btn onClick={() => onNavigate('robots')}>Explore our robots →</Btn></div>
      </Block>

      <Block narrow>
        <SectionHead eyebrow="SEASON RECORD" title="Achievements" />
        <div className="flex flex-wrap justify-center gap-2">
          {HOME_HIGHLIGHTS.achievementBadges.map((t) => <span key={t} className="v-chip">{t}</span>)}
        </div>
      </Block>

      <Block>
        <SectionHead eyebrow="OUR STUDENTS" title="The pack" />
        <div className="v-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
          {featured.map((m, i) => (
            <Reveal key={m.name} delay={i * 50}>
              <button className="block w-full" onClick={() => onNavigate('team')}>
                <div className="v-ratio-sq rounded-xl"><MemberPhoto member={m} /></div>
                <p className="mt-3 text-sm font-medium">{m.name}</p>
                <p className="v-mono v-dim mt-1" style={{ fontSize: '.78rem' }}>{m.roles[0]}</p>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="v-mono v-dim mt-10">+{n - featured.length} more students</p>
        <div className="mt-4"><Btn variant="ghost" onClick={() => onNavigate('team')}>Full roster →</Btn></div>
      </Block>

      <BlueField>
        <p className="v-mono" style={{ opacity: 0.85 }}>SUPPORTED BY WAKELAND HIGH SCHOOL AND WAKELAND NHS</p>
        <h2 className="v-h2 mt-4">Help us compete.</h2>
        <p className="v-lead mx-auto mt-5" style={{ maxWidth: '32rem' }}>Sponsorship pays for entry fees, robot parts, travel, and outreach.</p>
        <div className="mt-8"><Btn variant="onBlue" onClick={() => onNavigate('sponsors')}>Become a sponsor →</Btn></div>
      </BlueField>
    </div>
  );
};

export default HomePage;
