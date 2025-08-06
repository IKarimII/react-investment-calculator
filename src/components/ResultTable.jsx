import { formatter } from "../util/investment";
export default function ResultTable({annualData = [], values = {}}) {

    const body = annualData.map((yearData) => {
        return (
            <tr key={yearData.year}>
                <td>{yearData.year}</td>
                <td>{formatter.format(yearData.valueEndOfYear)}</td>
                <td>{formatter.format(yearData.interest)}</td>
                <td>{formatter.format(yearData.valueEndOfYear - yearData.annualInvestment*Number(yearData.year) - values.initial)}</td>
                <td>{formatter.format(values.initial + values.annual*Number(yearData.year))}</td>
            </tr>
        
        )
});

    return (
        <table id="result">
        <thead>
            <tr>
                <th>Year</th>
                <th>Investment Value</th>
                <th>Interest (Year)</th>
                <th>Total Interest</th>
                <th>Invested Capital</th>
            </tr>
        </thead>

        <tbody>
            {body}
        </tbody>

        </table>
    );
};
