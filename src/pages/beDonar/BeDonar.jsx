import { DonorRegistrationForm } from "./DonorRegistrationForm"
import { EligibilityChecklist } from "./EligibilityChecklist"
import { UseTitle } from './../../components';
UseTitle

export const BeDonar = () => {
  return (
    <>
      <UseTitle title={"Become Donor"}/>
      <EligibilityChecklist />
      <DonorRegistrationForm />
    </>


  )
}
