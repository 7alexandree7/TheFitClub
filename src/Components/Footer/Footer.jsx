import './Footer.css'
import GitHub from '../../assets/github.png'
import instagram from '../../Assets/insta.png'
import linkedIn from '../../Assets/linkedin.png'
import logo from '../../Assets/logo.png'

const Footer = () => {
    return (
        <div className='footer-container'>
            <hr />
            <div className="footer">
                <div className="social-links">
                    <img src={GitHub} alt="" />
                    <img src={instagram} alt="" />
                    <img src={linkedIn} alt="" />
                </div>
                <div className='logo-footer'>
                    <img src={logo} alt="" />
                </div>
            </div>

            <div className='blur f-blur1'></div>
            <div className='blur f-blur2'></div>
        </div>
    )
}

export default Footer
