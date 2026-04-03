
import Navbar from '../Components/Navbar';
import Footer from "../Components/Footer"
import "../Style/style.css"


function Contact(){
    return(
        <>
         <Navbar />  
        <div class="contact">
            <div class="Contact_text"> <h1><b>Contact info</b></h1> </div>
            <div class="contact_content">
                <ul>
                    <li>Email=abc@gmail.com</li>
                    <li>Instagram id=abc_coder</li>
                    <li>Linkedin = https://www.linkedin.com/in/username </li>
                </ul>
            </div>
                
           


        </div>
        <Footer />
       
       
        </>
    )
}
export default Contact;