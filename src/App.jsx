import './App.css'
import medalIcon from './medal.svg'
import flipsIcon from './flips.svg'
import timerIcon from './timer.svg'
import banana from './banana.svg'
import blueberry from './blueberry.svg'
import strawberry from './strawberry.svg'
import lemon from './lemon.svg'
import watermelon from './watermelon.svg'
import cardfrontIcon from './card_front.svg'
import { useState } from 'react'
import { useEffect } from 'react'
import star from './star.svg'
import level from './level.png'
import resetIcon from './reset.svg'


const App = () => {
  const Icons = [banana,blueberry,watermelon,strawberry,lemon]
  const doubleIcons = [...Icons,...Icons]

  const shuffleArray = (array) => array.sort(() => Math.random() - 0.5)

  const [cards,setCards] = useState(
    shuffleArray(doubleIcons.map((icon,index) => ({
      id: index,
      icon,
      isFlipped: false,
      isMatched: false,
    })))
  )
  const [isGameActive,setIsGameActive] = useState (false)
  const [flippedCards,setFlippedCards] = useState([])
  const [flipps,setFlipps] = useState(0)
  const [score,setScore] = useState(0)
  const [gameWin,setGameWin] =useState (false)
  const [timer,setTimer] =useState (0)


   // выйгрыш
  useEffect(() =>{
    if (cards.every((card) => card.isMatched )){
      setGameWin(true)
      setIsGameActive(false)
    }
  },[cards] )


  const handleCardClick = (index) => {
    if (!isGameActive) {
      setIsGameActive (true)
    }
    const clickCard = cards[index]
    if (clickCard.isFlipped || clickCard.isMatched || flippedCards.length == 2){
      return
    }
    //переворот карточки
    const uppdatedCards = [...cards]
    uppdatedCards[index].isFlipped = true
    setCards(uppdatedCards) 
    setFlippedCards ([...flippedCards, index])
    setFlipps (flipps+1) 
    //проверка на совпадение
    if (flippedCards.length == 1){
      const firstCard = cards [flippedCards[0]]
      const secondCard = clickCard
      if (firstCard.icon == secondCard.icon){
        setScore(score+10)
        setCards((prevCards) => 
          prevCards.map((card) => 
            card.icon === firstCard.icon ? { ...card, isMatched: true } : card 
          )
        )
        setFlippedCards([])
      }
      else {
        setScore(score-5)
        setTimeout(() => {
          setCards((prevCards) => 
            prevCards.map((card) => 
              card.id === firstCard.id || card.id === secondCard.id ? { ...card, isFlipped: false } : card 
            )
          )
          setFlippedCards([])

        },500)
      }
    } 
  }
  // таймер
  useEffect(() => {
    let Interval
    if (isGameActive&&!gameWin) {
      Interval=setInterval(() =>{
        setTimer((prev) =>prev+1) 
      },1000)
    }
    return () => clearInterval(
      Interval
    )
  },[isGameActive,gameWin])

  const resetGame = () => {
    setFlipps(0)
    setScore(0)
    setTimer(0)
    setCards(
       shuffleArray(doubleIcons.map((icon,index) => ({
        id: index,
        icon,
        isFlipped: false,
        isMatched: false,
        })))
    )
    setFlippedCards([])
    setIsGameActive(false)
    setGameWin(false)
  }

  return (
    <>
    <div id='app'>
      <div className='app_name'>
        <h1>Memory React</h1>
      </div>
      <div className='app_time'>
        <div className='time_part'>
          <div className='time_part_circle'>
            <img src={medalIcon} alt="" />
            </div>          
          <div className='time_part_info'>
            Score: {score}
          </div>          
        </div>
        <div className='time_part'>
          <div className='time_part_circle'>
            <img src={flipsIcon} alt="" />
            </div>          
          <div className='time_part_info'>
            Flips: {flipps}
          </div>          
        </div>
        <div className='time_part'>
          <div className='time_part_circle'>
            <img src={timerIcon} alt="" />
            </div>          
          <div className='time_part_info'>
            Timer: {timer}
          </div>          
        </div>
      </div>
      <div className='app_cards'>
        {cards.map((card,index) => (
          <div 
            key={index} 
            className={`card ${card.isFlipped ||card.isMatch ?'flipped':''}`}
            onClick={() => handleCardClick(index)}
          >
            <div className='card_front'>
              <img src={cardfrontIcon} alt="" />
            </div>
            <div className='card_back'>
              <img src={card.icon} alt="" />
            </div>
          </div>
        ))}
       
      </div>
    </div>
    <div 
      className='victory-container'
      style={{
        visibility:`${gameWin ? 'visible ' : 'hidden'}`
      }}
    >
      <div className='victory-window'>
        <img className='level' src={level} alt="" />
        <h3>You're Winner!</h3>
        <div>
          <img className= 'stars' src={star} alt="" />
          <img className='star-big' src={star} alt="" />
          <img className= 'stars' src={star} alt="" />
        </div>
        <div className='result'>
          <div className='time_part'>
            <div className='time_part_circle'>
              <img src={medalIcon} alt="" />
            </div>          
            <div className='masha'>
              {score}
            </div>          
          </div>
          <div className='time_part'>
            <div className='time_part_circle'>
              <img src={flipsIcon} alt="" />
            </div>          
            <div className='masha'>
              {flipps}
            </div>          
          </div>
          <div className='time_part'>
            <div className='time_part_circle'>
              <img src={timerIcon} alt="" />
            </div>          
            <div className='masha'>
              {timer}
            </div>          
          </div>
        </div>
        <button onClick={() => resetGame()}>
          <img src={resetIcon} alt="" />
        </button>
      </div>

    </div>
    </>
  );
};

export default App;