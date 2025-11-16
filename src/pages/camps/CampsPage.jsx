import { AllCamps } from "./AllCamps"
import { CampHeroSlider } from "./CampHeroSlider"
import { OrganiseCampForm } from "./OrganiseCampForm"
import { UseTitle } from './../../components';


export const CampsPage = () => {
  return (
    <>
      <UseTitle title={"Camps"}/>
      <CampHeroSlider/>
      <AllCamps/>
      <OrganiseCampForm/>
    </>
  )
}
