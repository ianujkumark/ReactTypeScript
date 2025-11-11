import axios from "axios"
import { useEffect, useState, type ChangeEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"

interface dt {
    id: number,
    name: string,
    email: string,
    age: number,
    city: string,
    role: string,
    isActive: boolean
}


const ViewPage = () => {

    const [data,setData]= useState<dt>({
        id: 0,
        name: "",
        email: "",
        age: 0,
        city: "",
        role: "",
        isActive: false,
    })
    const [err,setErr]= useState<string>("")
    const [suc,setSuc]= useState<string>("")
    const {id}= useParams()
    const navigate= useNavigate()

    useEffect(()=>{
        axios.get(`http://localhost:4000/EmployeeData/${id}`)
        .then((res)=>{
            setData(res.data)
        })
        .catch((err)=>setErr("Details not available!"))
    },[])

    const handleChange= (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name , value}= e.target
        if(name==="age" || name==="id"){
            setData((prev)=>({...prev,[name]:Number(value)}))
        }
        else if(name==="isActive")
        {
            setData((prev)=>({...prev,[name]: value==="true"}))   
        }
        else{
            setData((prev)=>({...prev,[name]:(value)}))
        }
    }

    const handleSubmit= (e: React.FormEvent) =>{

        e.preventDefault()
        if(!data.id || !data.age || !data.email || !data.role || !data.name)
        {
            setErr("ALL FIELDS ARE REQUIRED!")
            return
        }
        const newData: dt={
            id: data.id,
            name: data.name,
            role: data.role,
            age: data.age,
            email: data.email,
            city: data.city,
            isActive: data.isActive
        }
        axios.put(`http://localhost:4000/EmployeeData/${String(id)}`,newData)
        .then((res)=>{
            setSuc("UPDATED SUCCESFULLY!")
            setTimeout(()=>
            {
                navigate('/')
                return
        },4000)
        })
        .catch((err)=>setErr("CANNOT UODATE AT THE MOMENT!"))
    }


    return (
        <div className="container mt-4">
        <form onSubmit={handleSubmit}>
            <div className="form-group">
            <label htmlFor="id" className="form-lable">ID</label>
            <input type="number" id="id" name="id" className="form-control" value={data.id} data-testId="" onChange={handleChange}/>
            </div>

            <div className="form-group">
            <label htmlFor="name" className="form-lable">Name</label>
            <input type="text" id="name" name="name" className="form-control" value={data.name} data-testId="" onChange={handleChange}/>
            </div>

            <div className="form-group">
            <label htmlFor="email" className="form-lable">EMAIL</label>
            <input type="email" id="email" name="email" className="form-control" value={data.email} data-testId="" onChange={handleChange}/>
            </div>

            <div className="form-group">
            <label htmlFor="role" className="form-lable">ROLE</label>
            <input type="text" id="role" name="role" className="form-control" value={data.role} data-testId="" onChange={handleChange}/>
            </div>

            <div className="form-group">
            <label htmlFor="isActive" className="form-lable">STATUS</label>
            <select id="isActive" name="isActive" value={data.isActive===true ? "true" : "false"} className="form-select" data-testId="" onChange={handleChange}>
                <option value={data.isActive===true ? "true" : "false"}>{data.isActive===true ? "true" : "false"}</option>
                <option value={data.isActive===true ? "false" : "true"}>{data.isActive===true ?  "false" : "true" }</option>
            </select>
            </div>
            <button className="btn btn-success">Update</button>
        </form>
        {err}
        {suc}
        </div>
    )
}

export default ViewPage