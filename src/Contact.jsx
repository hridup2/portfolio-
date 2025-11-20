import React, {useRef, useState} from 'react'
import emailjs from '@emailjs/browser';
import {ToastContainer, toast} from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";


const Contact = () => {

    const form =useRef();
    const [isSent, setIsSent]=useState(false);

    const sendEmail = (e)=>{
        e.preventDefault();

        emailjs.sendForm(
            "service_id", // replace with your emailjs service id
            "template_id", // replace with your emailjs template id
            "dsasjfajhfahj" //replace with your emailjs public key
        ).then(
          ()=>{
            setIsSent(true);
            form.current.reset(); // reset form fields sfter sending 
            toast.success("Mail sent successfully! ",{
              position:"top-center",
              autoClose:3000,
              hideProgressBar:false,
              closeOnClick:true,
              pauseOnHover:true,
              draggable:true,
              theme:"dark",
            });
          },
          (error)=>{
            toast.error("failed to send mail. Please try again.",{
              position:"top-center",
              autoClose:3000,
              hideProgressBar:false,
              closeOnClick:true,
              pauseOnHover:true,
              draggable:true,
              theme:"dark",
            })
          }
        )
    }

  return (
    <section id='contact' className='flex flex-col items-center justify-center py-6 px-[12vw] md:px-[7vw] lg:px-[vw] text-white bg-black'>
      <ToastContainer/>

      {/* section title */}
      <div className='text-center mb-6'>
         <h2 className="text-4xl font-bold ">CONTACT</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          I’d love to hear any kinds of feedback
        </p>
      </div>

      {/* contact Form */}
      <div className='mt-6 w-full max-w-md p-6 rounded-lg shadow-lg border border-gray-700'>
        <h3 className='text-xl font-semibold text-center'>
           connect with me  <span className="ml-1">🚀</span>
        </h3>

        <form ref={form} onSubmit={sendEmail} className='mt-4 flex flex-col space-y-4'>
          <input type='email'
            name='user_email'
            placeholder='user_email'
            required
            className='w-full p-3 rounded-md border border-gray-700 focus:outline-none focus:border-purple-500 bg-black'
          />
          <input type='text'
            name='subject'
            placeholder='subject'
            required
            className='w-full p-3 rounded-md border border-gray-700 focus:outline-none focus:border-purple-500 bg-black'
          />
           <textarea
            name="message"
            placeholder="Message"
            rows="4"
            required
            className="w-full p-3 rounded-md border border-gray-600 focus:outline-none focus:border-purple-500 bg-black"
          />

          {/* send button */}
          <button type='submit' className='w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition'>send Mail</button>
        </form>
      </div>
    </section>
  )
}

export default Contact
