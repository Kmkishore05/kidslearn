import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'


const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className='about-left'>
        <img src={about_img} alt='' className='about-img' />
        <img src={play_icon} alt='' className='play-icon' onClick={()=> {setPlayState(true)}}/>
      </div>
      <div className='about-right'>
        <h3>ABOUT KIDS LEARN</h3>
        <h2>Creating Worlds Smartest Brain Today</h2>
        <p>At Kids Learn, we are dedicated to fostering the intellectual growth and curiosity of children, shaping the world's smartest minds today. Our innovative educational programs are designed to stimulate critical thinking, creativity, and a love for learning in young minds. We believe that every child has the potential to achieve greatness, and our mission is to provide them with the tools and resources they need to excel. Our team of experienced educators and specialists are committed to creating a nurturing and supportive atmosphere where children can develop their unique talents and abilities. We understand that learning is a lifelong journey, and we strive to instill a passion for knowledge that will stay with our students throughout their lives. Join us in our mission to create the world's smartest brains today and watch your child grow into a confident, capable, and curious individual who is ready to take on the challenges of tomorrow.</p>

      </div>
    </div>
  )
}

export default About;
