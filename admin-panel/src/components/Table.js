export default function Table({ columns, data, renderActions }) {
  return (
    <div className="overflow-x-auto bg-white shadow rounded">
      <table className="w-full text-left border-collapse">
        
        {/* Header */}
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col, index) => (
              <th key={index} className="p-3 border-b">
                {col}
              </th>
            ))}
            {renderActions && <th className="p-3 border-b">Actions</th>}
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="text-center p-4">
                No Data Found
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                
                {Object.values(row).map((value, index) => (
                  <td key={index} className="p-3 border-b">
                    {value}
                  </td>
                ))}

                {renderActions && (
                  <td className="p-3 border-b">
                    {renderActions(row)}
                  </td>
                )}

              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}