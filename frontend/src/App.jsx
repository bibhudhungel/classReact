import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Skills from "./Pages/Skills";
import Contact from "./Pages/Contact";
import Education from "./Pages/Education";
import Weather from "./Pages/Weather";


function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/skills" element={<Skills />} />
<Route path="/Contact" element={<Contact/>} />
<Route path="/Education" element={<Education/>}/>
<Route path="/Weather" element={<Weather/>}/>
</Routes>
</BrowserRouter>
);
}
export default App;