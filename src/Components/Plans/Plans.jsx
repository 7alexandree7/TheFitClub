import { plansData } from '../../Data/PlansData/plansData.jsx'
import whiteTick from '../../assets/whiteTick.png'
import './Plans.css'

const Plans = () => {
  return (
    <div id='plans' className='plans-container'>

      <div className='blur blur-t blur-p1'></div>
      <div className='blur blur-t blur-p2'></div>

      <div className="programs-header">
        <span className='stroke-text'>Ready to start</span>
        <span>Your Journey</span>
        <span className='stroke-text'>Now withus</span>
      </div>

      <div className='plans'>
        {plansData.map((plan, i) => (
          <div className='plan' key={i}>
            {plan.icon}
            <span>{plan.name}</span>
            <span>$ {plan.price}</span>
            <div className="features">
              {plan.features.map((feature, i) => (
                <div className='feature' key={i}>
                  <img src={whiteTick} alt="" />
                  <span key={i}>{feature}</span>
                </div>
              ))}
            </div>
            <div>
              <span>{'See more benefits -> '}</span>
            </div>
            <div className='join-now'>
              <button className='btn'>Join Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Plans
