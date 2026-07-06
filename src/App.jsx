import Superhero from './components/Superhero/Superhero';
import Superheros from './components/Superheros/Superheros';
import './index.css';
import { useState, useRef, useEffect } from 'react';

function App() {
    // State
   const [superheroPrefere, setSuperheroPrefere] = useState ();
   const [nouveauSuperhero, setNouveauSuperhero] = useState ({
    nom: 'Anonyme',
    photo: "",
    description: "",
    films: "",
    detail: "",
   })

   //variable
   const nom = useRef();
   const photo = useRef();
   const description = useRef();
   const detail = useRef();
   const films = useRef();

   // cycles
   useEffect(() =>{
    photo.current.focus();
   }, [
      nouveauSuperhero.nom,
      nouveauSuperhero.description,
      nouveauSuperhero.detail,
      nouveauSuperhero.films,
      nouveauSuperhero.photo,
   ]);
   useEffect(() =>{
    nom.current.value = "";
    description.current.value = "";
    detail.current.value = "";
    films.current.value = "";
    photo.current.value = "";
   }, [nouveauSuperhero.nom]);

   //  Fonction
   const superheroClique = (nom) => {
    setSuperheroPrefere(nom);
   };

   //sauvegarde des superheros
  const sauvegarderLeSuperhero = () =>{
    setNouveauSuperhero((ancienSuperhero) =>({
      ...ancienSuperhero,
      nom: nom.current.value,
    }));
    setNouveauSuperhero((ancienSuperhero) =>({
      ...ancienSuperhero,
      photo: photo.current.value,
    }));
    setNouveauSuperhero((ancienSuperhero) =>({
      ...ancienSuperhero,
      films: films.current.value,
    }));
    setNouveauSuperhero((ancienSuperhero) =>({
      ...ancienSuperhero,
      description: description.current.value,
    }));
    setNouveauSuperhero((ancienSuperhero) =>({
      ...ancienSuperhero,
      detail: detail.current.value,
    }));
  };
   
 return(
    <main>
      <h1 className=' text-center text-4xl font-bold cursor-pointer text-white'>Marvel</h1>
      <Superheros>

           {/* super-hero 1 */}
             <Superhero 
               nom="Iron Man"
               description="Tony Stark, alias Iron Man est un super-héros évoluant
                            dans l'univers Marvel de le maison d'édition Marvel
                            Comics"
               films={["Iron Man (2008): Le films où le milliardaire Tony Stark construit une armure pour s'échapper de captivité", 
                       "Iron Man 2 (2010): Stark fait à des problèmes de santé liés à son armure et affronte Whiplash", 
                       "Iron Man 3 (2013): Après les événements des Avengers, Tony doit combattre le Mandarin"]}
               photo="../public/Iron-Man.jpg"
               detail="A partir de 1968, le personnage a son propre comic, the
                        invincible Iron Man, publié par Marvel jusqu'en 1996 avec
                        le no 332. Au début de sa carrière de super-héros, Tony Stark
                        avait pour principale occupation de lutter contre les communistes
                        dans le contexte de la guerre froide, de manière beaucoup plus
                        systématique que les autres personnages de Marvel Comics.Ce cadre

                        historique a progressivement disparu, au profit d'aventures de science-fiction.
                        Le contexte de la série Iron Man a ensuite continué d'évoluer avec les années,
                        le personnage affrontant en majorité des menaces de type technologique.
                        Le corps d'Iron Man est celui d'un homme normal, sans pouvoir surnaturel ou
                        surhumain, mais rendu surpuissant quand il revêt l'une des nombreuses armures de 
                        haute technologie conçues à l'aide des impressionnantes compétences scientiques
                        de Stark. L'armure, pouvant voler à des vitesses supersoniques, confère à Tony Stark
                        une force et une résistance surhumaines et est équipée de multiples armes, capteurs
                        et systèmes électroniques" 
                estLePrefere={superheroPrefere == "Iron Man"}
                superheroClique={superheroClique}
            />

          {/* super-hero 2 */}
              <Superhero 
               nom="Loki"
               description="Appartenant aux groupes des Aesir, Loki est le dieu de la
                            malice, de le discorde et des illusions. Il est le fils du
                            géant Farbauti et de Laufey, ainsi que le père de plusieurs
                            monstres:le serpent jörmungand, le loup Fenrir et la 
                            déesse du monde des morts Hel"
               photo="../public/Loki.jpg"
               detail="Appartenant aux groupes des Aesir, Loki est le dieu de la malice,de la
                       discorde et des illusions. Le personnage est inspiré de son homologue de
                       la mythologie nordique. une première adaptation de Loki, différente de celle
                       du personnage actuel, était apparue dans Venus (en) #6, publié par Timely Comics
                       en août 1949.
                       
                       Loki tient le rôle du pire ennemi de son demi-frère Thor. A la base un super-vilain,
                       il est parfois dépeint comme un anti-héros. Dieu de la tromperie et manipulation hors
                       pair, c'est un puissant sorcier qui a été adopté par Odin, Loki appartenant à la race
                       des géants des glaces de Jötunheim. Le personnage a été adapté à l'univers cinématographique
                       Marvel ou il est interprété par l'auteur Tom Hiddleston"
                films={["Thor (2011): Sa première apparition et la découverte de ses origines", 
                        "Avengers (2012): Il est le grand méchant qui tente d'envahir la terre", 
                        "Thor: Le Monde des ténébres (2013): Une alliance forcée et ambiguë avec Thor", 
                        "Thor: Ragnarok (2017): Il oscille entre trahison et héroïsme face à Hela", 
                        "Avengers: Infinity War (2018): Une scène d'ouverture mémorable face à Thanos", 
                        "Avengers: Endgame (2019): Une apparition courte mais cruciale (en 2012) qui crée la chronologie de sa série", 
                        "Saison 1 (2012): Loki est arrête par le Tribunal des Variations Anachroniques (TVA)", 
                        "Saison 2 (2023): Il tente de sauver le multives et trouve son véritable glorieux destin"]}
                estLePrefere={superheroPrefere == "Loki"}
                superheroClique={superheroClique}
             />
      
           {/* super-hero 3 */}
             <Superhero 
               nom="Capitain America"
               description="Steven Rogers, alias Capitaine America est un super-héros
                            évoluant dans l'univers Marvel de la maison d'édition Marvel
                            Comics."
               photo="../public/Capitain.jpg"
               detail="Conçu à l'origine comme une figure patriotique américaine en réaction
                       au régime nazi, le personnage devient actif avant même l'entrée en guerre
                       officielle des Etats-Unis dans la Seconde Guerre mondiale, en décembre 1941.
                       Dès le début de sa publication, il est perçu comme le porte-drapeau des valeurs
                       démocratiques de son pays et comme un défenseur du monde libre contre les 
                       totalitarismes, natomment le Troisième Reich3.
                       
                       Doté d'une condition physique au summum du potentiel humain, Capitain America est
                       un combattant hors pair, un chef-né et un stratège militaire accompli. Il porte un
                       costume reconnaissable entre tous, inspiré du drapeau américain et est équipé d'un
                       bouclier quasi indestructible, composé d'un alliage d'acier et du fictif vibranium,
                       qu'il utilise comme une protection ainsi que comme une arme."
                films={["Capitain America: First Avenger (2011): Les origines de Steve Rogers pendant la Seconde Guerre mondiale", 
                        "Le Soldat de l'hiver (2014): Une conspiration au sein du S.H.I.E.L.D. impliquant Bucky Barnes", 
                        "Civil War (2016): Le conflit idéologique opposant Steve Rogers à Tony Stark", 
                        "Brave New Word (2025): Le premier films avec Sam Wilson dans le rôle-titre, faisant face au président Ross (Harrison Ford"]}
               estLePrefere={superheroPrefere == "Capitain America"}
               superheroClique={superheroClique}
             />

            {/* super-hero 4 */}
           <Superhero 
               nom="Thor"
               description="Thor Odinson est le Dieu du Tonnerre asgardien, l'un 
                            des héros les plus puissants de l'univers Marvel et 
                            un membre fondateur des Avengers. Inspiré de la 
                            mythologie nordique, il est le fils d'Odin 
                            (le Tout-Père) et de Gaea (la déesse de la Terre). "
                photo="../public/thor.jpg"
               detail="Thor Odinson est le dieu asgardien du tonnerre, l'ancien
                       roi d'Asgard est un membre fondateur des Avengers. Lorsque 
                       son comportement irresponsable et impétueux a relancé un 
                       conflit entre Asgard et Jotunheim, il s'est vu refuser le 
                       droit de devenir roi, privé de son pouvoir et banni de la 
                       Terre par Odin. Pendant son exil sur Terre, il a appris 

                       l'humilité, trouvant l'amour avec Jane Foster, et a aidé à 
                       sauver ses nouveaux amis du destructeur envoyé par Loki. 
                       En raison de son acte de sacrifice, Thor s'est racheté aux 
                       yeux de son père et a obtenu son pouvoir une fois de plus, 
                       qu'il a ensuite utilisé pour vaincre les plans de génocide de Loki.

                      Accueilli en héros à Asgard, Thor fut contraint de retourner 
                      sur Terre pour récupérer Loki après qu'il eut survécu pour 
                      tomber dans un trou noir et qu'il eut commencé sa tentative 
                      de domination mondiale, ayant pris possession du tesseract. 
                      Il a rejoint les Avengers sous la direction de S.H.I.E.L.D. 
                      et s'est tenu avec eux pour arrêter les plans de son propre 

                      frère adoptif, pour finalement suivre l'équipe nouvellement 
                      formée dans leur lutte contre l'armée des Chitauri pendant la 
                      bataille de New York jusqu'à ce que son frère soit finalement 
                      battu par les Avengers, capturé et revenu sur Asgard pour 
                      attendre justice pour ses crimes contre la Terre."
               estLePrefere={superheroPrefere == "Thor"}
               superheroClique={superheroClique}
            />

          {/* votre superhero */}
          <Superhero
             nom={nouveauSuperhero.nom}
             description={
              nouveauSuperhero.description != "" ? nouveauSuperhero.description : undefined
             }
             photo={
              nouveauSuperhero.photo != "" ? nouveauSuperhero.photo : undefined
             }
              films={
              nouveauSuperhero.films != "" ? nouveauSuperhero.films : undefined
             }
              detail={
              nouveauSuperhero.detail != "" ? nouveauSuperhero.detail : undefined
             }
             />
             {/* cadre de notre superhero */}
             <div
             style={{
              border: "1px solid black",
              padding: "15px",
              backgroundColor: "white",
              fontWeight: "600",
             }}
             >
              <h3 style={{ textAlign: "center", 
                           fontSize: "20px",
                           fontWeight: "700"}}>
                Crée ton propre superhero
              </h3>
              <div>
                <div>
                  <label htmlFor="photo">Photo</label>
                  <input type="text"
                         accept=''
                         name="photo"
                         id='photo'
                         ref={photo}
                         style={{
                           padding: 5,
                           fontSize: 14,
                           display: "block",
                           width: "100%",
                         }} 
                  />
                </div>
                <div style={{ marginTop: 10 }}>
                  <label htmlFor="nom">Nom</label>
                  <input type="text"
                         name="nom"
                         id='nom'
                         ref={nom}
                         style={{
                           padding: 5,
                           fontSize: 14,
                           display: "block",
                           width: "100%",
                         }} 
                  />
                </div>
                <div style={{ marginTop: 10 }}>
                  <label htmlFor="nom">Description</label>
                  <input type="text"
                         name="description"
                         id='description'
                         ref={description}
                         style={{
                           padding: 5,
                           fontSize: 14,
                           display: "block",
                           width: "100%",
                         }} 
                  />
                </div>
                <div style={{ marginTop: 10 }}>
                  <label htmlFor="detail">Details</label>
                  <input type="text"
                         name="detail"
                         id='detail'
                         ref={detail}
                         style={{
                           padding: 5,
                           fontSize: 14,
                           display: "block",
                           width: "100%",
                         }} 
                  />
                </div>
                <div style={{ marginTop: 10 }}>
                  <label htmlFor="filns">Films</label>
                  <input type="text"
                         name="films"
                         id='films'
                         ref={films}
                         style={{
                           padding: 5,
                           fontSize: 14,
                           display: "block",
                           width: "100%",
                         }} 
                  />
                </div>
              </div>

               <div
                 style={{
                  display: "flex",
                  justifyContent: "end",
                  marginTop: 5,
                 }}
                 onClick={sauvegarderLeSuperhero}
               >
                <button className="border bg-blue-600
                                   text-white font-bold"
                        id='buton'
                >Modifier</button>
               </div>

             </div>
        




      </Superheros>
    </main>
 )
}

export default App
