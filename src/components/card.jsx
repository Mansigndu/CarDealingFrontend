import { Link } from "react-router-dom"

function Card({img,head,price,para}) {
    return(
        <>
        <div className="h-auto w-[400px] flex flex-col items-center justify-evenly shadow-2xl slideCard">
            <img  className="w-[300px]" src={img} alt="" srcset="" />
            <h2>{head}</h2>
            <h2>{para}</h2>
            <h2>{price}</h2>
            <Link to={''}>Book</Link>
        </div>
        </>
    )
    
}
export default Card