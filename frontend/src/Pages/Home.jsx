import Navbar from '../Components/Navbar';
import Footer from "../Components/Footer"
import "../Style/style.css"

function Home(){
    return(
        <>
    <Navbar/>
    <div className="Home">
        <div><h1><b>Home</b></h1> </div>
        <div className="home_content">
        <h2><b>Hi,</b>I am Bibhu Dhungel.I am studying B.tech,CSE in 
            Dhemaji Engineering College,Assam.Also I enjoy learning,
            coding and web development, and I’m also creative — I like drawing,
            gaming,singing.I’m curious, hardworking, and always excited to
             learn new things and improve my skills."
        </h2>
        </div>
    </div>  

    <Footer/>

        </>
    )
}
export default Home;