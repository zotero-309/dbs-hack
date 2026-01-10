

function dashboardtable({data}:any) {
    return (
        <div className="App">
            <table>
                <tr>
                    <th>Group</th>
                    <th>Balance</th>
                </tr>
                {data.map((val, key) => {
                    return (
                        <tr key={key}>
                            <td>{val.group}</td>
                            <td>{val.totalExpense}</td>
                        </tr>
                    )
                })}
            </table>
        </div>
    );
}

export default dashboardtable;