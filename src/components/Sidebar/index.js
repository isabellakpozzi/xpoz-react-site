import React from 'react'
import { SidebarContainer, 
    Icon, CloseIcon, 
    SidebarWrapper, 
    SidebarLink, 
    SidebarMenu, 
    SideBtnWrapper, 
    SidebarRoute } from './SidebarElements'

const index = ({ isOpen, toggle }) => {
  return (
    <SidebarContainer isOpen={isOpen} onClick={toggle}>
        <Icon>
            <CloseIcon />
        </Icon> 
        <SidebarWrapper>
            <SidebarMenu>
                <SidebarLink to="about" onClick={toggle}>
                    About
                </SidebarLink>
                <SidebarLink to="services" onClick={toggle}>
                    Services
                </SidebarLink>
                <SidebarLink to="contactus" onClick={toggle}>
                    Contact Us
                </SidebarLink>
            </SidebarMenu>
            <SideBtnWrapper>
                <SidebarRoute to="/signin">
                    Sign In
                </SidebarRoute>
            </SideBtnWrapper>
        </SidebarWrapper>
    </SidebarContainer>
  )
}

export default index
