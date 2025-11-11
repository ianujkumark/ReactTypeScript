import axios from "axios"
import { useEffect, useState } from "react"
import 'bootstrap/dist/css/bootstrap.min.css'
import { useNavigate } from "react-router-dom"

interface dt {
    id: number
    name: string
    email: string
    age: number
    city: string
    role: string
    isActive: boolean
}

const Home = () => {
    const [data, setData] = useState<dt[]>([])
    const [err, setErr] = useState("")
    const [suc, setSuc] = useState("")

    const navigate= useNavigate()

    const deleteData = async (id:number) => {
        try{
            await axios.delete(`http://localhost:4000/EmployeeData/${id}`)
            setSuc("Successfully deleted")
            setErr("")
            fetchData()
        }
        catch(err){
            setErr("Unable to delete at the moment")
        }
    }

    const fetchData = async () => {
        try {
            const res = await axios.get('http://localhost:4000/EmployeeData')
            setData(res.data)
            console.log(res.data)
        } catch (err) {
            setErr("Error while receiving data!")
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleView = (id:number) => {
        navigate(`/data/${id}`)
        return
    }

    return (
        <div className="container mt-4">
            <button onClick={()=>navigate('/newData')}>NEW EMPLOYEE</button>
            <h2 className="text-center mb-4">Employee Data</h2>
            {err && <div className="text-danger">{err}</div>}
            {suc && <div className="text-success">{suc}</div>}
            {!err && 
            <table className="table table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>EMAIL</th>
                        <th>ROLE</th>
                        <th>IS ACTIVE</th>
                        <th colSpan={2}></th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((it) => (
                        <tr key={it.id} className={it.isActive ? "table-success" : ""}>
                            <td>{it.id}</td>
                            <td>{it.name}</td>
                            <td>{it.email}</td>
                            <td>{it.role}</td>
                            <td className={it.isActive ? "text-success fw-bold" : "text-danger fw-bold"}>
                                {it.isActive ? "Active" : "Not Active"}
                            </td>
                            <td><button className=" btn btn-success" onClick={()=> handleView(it.id)}>View</button></td>
                            <td><button className=" btn btn-danger" onClick={()=> deleteData(it.id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            }
        </div>
    )
}

export default Home
