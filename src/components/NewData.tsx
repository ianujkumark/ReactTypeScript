import axios from "axios"
import { useState, type ChangeEvent } from "react"
import { useNavigate } from "react-router-dom"

interface dt{
    id: string,
    name: string,
    email: string,
    age: number,
    city: string,
    role: string,
    isActive: boolean
}

const NewData= () => {

        const [formData,setFormData]= useState<dt>({
            id: "",
            name: "",
            email: "",
            age: 0,
            city: "",
            role: "",
            isActive: false,
        })

        const [err,setErr]= useState<string>("")
        const [suc,setSuc]= useState<string>("")
        const  navigate= useNavigate()

        function generateRandomId(): number {
            return Math.floor(100000 + Math.random() * 900000);
        }



        const handleChange= (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>{
            const {name , value}= e.target
            if(name==="age" || name==="id"){
                setFormData((prev)=>({...prev,[name]:Number(value)}))
            }
            else if(name==="isActive")
            {
                setFormData((prev)=>({...prev,[name]: value==="true"}))   
            }
            else{
                setFormData((prev)=>({...prev,[name]:(value)}))
            }
        }

        const handleSubmit= (e: React.FormEvent) =>{
            e.preventDefault()
            formData.id= String(generateRandomId())
            axios.post('http://localhost:4000/EmployeeData', formData)
            .then((res)=>{
                setSuc("ADDED SUCCESSFULLY!")
                setErr("")
                setTimeout(()=>{
                    navigate('/')
                    return
                },3000)
            })
            .catch((err)=>setErr("NOT ABLE TO ADD A THE MOMENT"))
        }

    return (
        <div>
            <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="name" className="form-label">ENTER THE NAME</label>
                <input type='text' id="name" name="name" className="form-control" placeholder="Enter The Name" value={formData.name} onChange={handleChange} data-testId=""/>
            </div>
            <div className="form-group">
                <label htmlFor="email" className="form-label">ENTER THE EMAIL</label>
                <input type='text' id="email" name="email" className="form-control" placeholder="Enter The Email" value={formData.email} onChange={handleChange} data-testId=""/>
            </div>
            <div className="form-group">
                <label htmlFor="role" className="form-label">ENTER THE ROLE</label>
                <input type='text' id="role" name="role" className="form-control" placeholder="Enter The Role" value={formData.role} onChange={handleChange} data-testId=""/>
            </div>
            <div className="form-group">
                <label htmlFor="age" className="form-label">ENTER THE AGE</label>
                <input type='text' id="age" name="age" className="form-control" placeholder="Enter The Age" value={formData.age} onChange={handleChange} data-testId=""/>
            </div>
            <div className="form-group">
                <label htmlFor="city" className="form-label">ENTER THE CITY</label>
                <input type='text' id="city" name="city" className="form-control" placeholder="Enter The City" value={formData.city} onChange={handleChange} data-testId=""/>
            </div>
            <div className="form-group">
            <label htmlFor="isActive" className="form-lable">STATUS</label>
            <select id="isActive" name="isActive" value={formData.isActive===true ? "true" : "false"} className="form-select" data-testId="" onChange={handleChange}>
                <option value="false">Not Active</option>
                <option value="true">Active</option>
            </select>
            </div>
            <button className="btn btn-success">ADD EMPLOYEE</button>
            </form>
            {err && <p className="text-danger">{err}</p>}
            {suc && <p className="text-danger">{suc}</p>}
        </div>
    )
}

export default NewData