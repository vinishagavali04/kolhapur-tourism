import axios from "axios"
import { useEffect, useState } from "react"
import { ToastContainer, toast } from "react-toastify"
import  Spinner from "react-bootstrap/Spinner"
import Cards from "./Cards"


const Read = () => {
    const [data, setData] = useState([])

    const getData = async () => {
        try {
            const res = await axios.get(`http://localhost:4000/`)
            setData(res.data.message)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const remove = async(id) => {
        await axios.delete(`http://localhost:4000/delete/${id}`)
        toast("deleted")
        getData()
    }

    if(data.length === 0){
        return (
        <section style={{height:'100vh'}} className="d-flex justify-content-center align-item-center">
        <Spinner animation="grow"/>
        </section>
        )
    }

    return (
        <div>

            <section className="d-flex flex-row flex-wrap justify-content-cenetr align-items-center">
                {
                    data.map((item) => {
                        return (

                            <Cards key={item._id} item={item} remove={remove}/>
                        )
                    })
                }
            </section>
            <ToastContainer />
        </div>
    )
}

export default Read;