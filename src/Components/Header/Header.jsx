import './Header.css'
import { useState } from 'react'
import Bars from '../../assets/bars.png'
import Logo from '../../assets/logo.png'
import { Link } from 'react-scroll'

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (

    <div className='header'>
      <img className='logo' src={Logo} alt="Logo image Header" />
      {menuOpen === false ? (
        <div className='moblie'> 
          <img style={{width: "2rem", cursor: "pointer"}} src={Bars} alt="Bars" onClick={() => setMenuOpen(true)}/>
        </div>
      ) : (
        
          <ul className='header-menu'>
            <button className='menu-close' onClick={() => setMenuOpen(false)}>X</button>
            <li><Link to='home' smooth={true} offset={-100} duration={500}>Home</Link></li>
            <li><Link to='programs' smooth={true} offset={-100} duration={500}>Programs</Link></li>
            <li><Link to='reasons' smooth={true} offset={-100} duration={500}>Reasons</Link></li>
            <li><Link to='plans' smooth={true} offset={-100} duration={500}>Plans</Link></li>
            <li><Link to='testimonials' smooth={true} offset={-100} duration={500}>Testimonials</Link></li>
          </ul>
        
      )}

      <ul className='header-menu pc'>
        <li><Link to='home' smooth={true} offset={-100} duration={500}>Home</Link></li>
        <li><Link to='programs' smooth={true} offset={-100} duration={500}>Programs</Link></li>
        <li><Link to='reasons' smooth={true} offset={-100} duration={500}>Reasons</Link></li>
        <li><Link to='plans' smooth={true} offset={-100} duration={500}>Plans</Link></li>
        <li><Link to='testimonials' smooth={true} offset={-100} duration={500}>Testimonials</Link></li>
      </ul>
    </div>
  )
}

export default Header
