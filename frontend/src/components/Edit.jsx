import { useEffect, useState } from "react"
import { Button,Form } from "react-bootstrap"
import { useNavigate, useParams } from "react-router-dom"
import { ToastContainer,toast } from "react-toastify"
import axios from "axios"

const Edit = () => {
    const [name, setName] = useState("")
    const [image, setImage] = useState("")
    const [information, setInformation] = useState("")

    const {_id} = useParams()
    const navigate = useNavigate()

    const getData = async () => {
        try {
            const res = await axios.get(`http://localhost:4000/${_id}`)
            setName(res.data.message.name)
            setImage(res.data.message.image)
            setInformation(res.data.message.information)
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(()=>{
        getData()
    }, [])

    const updateData = async(e) => {
        e.preventDefault()
        try {
            const res = await axios.put(`http://localhost:4000/update/${_id}`, {name:name,image:image,information:information})
           
            toast.success("Updated 🌺")

            setTimeout(() => {
                navigate('/')
            }, 2000)

        } catch (error) {
            console.log(error)
        }
    }
    
    return(
        <Form onSubmit={updateData} className="border border-2 border-dark p-4 w-75 mx-auto mt-5">
                    <h2 className="text-center">Tourist Places</h2>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Name</Form.Label>
                        <Form.Control value={name} type="text" placeholder="Enter name..." onChange={(e) => {setName(e.target.value) }} />
                    </Form.Group>
        
                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Image</Form.Label>
                        <Form.Control value={image} type="text" placeholder="" onChange={(e) => {setImage(e.target.value) }} />
                    </Form.Group>
        
                    <Form.Group className="mb-3" controlId="formMainInfo">
                        <Form.Label>Information</Form.Label>
                        <Form.Control value={information} type="textarea" row={3} placeholder="" onChange={(e) => {setInformation(e.target.value) }} />
                    </Form.Group>
        
                    <Button variant="outline-dark" type="submit">
                        Submit
                    </Button>
                    <ToastContainer/>
                </Form>
        
    )
}

export default Edit;