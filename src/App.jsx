import { useState } from "react";
import Input from "./main";
import cities from "./cities"

function App() {
 const [search,setSearch]=useState("")
   function handleChange(e){
    setSearch(e.target.value)
    
    }
    
 const suggestion = search
  ? cities.find(
      (city) =>
        city.startsWith(search)
        
    )
  : "";


  const remainingSuggestion = suggestion
  ? suggestion.slice(search.length)
  : "";


  const handleKeyDown = (e) => {
  if (e.key === "Tab" && suggestion) {
    e.preventDefault();
    setSearch(suggestion);
  }
};

  console.log(suggestion);
  console.log(remainingSuggestion);
  
  
  return (
    <div >
      <Input handleChange={handleChange} value={search} hint={remainingSuggestion?suggestion:""} handleKeyDown={handleKeyDown}/>
    </div>
  );
}

export default App;
