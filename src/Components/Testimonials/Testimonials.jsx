import { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { testimonialsData } from "../../Data/TestimonialsData/testimonialsData";
import leftArrow from "../../assets/leftArrow.png"
import rightArrow from "../../assets/rightArrow.png"
import './Testimonials.css'

const Testimonials = () => {

    const transition = { type: 'spring', duration: 3 }

    const [selected, setSelected] = useState(0);
    const tLength = testimonialsData.length;

    return (
        <div id='testimonials' className='testimonials'>

            <div className='left-t'>
                <span>Testimonials</span>
                <span className='stroke-text'>What they</span>
                <span>say about us</span>
                <div style={{minHeight: "100px"}}>
                    <motion.span
                        key={selected}
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        transition={transition}

                    >{testimonialsData[selected].review}</motion.span>
                </div>
              
                <div>
                    <span
                        style={{ color: 'var(--orange)' }}>              
                        {testimonialsData[selected].name}
                    </span>
                        {" - "} {testimonialsData[selected].status}
                    
                </div>
            </div>
            <div className='right-t'>
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ ...transition, duration: 2 }}
                    className="border-effect left"
                ></motion.div>


                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ ...transition, duration: 2 }}
                    className="border-effect right"
                ></motion.div>

                <motion.img
                key={selected}
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={transition}

                 src={testimonialsData[selected].image}
                  alt=""
                   />
                <div className='arrows'>
                    <img onClick={() => setSelected( selected === 0 ? tLength - 1 : selected - 1)} src={leftArrow} alt="" />
                    <img onClick={() => setSelected( selected === tLength - 1 ? 0 : selected + 1)} src={rightArrow} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Testimonials
