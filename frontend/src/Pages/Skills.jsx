
import Navbar from '../Components/Navbar';
import Footer from "../Components/Footer"
import "../Style/style.css"


function Skills(){
    return(
        <>
         <Navbar />  
       <div class="Skill">
            <div><h1>Skills</h1></div>
            <div class="skill_content">
                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JAvaScript</li>
                    <li>C++</li>
                    <li>Python</li>
                </ul>
            </div>




       </div>
       <Footer />
        </>
    )
}
export default Skills;