import {useState} from 'react';
import Illustration from '../assets/illustration-thank-you.svg';
import IconStart from '../assets/icon-star.svg';
export function MainRate() {
 const [selected, setSelected] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const handleSubmit=(e)=>{
e.preventDefault();
setIsSubmitted(true);
if(!selected)
    return;
    }
    console.log("submitted:", selected)

    const styleMaple={
        1:"text-white bg-gray-700 font-bold font-mono cursor-pointer p-2",
        2:"text-white bg-gray-700 font-bold font-sans cursor-pointer p-2",
        3:"text-white bg-gray-700 cursor-pointer font-bold font-serif p-2",
    }
    const defaultStyle="text-white bg-gray-700 font-bold font-sans cursor-pointer p-2"

    const numbers=Array.from({length:5},(_,i)=>i+1);
if(isSubmitted){
    return(
        <div className=" gap-4 items-center justify-center  mx-auto p-4  bg-[hsl(216,12%,8%)] min-h-80 w-8/12 rounded-md mt-5 ">
<div  className="grid gap-5 w-auto lg:w-5/12 md:w-7/12 mx-auto p-5  h-full bg-[hsl(213,19%,18%)] rounded-md mt-10 ">
            <img src={Illustration} alt="Thank You" className="mx-auto"/>
        <h2 className='text-xl font-bold text-center'>You selected {selected} out of 5</h2>
        <h3 className='text-lg font-semibold text-center'>Thank You!</h3>
        <p className='text-center text-gray-600 font-medium text-sm font-sans'>
            We appreciate you taking the time to give a rating. If you ever need more support, 
            don’t hesitate to get in touch!
        </p>
        </div>
        </div>
    
    )
}
return(
<>

<div className=" gap-4 items-center justify-center  mx-auto p-4  bg-[hsl(216,12%,8%)] min-h-80 w-8/12 rounded-md mt-5 ">

    <div className="grid gap-5 w-auto lg:w-5/12 md:w-7/12 mx-auto p-5  h-full bg-[hsl(213,19%,18%)] rounded-md mt-10  ">

    <div className='w-auto    grid items-center p-2 mx-auto  '>
        <div className="mb-5 bg-[hsl(214,11%,24%)] rounded-full w-10 h-10 flex items-center justify-center">
<img src={IconStart} alt="star" className='w-5 h-5'/>
        </div>
    
        <h1 className='text-xl font-bold text-amber-50 whitespace-nowrap'>How did we do?</h1>
        <p className='text-sm text-[hsl(213,5%,67%)]'> Please let us know how we did with your support request. All feedback is appreciated 
to help us improve our offering!</p>
    </div>
    <div className="flex text-sm  w-auto mx-auto gap-2 items-center justify-center">
{numbers.map((Item) => (
    <button
    type="button"
        key={Item}
        className={`${styleMaple[Item] || defaultStyle} ${selected === Item ? 'bg-green-500' : ''} bg-amber-950 p-1  rounded-full gap-5  w-10 h-10  items-center justify-center`}
        onClick={() => setSelected(Item)}
    >
{Item}
</button>
))}

</div>
<button className='text-sm  cursor-pointer font-bold text-center p-2 bg-amber-500 uppercase rounded-full'
type='button'
onClick={handleSubmit}
value="submit" 
disabled={!selected}
>submit</button>
    </div>
</div>
</>
);
}