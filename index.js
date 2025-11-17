import { catsData } from "./data.js";

const emotionRadios= document.getElementById("emotion-radios");

const getImageBtn =document.getElementById("get-image-btn");

const gifsOnlyOption=document.getElementById("gifs-only-option");

const memeModalInner=document.getElementById("meme-modal-inner");

const memeModal =document.getElementById("meme-modal");

const memeModalCloseBtn =document.getElementById("meme-modal-close-btn");
// emotionRadios.addEventListener("change",function(e)
// {
//   console.log(e.target.id)
// })

emotionRadios.addEventListener("change",highlightCheckedOption)

function highlightCheckedOption(e){
const radios =document.getElementsByClassName("radio");
// console.log(radios);
   for (let radio of radios)
   {
    radio.classList.remove("highlight");
   }
  document.getElementById(e.target.id).parentElement.classList.add("highlight")
}

getImageBtn.addEventListener("click",renderCat);

function renderCat()
{
  // console.log(getSingleCatObject())
  const catObject = getSingleCatObject();

  memeModalInner.innerHTML =`<img class="cat-img" src="./images/${catObject.image}"/>`

  memeModal.style.display ="flex";
}
memeModalCloseBtn.addEventListener("click",function()
{
  memeModal.style.display="none";
})
function getSingleCatObject(){
  const catsArray = getMatchingCatsArray();
  if(catsArray.length === 1)
  {
    return catsArray[0];
  }
  else{
    const randomNumber =Math.floor(Math.random()*catsArray.length);
    return catsArray[randomNumber];
  }
}

function getMatchingCatsArray()
{
  // console.log("hii")
  if(document.querySelector(`input[type ="radio"]:checked`))
  {
    const isgif =gifsOnlyOption.checked;
    console.log(isgif);
      console.log(document.querySelector(`input[type="radio"]:checked`).value);

    const selectedEmotion = document.querySelector(`input[type="radio"]:checked`).value;
    const matchingCatsArray =catsData.filter(function(cat)
  {
    // return cat.emotionTags.includes(selectedEmotion);

    if(isgif){
        return cat.emotionTags.includes(selectedEmotion) && cat.isGif === true;
    }
    else{
      return cat.emotionTags.includes(selectedEmotion);
    }
  })
  return matchingCatsArray;
  }
}

function getEmotionsArray(cats)
{
  const emotionsArray=[]

  for (let cat of cats)
  {
    for(let emotion of cat.emotionTags)
    {
     
      if(emotionsArray.includes(emotion))
      {
        console.log("duplicate");
      }
      else{
      emotionsArray.push(emotion);
      }

      // if(!emotionsArray.includes(emotion))
      // {
      //   emotionsArray.push(emotion);
      // }
    }
  }
  
  return emotionsArray
}
// console.log(getEmotionsArray(catsData)) ipdi kudukkama innoru function create panni const box kkula pottu vacha easy ah irukkum


function renderEmotionRadios(cats)
{
     let radioItems=""
     const emotions = getEmotionsArray(cats);

     for (let emotion of emotions)
     {
    //  console.log(emotion)
    radioItems+= `<div class="radio">
    <label for="${emotion}">${emotion}</label>
    <input type="radio" id="${emotion}" value="${emotion}" name="emotions"/>
    </div>`;
     }
     emotionRadios.innerHTML =radioItems;
}
renderEmotionRadios(catsData)


// filter

// const ages=[1,4,15,34,56,73];

// const adults =ages.filter(function(age)
// {
//   return age>=18;
// });
// console.log(adults);

