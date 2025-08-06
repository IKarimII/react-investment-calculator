import investmentIMG from "../assets/investment-calculator-logo.png";

export default function Header() {
    return (
    <header id="header">
      <img src={investmentIMG} alt="" />
      <h1>React Investment Calculator</h1>
    </header>
    );
}