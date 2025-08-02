import axios from "axios"
import { useState } from "react"
import { Button, Form } from "react-bootstrap"
import { useNavigate } from "react-router-dom"
import { ToastContainer, toast } from "react-toastify"

const Create = () => {

    const [name, setName] = useState("")
    const [image, setImage] = useState("")
    const [information, setInformation] = useState("")

    const navigate = useNavigate()

    const sendData = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post('http://localhost:4000/add', { name: name, image: image, information: information })
            setName("")
            setImage("")
            setInformation("")
            toast.success("Added 🌺")

            setTimeout(() => {
                navigate('/')
            }, 2000)

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Form onSubmit={sendData} className="border border-2 border-dark p-4 w-75 mx-auto mt-5">
            <h2 className="text-center">Tourist Places</h2>
            <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Name</Form.Label>
                <Form.Control value={name} type="text" placeholder="Enter name..." onChange={(e) => { setName(e.target.value) }} />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Image</Form.Label>
                <Form.Control value={image} type="text" placeholder="" onChange={(e) => { setImage(e.target.value) }} />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formMainInfo">
                <Form.Label>Information</Form.Label>
                <Form.Control value={information} type="textarea" row={3} placeholder="" onChange={(e) => { setInformation(e.target.value) }} />
            </Form.Group>

            <Button variant="outline-dark" type="submit">Submit</Button>
            <ToastContainer />
        </Form>

    )
}

export default Create;