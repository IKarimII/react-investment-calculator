export default function UserInput( {values, handleInput }) {

    return (
        <section id="user-input">
        <div  className="input-group"  >
            <p>
            <label htmlFor="initInvestment">Initial Investment</label>
            <input type="number" value={values.initial}  name="initInvestment" required onChange={(e) => handleInput("initial", e)}/>
            </p>

            <p>
            <label htmlFor="anuInv">Annual Investment</label>
            <input type="number" value={values.annual}  name="anuInv" required onChange={(e) => handleInput("annual", e)}/>
            </p>
        </div>
        <div  className="input-group">  
            <p>
            <label htmlFor="ExpReturn">Expected Return</label>
            <input type="number" value={values.expected}  name="ExpReturn" required onChange={(e) => handleInput("expected", e)}/>
            </p>

            <p>
            <label htmlFor="duration">Years</label>
            <input type="number" value={values.duration} name="duration" required onChange={(e) => handleInput("duration", e)}/>
            </p>
        </div>
        </section>
    );
}