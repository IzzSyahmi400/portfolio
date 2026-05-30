import { getSettings, getExperience, getProjects, getGroupedSkills } from '@/lib/db'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import ScrollObserver from '@/components/ScrollObserver'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [settings, experience, projects, skills] = await Promise.all([
    getSettings(),
    getExperience(),
    getProjects(),
    getGroupedSkills(),
  ])

  return (
    <>
      <ScrollObserver />
      <Navbar name={settings.name || ''} />
      <main>
        <Hero
          name={settings.name || ''}
          title={settings.title || ''}
          summary={settings.summary || ''}
          email={settings.email || ''}
          linkedin={settings.linkedin || ''}
          location={settings.location || ''}
        />
        <Experience items={experience} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Education />
        <Contact
          email={settings.email || ''}
          phone={settings.phone || ''}
          location={settings.location || ''}
          linkedin={settings.linkedin || ''}
        />
      </main>
      <Footer name={settings.name || ''} />
    </>
  )
}
