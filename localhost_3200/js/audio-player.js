// Audio Player Functionality
document.addEventListener('DOMContentLoaded', function() {
    const bgMusic = document.getElementById('bgMusic');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const volumeControl = document.getElementById('volumeControl');
    const minimizeBtn = document.getElementById('minimizeBtn');
    const audioPlayer = document.getElementById('audioPlayer');
    const playerInfo = document.getElementById('playerInfo');
    const playerStatus = document.querySelector('.audio-player-status');
    
    if (!bgMusic || !playPauseBtn) return;
    
    let isPlaying = false;
    let isMinimized = false;
    
    // Set initial volume
    bgMusic.volume = 0.5;
    
    // Auto-play attempt (will work after user interaction due to browser policies)
    const attemptAutoPlay = () => {
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                isPlaying = true;
                updatePlayPauseUI();
            }).catch(error => {
                console.log('Autoplay prevented. User interaction required.');
            });
        }
    };
    
    // Try autoplay after a short delay
    setTimeout(attemptAutoPlay, 1000);
    
    // Play/Pause toggle
    playPauseBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (isPlaying) {
            bgMusic.pause();
            isPlaying = false;
        } else {
            bgMusic.play();
            isPlaying = true;
        }
        updatePlayPauseUI();
    });
    
    function updatePlayPauseUI() {
        if (isPlaying) {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
            playerStatus.textContent = 'Sedang diputar...';
            audioPlayer.classList.add('audio-playing');
        } else {
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
            playerStatus.textContent = 'Dijeda';
            audioPlayer.classList.remove('audio-playing');
        }
    }
    
    // Volume control
    volumeControl.addEventListener('input', function() {
        bgMusic.volume = this.value / 100;
    });
    
    // Minimize toggle
    minimizeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        isMinimized = !isMinimized;
        audioPlayer.classList.toggle('minimized');
        if (isMinimized) {
            playerInfo.style.display = 'none';
            volumeControl.style.display = 'none';
        } else {
            playerInfo.style.display = 'block';
            volumeControl.style.display = 'block';
        }
    });
    
    // Click player to toggle minimize when minimized
    audioPlayer.addEventListener('click', function(e) {
        if (isMinimized && e.target === audioPlayer) {
            isMinimized = false;
            audioPlayer.classList.remove('minimized');
            playerInfo.style.display = 'block';
            volumeControl.style.display = 'block';
        }
    });
    
    // Enable autoplay on any user interaction
    document.addEventListener('click', function enableAutoplay() {
        if (!isPlaying) {
            attemptAutoPlay();
        }
    }, { once: true });
});
