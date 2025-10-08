import image from "./assets/anime.jpg"
function Card() {
    return ( 
    <div className="card-container">
<img className="card-img"src={image} alt=""/>
<p className="card-content">I am a student who study i am good student</p>
</div>
);
}
export default Card;