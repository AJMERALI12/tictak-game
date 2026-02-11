let boxes= document.querySelectorAll('.box');
let reset=document.querySelector('.reset');
let turnContainer=document.querySelector('.turn-Details')
const click =new Audio('click.wav');
const winmusic=new Audio('win.mp3');
const winModal=document.querySelector('.modal');
let turn='x';
let isGameOver=false;




const changeTurn=()=>{
    turn=turn==='x'? 'o' : 'x';
};

const chackWin=()=>{
    const win=[
        [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6],
    ];
    for(let i=0;i<win.length;i++){
        const indexs=win[i];
        if( boxes[indexs?.[0]].innerHTML===  boxes[indexs?.[1]].innerHTML &&  
             boxes[indexs?.[1]].innerHTML=== boxes[indexs?.[2]].innerHTML &&
             boxes[indexs?.[0]].innerHTML!==''
            ){
               let winner=boxes[indexs?.[0]].innerHTML;
                turnContainer.innerText = `${winner} won the game 💐🎉`;
                isGameOver=true;
                winmusic.play();
                
             
                reset.style.display='block';

                //opne the win
                winModal.style.display='flex';
                return;

            }
       
       

    }
};
for(let i=0;i<boxes.length;i++){
    boxes[i].addEventListener('click',(e)=>{

        if(e.target.innerHTML ==='' && !isGameOver){
       
        e.target.innerHTML=turn;
        changeTurn();
    
   turnContainer.innerText = `Turn for ${turn}`;

    click.play();
    chackWin();


    
        }
    });
}


reset.addEventListener('click',(e)=>{
    for(let i=0;i<boxes.length;i++){
        boxes[i].innerHTML='';
    }
    turn='x';
     isGameOver = false;
    turnContainer.innerText = `Turn for x`;
    
   
    winmusic.pause();
    winmusic.currentTime=0;
    

});