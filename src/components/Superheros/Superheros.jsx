import './superheros.css'
import Superhero from '../Superhero/Superhero'
export default function Superheros(props){
    return(
       <div className='grid xl:grid-cols-3 
                            lg:grid-cols-3 
                            md:grid-cols-2 
                            sm:grid-cols-1' 
            id="superheros">
        {
            props.children
        }
       </div>
    )
}
