import { useRef } from 'react'
import emailjs from '@emailjs/browser';
import './Join.css'

const Join = () => {

    const formRef = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm('service_chq0mdu', 'template_sa1o6d8', formRef.current, {
                publicKey: 'QA9keXsp9qPRza7Gd',
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                },
                (error) => {
                    console.log('FAILED...', error.text);
                },
            );
    };


  return (
    <div className='join' id='join-us'>
        <div className='left-j'>
            <hr />
            <div>
                <span style={{marginRight: '1rem'}} className='stroke-text'>Ready To</span>
                <span>Level Up</span>
            </div>
              <div>
                  <span style={{ marginRight: '1rem' }} >Your Body</span>
                  <span className='stroke-text'>With Us?</span>
              </div>
        </div>
        <div className='right-j'>
            <form onSubmit={sendEmail} ref={formRef} className='email-container'>
                <input type="email" name='user_email' placeholder='example@ex.com' />
                <input className='btn btn-join' type="submit" />
            </form>
        </div>
    </div>
  )
}

export default Join
