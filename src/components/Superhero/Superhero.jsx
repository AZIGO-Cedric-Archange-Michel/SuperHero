import './Superhero.css'
import { useState } from 'react'

export default function Superhero({
                                   nom, 
                                   description,
                                   films = ["Aucun film pour ce superhero"],
                                   photo = "../../../public/icon.jpg",
                                   detail = "Acun detail de ce superhero",
                                   estLePrefere,
                                   superheroClique,
                                   ...props}){

  //State
  const [montrerLesDetail, setMontrerLesDetail] = useState(false);

    return(
         <div className={`superhero ${estLePrefere && "superheroPrefere"}`}
              onClick={() => superheroClique(nom)}
         >
             {/* Carte */}
             <img src={photo}/>
             <h2>{nom}</h2>
             <p className='first-letter:font-bold 
                           first-letter:text-4xl 
                           first-letter:text-blue-900
                           first-letter:font-serif'>
               {description}
             </p>

             {/* Details */}
             <div className='read-more'
                  onClick={() => setMontrerLesDetail((statePrecedent) => !statePrecedent)}>
              {montrerLesDetail ? "Masquer les détails" : "En savoir plus"}
               </div>
               {montrerLesDetail && (
             <div 
                 style={{
                    whiteSpace: "pre-line",
                    }} 
                    className='text-sm max-w-lg max-auto'>
                      {detail}</div>
                    )}

             {/* Films */}
            <div style={{ marginTop: 5 }}>
               <b>Films:</b>
                 <ul className='text-sm'>
                    {films.map((films) => (
                    <li key={films}>{films}</li>
                     ))}
                  </ul>
           </div>
       </div>

    )
}