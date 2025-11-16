import { AvailableDonorsList, BloodAvailability, EmergencyHelpline, SearchForDonors } from "./components"
import { UseTitle } from './../../components/UseTitle';


export const FindDonar = () => {
  return (
    <>
      <UseTitle title={"Find Donor"}/>
      <SearchForDonors />
      <BloodAvailability />
      <AvailableDonorsList />
      <EmergencyHelpline />
    </>

  )
}
