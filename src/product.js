import React, { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./product.css";

function ProductComponent() {

  const navigate = useNavigate();

  const [liked, setLiked] = useState([]);

  const products = [
    {
      id:1,
      name:"Malam Jabba",
      location:"Swat, Pakistan",
      price:450,
      oldPrice:550,
      discount:"20% OFF",
      rating:"4.9",
      days:"5 Days",
      people:"2-6 Persons",
      image:"/oppp.png"
    },

    {
      id:2,
      name:"Hunza Valley",
      location:"Gilgit Baltistan",
      price:299,
      oldPrice:399,
      discount:"25% OFF",
      rating:"4.8",
      days:"7 Days",
      people:"2-8 Persons",
      image:"/with.png"
    },

    {
      id:3,
      name:"Naran Valley",
      location:"KPK, Pakistan",
      price:199,
      oldPrice:299,
      discount:"30% OFF",
      rating:"4.7",
      days:"4 Days",
      people:"2-5 Persons",
      image:"/you.png"
    },

    {
      id:4,
      name:"Skardu",
      location:"Northern Areas",
      price:520,
      oldPrice:700,
      discount:"25% OFF",
      rating:"5.0",
      days:"6 Days",
      people:"2-10 Persons",
      image:"/oppp.png"
    },

    {
      id:5,
      name:"Fairy Meadows",
      location:"Diamer Pakistan",
      price:620,
      oldPrice:800,
      discount:"22% OFF",
      rating:"4.9",
      days:"8 Days",
      people:"2-6 Persons",
      image:"/with.png"
    },

    {
      id:6,
      name:"Swat Valley",
      location:"KPK Pakistan",
      price:399,
      oldPrice:500,
      discount:"20% OFF",
      rating:"4.8",
      days:"5 Days",
      people:"2-7 Persons",
      image:"/you.png"
    }
  ];


  const addLike = (id)=>{

    if(liked.includes(id)){
      setLiked(liked.filter(item=>item!==id));
    }
    else{
      setLiked([...liked,id]);
    }

  };


  return (

<Container className="packages-section">


<div className="package-heading">

<h1>
Explore Amazing Packages
</h1>

<p>
Create unforgettable memories with our premium travel experiences
</p>

</div>



<Row className="g-4">


{
products.map((item)=>(


<Col lg={4} md={6} key={item.id}>


<div className="package-card">


<div className="image-box">


<img 
src={item.image}
alt={item.name}
/>


<div className="discount">
{item.discount}
</div>


<button 
className="heart"
onClick={()=>addLike(item.id)}
>

{
liked.includes(item.id)
?"❤️"
:"🤍"
}

</button>


</div>




<div className="package-body">


<h2>
{item.name}
</h2>


<p className="location">
📍 {item.location}
</p>



<div className="info">


<span>
⭐ {item.rating}
</span>


<span>
🗓 {item.days}
</span>


<span>
👥 {item.people}
</span>


</div>



<div className="features">


<span>
🏨 Hotel
</span>


<span>
🚐 Transport
</span>


<span>
🍽 Food
</span>


</div>



<div className="price-area">


<div>

<del>
${item.oldPrice}
</del>


<h3>
${item.price}
</h3>

</div>


</div>



<Button

className="booking-btn"

onClick={()=>
navigate("/booking",{state:item})
}

>

Book Your Trip →

</Button>



</div>


</div>


</Col>


))

}


</Row>




<div className="stats">


<div>
<h2>
5000+
</h2>
<p>
Happy Travelers
</p>
</div>


<div>
<h2>
150+
</h2>
<p>
Travel Packages
</p>
</div>


<div>
<h2>
4.9 ⭐
</h2>
<p>
Customer Rating
</p>
</div>


</div>



</Container>

  );

}


export default ProductComponent;