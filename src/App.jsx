import { useState } from "react";
import { calculateInvestmentResults } from "./util/investment.js";
import Header from "./components/Header.jsx";
import UserInput from "./components/UserInput.jsx";
import ResultTable from "./components/ResultTable.jsx";

function App() {

  const [values, setValues] = useState({initial:null , annual: null, expected: null, duration: null });

  let calculateTable = true;
      
      for (const key in values) {
        values[key] == null ? calculateTable = false : null;
      };

  let results = [];
  if (calculateTable) {
    results = calculateInvestmentResults(values);
  }

  function handleInput(type, event) {
      setValues(prev => ({...prev, [type]: Number(event.target.value) }));
    }
  return (
    <>
    <Header/>
    <UserInput values={values} handleInput={handleInput}/>
    <ResultTable annualData={results} values={values} />
    </>
  )
};

export default App;
