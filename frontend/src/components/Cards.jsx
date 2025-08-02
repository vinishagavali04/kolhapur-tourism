

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';

function Cards({item,remove}) {

  const navigate = useNavigate()
    
  return (
    <Card style={{width:'20rem'}} className='p-4 m-5'>
      <Card.Img variant="top" src={item.image} alt={item.name} style={{height:'200px',objectFit:'cover'}}/>
      <Card.Body>
        <Card.Title className='fw-bolder'>{item.name}</Card.Title>
        <Card.Text className='fw-bolder'>{item.information}</Card.Text>
      </Card.Body>
      <Button onClick={()=>{navigate(`/edit/${item._id}`)}} variant="outline-info m-2" >Edit</Button>
      <Button onClick={() =>{remove(item._id)}} variant="outline-danger m-2" >Delete</Button>
    </Card>
 );
}

export default Cards;