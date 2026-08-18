import { useState, useEffect } from 'react'
import { createClient } from 'pexels';


const client = createClient('ZSdKGcYWPBqTE7f44FzJ4Ay85BdPjwZRwtkTQrZtJPZ6bXLsFC2cK3qp');
const initialData = await client.photos.search({query: 'Nature', per_page: 80})
initialData.photos.forEach(photo => {
    photo.clicked = false
    
})
 function Card() {

const [difficulty, setDifficulty] = useState(15);
const [color, setColor] = useState("green")
const [score, setScore] = useState(0)
const [results, setResults] = useState([])
const [photos, setPhotos]= useState([])

function HandleDifficulty(event) {
    let chosenDifficulty = event.target.value;
    setScore(0)
    if (chosenDifficulty == "easy") {
        setDifficulty(15)
        setColor("green")
    } else if (chosenDifficulty == "medium") {
        setDifficulty(20)
        setColor("#c6c90e")
    } else if (chosenDifficulty == "hard") {
        setDifficulty(30)
        setColor("orange")
    } else if (chosenDifficulty == "impossible") {
        setDifficulty(40)
        setColor("red")
    }
}

function changeImg(promise) {
     let num0 = Math.floor(Math.random() * difficulty)
    let num1 = Math.floor(Math.random() * difficulty)
    let num2 = Math.floor(Math.random() * difficulty)
    let num3 = Math.floor(Math.random() * difficulty)
    let num4 = Math.floor(Math.random() * difficulty)
    let num5 = Math.floor(Math.random() * difficulty)
    let num6 = Math.floor(Math.random() * difficulty)
    let num7 = Math.floor(Math.random() * difficulty)

    

        setResults([... new Set([promise.photos[num0].src.tiny, 
        promise.photos[num1].src.tiny, 
        promise.photos[num2].src.tiny, 
        promise.photos[num3].src.tiny,
        promise.photos[num4].src.tiny, 
        promise.photos[num5].src.tiny, 
        promise.photos[num6].src.tiny, 
        promise.photos[num7].src.tiny])])

        setPhotos([promise.photos[num0], promise.photos[num1], promise.photos[num2],  promise.photos[num3],
    promise.photos[num4], promise.photos[num5], promise.photos[num6], promise.photos[num7]
])


                




}

if (results.length !== 8) {
    changeImg(initialData)
}

function HandleScore(clickedIndex) {
let clickedPhoto = photos[clickedIndex]

if (clickedPhoto.clicked == true) {
    setScore(0)
    initialData.photos.forEach(photo => {
    photo.clicked = false
    
})
  clickedPhoto.clicked = false  
} else if (clickedPhoto.clicked == false) {
    setScore(score + 1)
}
clickedPhoto.clicked = true

}

async function GetImgs() {
    
    try {
    

changeImg(initialData)
    

} catch (err) {
    console.log(err)
}
    
}

useEffect(() => {
   /* Initial*/GetImgs();
}, [])
   
    return (
<>
        <h2 className="score-p">Score: {score}</h2>
        <div className="difficuty-container">

        <select name='difficulty' id='difficulty'  style={ {color} } onChange={HandleDifficulty}>
            <option value="easy" style={{ color: 'green' }}>Easy (15 images)</option>
            <option value="medium" style={{ color: '#c6c90e' }}>Medium (20 images)</option>
            <option value="hard" style={{ color: 'orange' }}>Hard (30 images)</option>
            <option value="impossible" style={{ color: 'red' }}>Impossible (40 images)</option>
        </select>
        </div>
        <div className="card-div">

         

        {results.map((card, index) => (
            <div className="img-card" key={index}>
         <img onClick={() => {HandleScore(index); GetImgs();} } className="memory-img"src={card}></img>
         </div>
        ))}
        </div>

        </>
    )


 }
    
export default function AllCards() {
    
    return (
        <>
    <h1 id="header">Memory Card Game</h1>
    <Card />
    </>
    )
}


