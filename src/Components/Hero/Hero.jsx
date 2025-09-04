import './Hero.css'
import Header from '../Header/Header'
// eslint-disable-next-line no-unused-vars
import {motion} from 'framer-motion' 
import Hero_image from '../../assets/hero_image.png'
import Hero_image_back from '../../assets/hero_image_back.png'
import Heart from '../../assets/heart.png'
import Calories from '../../assets/calories.png'
import NumberCounter from 'number-counter'


const Hero = () => {

  
  const transition = {type: 'spring', duration: 3}
  
  return (
    <div id='home' className='hero'>
      <div className='blur blur-h'></div>
      <div className='left-h'>
        <Header />

        <div className='the-best-ad'>
          <motion.div 
            initial={{left: '138px'}}
            whileInView={{left: '8px'}}
            transition={{...transition, type: 'tween'}}
            className='ad-circle'
          >

          </motion.div>
          <span>The best fitnes club in the town</span>
        </div>

        <div className='hero-text'>
          <div>
            <span className='stroke-text'>Shape</span><span>Your</span>
          </div>
          <div>
            <span>Ideal Body</span>
          </div>
          <div>
            <span>In here we will help you to shape and build your ideal body and live up your life to fullest</span>
          </div>
        </div>

        <div className="figures">
          <div>
            <span>
            <NumberCounter end={140} start={0} delay='1' preFix='+' />
            </span>
            <span>Expect coaches</span>
          </div>
          <div>
            <span>
            <NumberCounter end={978} start={0} delay='0.5' preFix='+' />
            </span>
            <span>Numbers joined</span>
          </div>
          <div>
            <span>
            <NumberCounter end={50} start={0} delay='1' preFix='+' />
            </span>
            <span>Fitnes Programs</span>
          </div>
        </div>

        <div className='hero-buttons'>
          <button className='btn'>Get Started</button>
          <button className='btn'>Learn More</button>
        </div>

      </div>

      <div className='right-h'>
        <button className='btn'>Join Now</button>

        <motion.div
         className='heart-rate'
         transition={transition}
         initial={{right: '-1em'}}
         whileInView={{right: '4rem'}}
         >
          <img src={Heart} alt="Heart image" />
          <span>Heart Rate</span><span>116 bpm</span>
        </motion.div>

        <img className='hero-image' src={Hero_image} alt="" />
        <motion.img
         className='hero-image-back'
          src={Hero_image_back} 
          alt="" 
          initial={{right: '10rem'}}
          whileInView={{right: '30rem'}}
          transition={{...transition, type: 'tween'}}
           />

        <motion.div className='calories'
          transition={transition}
          initial={{ right: '37rem' }}
          whileInView={{ right: '28rem' }}
        >
          <img src={Calories} alt="" />
          <div>
            <span>Calories Burned</span>
            <span>220 kcal</span>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default Hero
