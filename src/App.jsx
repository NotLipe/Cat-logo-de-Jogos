import { use, useEffect, useState } from 'react'
import './App.css'

const games = [
  {
    title: 'Ratchet and Clank',
    category: 'Ação',
    img: 'test/game_1.jpg',
    content: "Ratchet & Clank (2002) para PS2 é um jogo de plataforma e tiro em terceira pessoa onde Ratchet, um mecânico Lombax, se alia ao pequeno robô Clank para salvar a Galáxia Solana. Eles tentam impedir o vilão Presidente Drek, da raça Blarg, de destruir planetas para construir um novo lar, ultilizando um vasto arsenal de armas futuristas.",
    id: '1',
  },
  {
    title: 'Resident Evil 2',
    category: 'Terror',
    img: 'test/game_7.jpg',
    content: "Resident Evil 2 se passa em Raccoon City, em setembro de 1998, onde um surto do T-Vírus transforma a população em zumbis, forçando a jovem Claire Redfield e o policial novato Leon S. Kennedy a se unirem para sobreviver e escapar da cidade dominada por mortos-vivos e horrores biológicos da Umbrella Corporation.",
    id: '2',
  },
  {
    title: 'Gran Turismo 7',
    category: 'Corrida',
    img: 'test/game_4.jpg',
    content: "Gran Turismo 7 é a celebração de 25 anos da franquia de simulação de corrida da Polyphony Digital, focada em colecionar carros, tunar e competir. Com mais de 420 veículos e 90 pistas, o jogo traz de volta o modo campanha clássico (GT Simulation) e introduz o GT Café para guiar a progressão, ideal para fãs de automobilismo.",
    id: '3',
  },
  {
    title: 'Elden Ring',
    category: 'Aventura',
    img: 'test/game_2.jpg',
    content: "Elden Ring é um RPG em mundo aberto situado nas Terras Intermédias, um mundo fantástico após a destruição do Anel Prístino. Jogadores controlam um Maculado exilado, convocado de volta para reunir fragmentos do Anel Prístino, derrotar semideuses corrompidos e restaurar a ordem como o próximo Elden Lord.",
    id: '4',
  },
];
function Card() {
  const [gameList, setGameList] = useState(games)
  const [isGameOn, setIsGameOn] = useState(false)
  const [isGameFiltered, setIsGameFiltered] = useState(false)
  const [filteredGame, setFilteredGame] = useState([])
  const [gameType, setGameType] = useState(null)

  useEffect(()=>{
    const filteredCategory = gameList.filter((gameCategory)=> gameCategory.category == gameType)
    console.log(filteredCategory)
    setFilteredGame(filteredCategory)
  }, [isGameOn])

  function selectGame(selectGameType){
    setIsGameOn(true)
    setGameType(selectGameType)
  }

  function closeCurrentGame(){
    setIsGameOn(false)
  }

  function filterGame(){
    setIsGameFiltered(true)
  }


  return (  
    <>
          {isGameOn && (
            <div>
              {filteredGame.map((gameInfo)=> 
                <div className='cardOpen'>
                  <img src = {gameInfo.img} alt="" className='gameImage'/>
                  <div className='textCase'>
                    <p className='summary'>
                      {gameInfo.content}
                    </p>
                  </div>
                  <button onClick={closeCurrentGame} className='goBack'>
                    Voltar
                  </button>
                </div>
              )}
            </div>
          )}
          {!isGameOn &&(
            <>
              <div className='categoryBar'>
                <button className='category' onClick={()=> filterGame('Ação')}>
                  Ação
                </button>
                <button className='category' onClick={()=> filterGame('Aventura')}>
                  Aventura
                </button>
                <button className='category' onClick={()=> filterGame('Terror')}>
                  Terror
                </button>
                <button className='category' onClick={()=> filterGame('Corrida')}>
                  Corrida
                </button>
              </div>
              <div className='row1'>
                {gameList.map((games)=>
                  <div key={games.id}>
                    <div className='card' onClick={selectGame}>
                      <h2>{games.title}</h2>
                      <img src = {games.img} className='tumbnail'/>
                      <h3>{games.category}</h3>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
    </> 
  )
}

function App(){

return(
  <>
    <div className='header'>Games ShowRoom</div>
    <Card />
  </>
)}
export default App