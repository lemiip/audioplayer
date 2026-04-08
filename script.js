const songList=[
    {
        id:1,
        songName:"safety net",
        artistName:"Ariana Grande,Ty Dolla $ign",
        songPath:"safetynet.mp3",
        songImg:"images.jpg",
        duration:209
    },
    {
        id:2,
        songName:"Ballin",
        artistName:"Partynextdoor",
        songPath:"Ballin'.mp3",
        songImg:"Partynextdooralbum.jpg",
        duration:192
    },
    {
        id:3,
        songName:"butterflies.",
        artistName:"Brent Faiyaz",
        songPath:"butterflies.mp3",
        songImg:"download (2).jpg",
        duration:248
    },
    {
        id:4,
        songName:"Why Stop Now",
        artistName:"Chase Atlantic",
        songPath:"whystopnow.mp3",
        songImg:"download (1).jpg",
        duration:222
    },
    {
        id:5,
        songName:"Half The Plot",
        artistName:"Lil Tecca",
        songPath:"Half The Plot.mp3",
        songImg:"liltecca.png",
        duration:165
    },
    {
        id:6,
        songName:"I Feel It Coming",
        artistName:"The Weeknd",
        songPath:"I Feel It Coming.mp3",
        songImg:"download.jpg",
        duration:269
    },
    {
        id:7,
        songName:"500lbs",
        artistName:"Lil Tecca",
        songPath:"Lil Tecca - 500lbs (Official Audio).mp3",
        songImg:"lil-tecca-tec-cd-rapbay__83543.jpg",
        duration:147
    },
    {
        id:8,
        songName:"Karma",
        artistName:"Summer Walker",
        songPath:"Summer Walker - Karma (Official Audio).mp3",
        songImg:"Last_day_of_summer.png",
        duration:187
    },
    {
        id:9,
        songName:"Say It",
        artistName:"Tory Lanez",
        songPath:"Tory Lanez Say It (Audio).mp3",
        songImg:"tory.jpg",
        duration:227
    },
    {
        id:10,
        songName:"Wus Good(Curious)",
        artistName:"Partynextdoor",
        songPath:"Wus Good  Curious.mp3",
        songImg:"Partynextdooralbum.jpg",
        duration:212
    },
];

let i=0;
const audio=document.getElementById("audio");
const backward=document.getElementsByClassName("btns")[0]
const play=document.getElementsByClassName("btns")[1]
const pause=document.getElementsByClassName("btns")[2]
const forward=document.getElementsByClassName("btns")[3]
const detail=document.getElementById("detail")
const topBtn=document.querySelector(".topBtn")
const topBtn1=document.querySelector(".topBtn1")
const topPlay=document.querySelector(".topPlay")
const range=document.querySelector(".range")
const addInput=document.getElementById("addInput")
const addBtn=document.getElementById("addBtn")
function audioPlay(){
    audio.play()
    play.style.display="none";
    pause.style.display="inline";
    topBtn.style.display="none";
    topBtn1.style.display="inline"
};

play.addEventListener("click",()=>{
    audioPlay()
    
});
topPlay.addEventListener("click", () => {
    if (audio.paused) {
        audioPlay();
    } else {
        audio.pause();
        play.style.display = "inline";
        pause.style.display = "none";
        topBtn.style.display = "inline";
        topBtn1.style.display = "none";
    }
});

songsAdd()
function songsAdd(list = songList){
    detail.innerHTML = "";

    list.forEach((song, index) => {
        const isActive = index === i;

        detail.innerHTML += `
        <div 
            class="flex items-center hover:bg-zinc-700 gap-2 cursor-pointer"
            onclick="playSong(${index})"
        >
            <img src="./assets/songs/images/${song.songImg}" 
            class="w-[60px] rounded-md h-[60px] object-cover mx-3 my-3">

            <div class="flex flex-col items-start">
                <p class="${isActive ? "text-green-500" : "text-white"}">
                    ${song.songName}
                </p>
                <p class="${isActive ? "text-green-400" : "text-zinc-300"}">
                    ${song.artistName}
                </p>
            </div>
        </div>`;
    });
}


function playSong(index){
    i = index;
    audio.src = `./assets/${songList[i].songPath}`;
    
    audioPlay();
    songsAdd(songList)
}

pause.addEventListener("click",()=>{
    audio.pause()
    play.style.display="inline";
    pause.style.display="none";
    topBtn.style.display="inline";
    topBtn1.style.display="none";
});
forward.addEventListener("click",()=>{
    if(i !== songList.length - 1){
        i++;
    } else {
        i = 0;
    }

    audio.src = `./assets/${songList[i].songPath}`;
    audioPlay();
    songsAdd()
});
backward.addEventListener("click",()=>{
    if(i !== 0){
        i--;
    } else {
        i = songList.length - 1;
    }

    audio.src = `./assets/${songList[i].songPath}`; 
    audioPlay();
    songsAdd()
});

audio.addEventListener("timeupdate",()=>{
    if(audio.duration){
        range.value=(audio.currentTime/audio.duration)*100
    }
})
range.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (range.value / 100) * audio.duration;
    }
});


function findSong(){
    const newSong=addInput.value.trim().toLowerCase();
    if(newSong===""){
        songsAdd(allSongs)
        return;
    }
    const allSongs=songList.filter(song=>{
        return(
            song.songName.toLowerCase().includes(newSong) ||
            song.artistName.toLowerCase().includes(newSong)
        )
    })
    addInput.value=""
    songsAdd(allSongs)
}
addBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    findSong()
})