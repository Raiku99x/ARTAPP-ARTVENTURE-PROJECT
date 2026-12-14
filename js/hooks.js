/* ===== connects the loading screen to the game (loaded last) ===== */
/* entering a room through its door (first visit, replay and rematch) */
{const replay=replayRun,rematch=rematchQuiz;
 replayRun=()=>LOADING.go(ROOM_PLACE[RI],replay);
 rematchQuiz=()=>LOADING.go(ROOM_PLACE[RI],rematch);}
/* going back to the lobby */
function goLobby(){LOADING.go('lobby',toLobby)}
