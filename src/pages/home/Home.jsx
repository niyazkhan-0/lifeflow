
import {HeroSection, WhyDonateBlood, HowItWorks, UpComingCamps, RealStories } from "./components"
import { UseTitle } from './../../components/UseTitle';

export const Home = () => {
  
  return (
    <>
      <UseTitle title={"Home"}/>
      <HeroSection/>
      <WhyDonateBlood />
      <HowItWorks/>
      <UpComingCamps/>
      <RealStories/>
    </>
  )
}
