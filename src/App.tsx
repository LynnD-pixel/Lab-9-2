import { CharacterCounter } from "./components/CharacterCounter/CharacterCounter";
import './App.css'

export default function App() {
  return (
    <div className="container">
    <CharacterCounter minWords={50} maxWords={200} targetReadingTime={1} />    
    </div>  
  );
}
