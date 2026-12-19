import { formatter } from "../util/investment.js";

export default function Results({results, userInput}){
    return(
        <section id="result">
            <table >
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment Value</th>
                        <th>Interest(Year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capital</th>
                    </tr>
                </thead>
                <tbody>
                    {results.map((yearData) => (
                    <tr key={yearData.year}>
                        <td>{yearData.year} </td>
                        <td>{formatter.format(yearData.valueEndOfYear)}</td>
                        <td>{formatter.format(yearData.interest)}</td>
                        <td>{formatter.format(
                            yearData.valueEndOfYear-
                            userInput.initialInvestment-
                            userInput.annualInvestment * yearData.year
                        )}
                            </td>
                            <td>{formatter.format(
                            userInput.initialInvestment+
                            userInput.annualInvestment * yearData.year
                        )}
                        </td>
                        
                    </tr>
                ))}


                </tbody>
            </table>

        </section>
    );


}