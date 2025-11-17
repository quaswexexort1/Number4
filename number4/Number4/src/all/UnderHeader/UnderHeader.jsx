import Highlight from '../../assets/Highlighted NFt.png'
import Button from '../../assets/Button.png'

import './UnderHeader.scss'

const UnderHeader = () => {
    return(
        <div className='container2'>
          <header className='HeaderUnderHeader'>
            <div className='asd'>
            <h1>Discover <br /> Digital Art & <br /> Collect NFTs</h1>
            <p>NFT Marketplace UI Created With Anima For <br /> Figma. Collect, Buy And Sell Art From More <br />
            Than 20k NFT Artists.</p>
            <img src={Button} alt="" />
            
            <ul>
                <li>
                    <p>240k+ <br /> Total Sale</p>
                    <p>100k+ <br /> Auctions</p>
                    <p>240k+ <br /> Artist</p>
                </li>
            </ul>
            </div>
            <img src={Highlight} alt="" />
            </header>
        </div>
    )
}

export default UnderHeader