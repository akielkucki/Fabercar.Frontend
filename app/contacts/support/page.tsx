const openTime = [{
  day: 'Sunday',
  open: '08:00',
  close: '18:00',
}]

export default function SupportPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Supporto e Orari</h1>
      <div className="overflow-hidden rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Giorno</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mattina</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pomeriggio</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {openTime.map((row) => (
              <tr key={row.day}>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{row.day}</td>
                <td className="px-6 py-4 whitespace-nowrap">{row.open}</td>
                <td className="px-6 py-4 whitespace-nowrap">{row.close}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
