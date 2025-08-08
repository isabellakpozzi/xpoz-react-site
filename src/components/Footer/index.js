import React from 'react'
import { FooterContainer,
FooterWrap,
FooterLinksContainer,
FooterLinksWrap,
FooterLinkItems,
FooterLinkTitle,
FooterLink } from './FooterElements'

const Footer = () => {
  return (
    <FooterContainer>
        <FooterWrap>
            <FooterLinksContainer>
                <FooterLinksWrap>
                    <FooterLinkItems>
                        <FooterLinkTitle>Learn More.</FooterLinkTitle>
                            <FooterLink to='/contactus'>Join the Team.</FooterLink>
                            <FooterLink to='/contactus'>Reviews.</FooterLink>
                            <FooterLink to='/contactus'>The Process.</FooterLink>
                    </FooterLinkItems>
                </FooterLinksWrap>
            </FooterLinksContainer>
        </FooterWrap>
      
    </FooterContainer>
  )
}

export default Footer
