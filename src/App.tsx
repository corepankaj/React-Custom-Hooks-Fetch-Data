import './App.css'
import useFetch from './Component/useFetch'

function App() {

  const [data, loading, error] = useFetch("https://jsonplaceholder.typicode.com/users");

  if (loading) {
    return <p>Loading..</p>
  }
  if (error) {
    return <p>Error..</p>
  }
  return (
    <>
      <p><strong>React Custom Hooks</strong></p>
      <table className="w-full border border-gray-300">
                <thead className="bg-gray-200">
                    <tr>
                        <th className="border px-4 py-2 text-left">ID</th>
                        <th className="border px-4 py-2 text-left">Name</th>
                        <th className="border px-4 py-2 text-left">Email</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-100">
                            <td className="border px-4 py-2">{item.id}</td>
                            <td className="border px-2 py-2">{item.name}</td>
                            <td className="border px-2 py-2">{item.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
    </>
  )
}

export default App
