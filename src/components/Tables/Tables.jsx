export default function Table({ columns, data }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[640px] bg-white border rounded-lg shadow">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} className="px-4 py-2 border-b text-left">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-gray-100">
              {columns.map((col) => (
                <td key={col} className="px-4 py-2 border-b">{row[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
