import logo from '../../assets/logo.png'
import SignUp from '../../assets/SignUp.png'

import './Header.scss'

const Header = () => {
    return(
        <div className='container1'>
         <header className="HeaderHeader">
                <img src={logo} alt="" />

                <ul>
                    <li><a href="#">Marketplace</a></li>
                    <li><a href="#">Rankings</a></li>
                    <li><a href="#">Connect a wallet</a></li>
                </ul>
                
                <img src={SignUp} alt="" />
         </header>
        </div>
    )
}

export default Header