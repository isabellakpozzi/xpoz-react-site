import React from 'react'
import Icon1 from '../../images/socialmedia.jpeg'
import Icon2 from '../../images/socialmedia.jpeg'
import Icon3 from '../../images/socialmedia.jpeg'
import { PackagesContainer,
PackagesWrapper,
PackagesH1,
PackagesH2,
PackagesCard,
PackagesIcon,
PackagesP } from './PackagesElements'

const Packages = () => {
  return (
    <PackagesContainer id="packages">
        <PackagesH1>Our Packages</PackagesH1>
        <PackagesWrapper>
            <PackagesCard>
                <PackagesIcon src={Icon1}/>
                <PackagesH2>Taste Tester</PackagesH2>
                <PackagesP>One time content creation service.</PackagesP>
            </PackagesCard>
            <PackagesCard>
                <PackagesIcon src={Icon2}/>
                <PackagesH2>Grande</PackagesH2>
                <PackagesP>Get your content and management on subscription.</PackagesP>
            </PackagesCard>
            <PackagesCard>
                <PackagesIcon src={Icon3}/>
                <PackagesH2>Venti</PackagesH2>
                <PackagesP>More content, even better management.</PackagesP>
            </PackagesCard>
        </PackagesWrapper>
      
    </PackagesContainer>
  )
}

export default Packages
