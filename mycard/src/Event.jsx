function Event() {
    let count=0;
    function handleClick(){
        count++;
        if(count>3){
            console.log("stop clicking me");
        }else{
            console.log("ouch")
        }
    }
        
return( 
<div>
    <button onClick={handleClick}>Click Me!</button>
</div>
);
}
export default Event;