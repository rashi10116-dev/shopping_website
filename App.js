
import './App.css';
import Featured from './Featuredproducts';
import Hero from './Hero';
import Nav from './Navbar';
import Trust from './Trust';


function App() {
  return (
    <div className="App">
      <Nav></Nav>
      <Hero></Hero>
      <Trust></Trust>
      <Featured></Featured>
    </div>
  );
}

export default App;
