import { AboutHero, ContactUs, FAQ, HowWeWork } from './components';
import { UseTitle } from './../../components/UseTitle';

export const AboutUs = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      
      <main>
        <UseTitle title={"About Us"}/>
        <AboutHero />
        <HowWeWork />
        <ContactUs />
        <FAQ/>
      </main>
    </div>
  )
}
