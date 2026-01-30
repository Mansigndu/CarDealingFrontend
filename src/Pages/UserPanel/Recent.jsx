import Card from "../../components/card"

function Recent() {
    return(
        <>
        <div className="h-auto w-full flex flex-col self-start bg-white ">
            <h1 className="text-[40px]">Featured Listings</h1>
            <div className="slider">
                <div class="slider-track">
                <Card img={'/images/car11.png'} head={"Tcross2023"} para={"jdsbbhjkda"} price={"Rs. 5L"}/>
                <Card img={'/images/car12.png'} head={"C-Class2023"} para={"shagdhjsa"} price={"Rs. 7L"}/>
                <Card img={'/images/car13.png'} head={"FordTransit-2021"} para={"shagdhjsa"} price={"Rs. 7L"}/>
                <Card img={'/images/car14.png'} head={"NewGLC2023"} para={"shagdhjsa"} price={"Rs. 7L"}/>
                </div>
            </div>
        </div>
        </>
    )
    
}
export default Recent
