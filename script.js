console.log("lets write some javascript");
let currentsong = new Audio();
let songs = [];
let currentPlaylist = [];
let currentFolder = "";
const alertBtns = document.querySelectorAll(".button");
const searche=document.querySelector(".find")
searche.addEventListener("click", () => {
    alert("Sorry this feature is not added yet")
  });

alertBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Sorry this feature is not added yet")
  });
});



// ===============================
// FORMAT TIME
// ===============================
function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }
    let minutes = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
// ===============================
// CLEAN PATH
// ===============================

function cleanPath(path) {
try {
        path = decodeURIComponent(path);
    } catch (error) {
        console.log("Decode error:", error);
    }
    // Convert backslash to normal slash
    path = path.replaceAll("\\", "/");
    // Remove beginning slash
    path = path.replace(/^\/+/, "");
    // Remove songs/ if it comes in the path
    path = path.replace(/^songs\//i, "");
    return path;
}
// ===============================
// GET ALL SONGS
// ===============================
// ===============================
// GET ALL SONGS (VERCEL COMPATIBLE)
// ===============================
async function getsongs() {
    // 1. Add your exact subfolder names and exact .mp3 file names here
    const playlists = {
        "Chill": [
            "Perfect.mp3",
            "Ride-It.mp3",
            "Unstoppable.mp3",
            "Waka.mp3"
        ],
        "Diljit": [
            "Dealer.mp3",
            "Tension.mp3",
            "G.O.A.T.mp3"
        ],
        "Funky": [
            "DYGO & Mxng.mp3",
            "FUNK ABNORMAL.mp3",
            "Viral PhonkFunk.mp3"
        ],
        "Karan Aujla": [
            "5-7 things.mp3",
            "At Peace.mp3",
            "LOW FADE.mp3",
            "MF GABHRU.mp3",
        ],
        "Sidhmosawla": [
            "Drippy.mp3",
            "MOOSEDRILLA.mp3",
            "Never Fold.mp3",
        ],
        "X-angry": [
            "Criminal.mp3",
            "Darkside.mp3",
            "Die.mp3",
        ]

    };

    let allSongs = [];

    // Automatically builds the "folder/song.mp3" format your rest of the code expects
    for (const [folder, tracks] of Object.entries(playlists)) {
        for (const track of tracks) {
            allSongs.push(`${folder}/${track}`);
        }
    }

    console.log("All songs loaded:", allSongs);
    return allSongs;
}


// ===============================
// PLAY MUSIC
// ===============================

const playMusic = (track, pause = false) => {

    track = cleanPath(track);

    console.log(
        "Clean track:",
        track
    );
    currentsong.src =
        "/songs/" +
        track;
    console.log(
        "Playing:",
        currentsong.src
    );
    if (!pause) {

    currentsong.play()
            .then(() => {

                play.src = "pause.svg";

            })
            .catch(error => {

                console.log(
                    "Error playing song:",
                    error
                );

            });
    }

    // Show song name
    document.querySelector(
        ".songinfo"
    ).innerHTML =
        decodeURIComponent(
            track.split("/").pop()
        );

    document.querySelector(
        ".songtime"
    ).innerHTML =
        "00:00 / 00:00";
};
// ===============================
// SHOW PLAYLIST
// ===============================

function showPlaylist(folder) {

    console.log(
        "Opening playlist:",
        folder
    );

    // Save current folder
    currentFolder = folder;

    // Get only songs from selected folder
    currentPlaylist =
        songs.filter(song => {

            return song.startsWith(
                folder + "/"
            );

        });

    console.log(
        "Playlist songs:",
        currentPlaylist
    );

    let songul =
        document
            .querySelector(".songlist")
            .getElementsByTagName("ul")[0];
    // Clear old songs
    songul.innerHTML = "";
    // ===============================
    // SHOW SONGS
    // ===============================

    for (const song of currentPlaylist) {

        let songName =
            song
                .split("/")
                .pop();
        songName =
            decodeURIComponent(songName);

        songul.innerHTML += `

            <li>

                <img
                    src="music-svgrepo-com.svg"
                    width="18px"
                    class="invert"
                    alt=""
                >

                <div class="info">

                    <div>
                        ${songName}
                    </div>

                    <div>
                        ${folder}
                    </div>

                </div>

                <div class="playnow">

                    <span>
                        PlayNow
                    </span>

                    <img
                        src="play.svg"
                        class="invert"
                        alt=""
                    >

                </div>

            </li>

        `;
    }

    // ===============================
    // CLICK SONG
    // ===============================

    Array.from(
        songul.getElementsByTagName("li")
    ).forEach((e, index) => {

        e.addEventListener(
            "click",
            () => {

                console.log(
                    "Selected song:",
                    currentPlaylist[index]
                );

                playMusic(
                    currentPlaylist[index]
                );
            }
        );
    });

    // ===============================
    // LOAD FIRST SONG
    // ===============================

    if (currentPlaylist.length > 0) {

        playMusic(
            currentPlaylist[0],
            true
        );

    } else {

        console.log(
            "No songs found in:",
            folder
        );
    }
}

// ===============================
// DISPLAY ALBUMS / CARDS
// ===============================

// ===============================
// DISPLAY ALBUMS / CARDS (VERCEL COMPATIBLE)
// ===============================
async function displayAlbums() {
    console.log("Displaying albums...");

    // Exact folder names matching your playlists
    const folders = [
        "Chill",
        "Diljit",
        "Funky",
        "Karan Aujla",
        "Sidhmosawla",
        "X-angry"
    ];

    let cardContainer = document.querySelector(".cardcontainer");
    cardContainer.innerHTML = "";

    for (const folder of folders) {
        try {
            let infoResponse = await fetch(`/songs/${folder}/info.json`);

            if (!infoResponse.ok) {
                console.log("info.json not found for:", folder);
                continue;
            }

            let info = await infoResponse.json();

            cardContainer.innerHTML += `
                <div data-folder="${folder}" class="card">
                    <div class="play">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://w3.org">
                            <path d="M5 20V4L19 12L5 20Z" stroke="#141B34" fill="#000" stroke-width="1.5" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <img src="/songs/${folder}/cover.jpg" alt="${info.title}">
                    <h2>${info.title}</h2>
                    <p>${info.description}</p>
                </div>
            `;
        } catch (error) {
            console.log("Error loading album:", folder, error);
        }
    }

    // Attach click events to open the playlist when a card is clicked
    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", item => {
            showPlaylist(item.currentTarget.dataset.folder);
        });
    });
}




// ===============================
// MAIN
// ===============================

async function main() {

    // Get all songs
    songs =
        await getsongs();



    console.log(
        "Final songs array:",
        songs
    );



    if (songs.length === 0) {

        console.log(
            "No songs found!"
        );

        return;
    }



    // ===============================
    // CREATE CARDS FROM JSON
    // ===============================

    await displayAlbums();



    // ===============================
    // OPEN FIRST PLAYLIST
    // ===============================

    let firstCard =
        document.querySelector(
            ".card"
        );



    if (firstCard) {

        let firstFolder =
            firstCard.dataset.folder;



        if (firstFolder) {

            showPlaylist(
                firstFolder
            );
        }
    }



    // ===============================
    // PLAY / PAUSE
    // ===============================

    play.addEventListener(
        "click",
        () => {

            if (currentsong.paused) {

                currentsong.play()
                    .then(() => {

                        play.src =
                            "pause.svg";

                    })
                    .catch(error => {

                        console.log(
                            "Error playing:",
                            error
                        );

                    });

            } else {

                currentsong.pause();

                play.src =
                    "play.svg";
            }
        }
    );



    // ===============================
    // TIME UPDATE
    // ===============================

    currentsong.addEventListener(
        "timeupdate",
        () => {

            document.querySelector(
                ".songtime"
            ).innerHTML =

                `${formatTime(currentsong.currentTime)} / ${formatTime(currentsong.duration)}`;



            if (
                !isNaN(currentsong.duration)
            ) {

                document.querySelector(
                    ".circle"
                ).style.left =

                    (
                        currentsong.currentTime /
                        currentsong.duration
                    ) * 100 + "%";
            }
        }
    );



    // ===============================
    // SEEK BAR
    // ===============================

    document.querySelector(
        ".seekbar"
    ).addEventListener(
        "click",
        e => {

            let percent =

                (
                    e.offsetX /
                    e.target
                        .getBoundingClientRect()
                        .width
                ) * 100;



            document.querySelector(
                ".circle"
            ).style.left =
                percent + "%";



            if (
                !isNaN(
                    currentsong.duration
                )
            ) {

                currentsong.currentTime =

                    (
                        currentsong.duration *
                        percent
                    ) / 100;
            }
        }
    );



    // ===============================
    // HAMBURGER
    // ===============================

    document.querySelector(
        ".hamburger"
    ).addEventListener(
        "click",
        () => {

            document.querySelector(
                ".left"
            ).style.left = "0";
        }
    );



    // ===============================
    // CLOSE
    // ===============================

    document.querySelector(
        ".close"
    ).addEventListener(
        "click",
        () => {

            document.querySelector(
                ".left"
            ).style.left =
                "-120%";
        }
    );



    // ===============================
    // PREVIOUS
    // ===============================

    previous.addEventListener(
        "click",
        () => {

            let currentSong =
                decodeURIComponent(
                    currentsong.src
                        .split("/songs/")
                        .pop()
                );



            let index =
                currentPlaylist.indexOf(
                    currentSong
                );



            console.log(
                "Current playlist index:",
                index
            );



            if (index > 0) {

                playMusic(
                    currentPlaylist[
                        index - 1
                    ]
                );
            }
        }
    );



    // ===============================
    // NEXT
    // ===============================

    next.addEventListener(
        "click",
        () => {

            let currentSong =
                decodeURIComponent(
                    currentsong.src
                        .split("/songs/")
                        .pop()
                );



            let index =
                currentPlaylist.indexOf(
                    currentSong
                );



            console.log(
                "Current playlist index:",
                index
            );



            if (
                index !== -1 &&
                index <
                currentPlaylist.length - 1
            ) {

                playMusic(
                    currentPlaylist[
                        index + 1
                    ]
                );
            }
        }
    );



 // ===============================
// VOLUME
// ===============================

document.querySelector(".range")
    .getElementsByTagName("input")[0]
    .addEventListener("change", e => {

        let volume = parseInt(e.target.value) / 100;

        currentsong.volume = volume;

        let volumeIcon = document.querySelector(".volume>img");

        if (volume === 0) {
            volumeIcon.src = "mute.svg";
        } else {
            volumeIcon.src = "volume-max-svgrepo-com.svg";
        }
    });


    // ===============================
    // MUTE / UNMUTE
    // ===============================

    let previousVolume = 0.5;



    document.querySelector(
        ".volume>img"
    ).addEventListener(
        "click",
        e => {

            if (
                currentsong.volume > 0
            ) {

                // Save volume
                previousVolume =
                    currentsong.volume;



                // Mute
                currentsong.volume =
                    0;



                e.target.src =
                    e.target.src.replace(
                        "volume-max-svgrepo-com.svg",
                        "mute.svg"
                    );



                document.querySelector(
                    ".range"
                )
                    .getElementsByTagName(
                        "input"
                    )[0]
                    .value = 0;

            } else {

                // Restore volume
                currentsong.volume =
                    previousVolume;



                e.target.src =
                    e.target.src.replace(
                        "mute.svg",
                        "volume-max-svgrepo-com.svg"
                    );



                document.querySelector(
                    ".range"
                )
                    .getElementsByTagName(
                        "input"
                    )[0]
                    .value =
                    previousVolume * 100;
            }
        }
       
    );



    // ===============================
    // SONG ENDED
    // ===============================

    currentsong.addEventListener(
        "ended",
        () => {

            let currentSong =
                decodeURIComponent(
                    currentsong.src
                        .split("/songs/")
                        .pop()
                );



            let index =
                currentPlaylist.indexOf(
                    currentSong
                );



            if (
                index !== -1 &&
                index <
                currentPlaylist.length - 1
            ) {

                playMusic(
                    currentPlaylist[
                        index + 1
                    ]
                );

            } else {

                play.src =
                    "play.svg";
            }
        }
    );
}



// ===============================
// START
// ===============================

main();
