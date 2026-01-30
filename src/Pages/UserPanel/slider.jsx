import Card from "../../components/card";

function Slider() {
    return (
        <>
            <div className="h-auto w-full flex flex-col self-start bg-white">
                <h1 className="text-[40px]">Featured Listings</h1>
                <div className="slider">
                    <div class="slider-track">
                    <Card img={'/images/card1car.png'} head={"maruti"} para={"jdsbbhjkda"} price={"Rs. 5L"} />
                    <Card img={'/images/card1car.png'} head={"maruti2"} para={"shagdhjsa"} price={"Rs. 7L"} />
                    <Card img={'/images/card1car.png'} head={"maruti3"} para={"description3"} price={"Rs. 7L"} />
                    <Card img={'/images/card1car.png'} head={"maruti4"} para={"description4"} price={"Rs. 7L"} />
                    <Card img={'/images/card1car.png'} head={"maruti5"} para={"description5"} price={"Rs. 7L"} />
                    <Card img={'/images/card1car.png'} head={"maruti6"} para={"description6"} price={"Rs. 7L"} />
                </div>
                </div>
            </div>
        </>
    );
}

export default Slider;
