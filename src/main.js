// FocusAero - Main JavaScript Logic
import './style.css';
import defaultWallpaper from './assets/wallpaper.png';

// App State
let state = {
  importedPlaylists: [], // Array of { id, title, videos, completedVideoIds, lastWatchedIndex }
  activePlaylistId: null,
  playlistTitle: 'My Imported Course',
  videos: [],
  currentVideoIndex: 0,
  completedVideos: new Set(),
  searchQuery: '',
  focusMode: false,
  volume: 80,
  isMuted: false,
  playbackSpeed: 1.0,
  isPlaying: false,
  windowState: 'normal', // normal, minimized, maximized, closed

  // Computer Explorer & Notepad Additions
  playerWindowState: 'normal',
  computerWindowState: 'closed',
  notepadWindowState: 'closed',
  settingsWindowState: 'closed',
  pomodoroWindowState: 'closed',
  computerPath: ['Computer'],
  activeNoteId: null,
  activeNoteDriveId: null,
  drives: [],

  // Pomodoro timer settings
  pomoMode: 'focus',
  pomoDuration: 1500,
  pomoTimeLeft: 1500,
  pomoIsRunning: false
};

// YouTube Player Instance
let ytPlayer = null;
let progressInterval = null;

// DOM Elements
let el = {};

function initDOMElements() {
  el.desktop = document.querySelector('.desktop');
  el.aeroWindow = document.getElementById('aero-window');
  el.windowTitlebar = document.getElementById('window-titlebar');
  el.windowClient = document.getElementById('window-client');
  el.taskbarApp = document.getElementById('taskbar-app-focusaero');
  
  // Windows Buttons
  el.btnMinimize = document.getElementById('btn-minimize');
  el.btnMaximize = document.getElementById('btn-maximize');
  el.btnClose = document.getElementById('btn-close');
  
  // Navigation
  el.navBack = document.getElementById('nav-back');
  el.addressText = document.getElementById('address-text');
  el.searchBox = document.getElementById('search-box');
  
  // Views
  el.landingScreen = document.getElementById('landing-screen');
  el.focusWorkspace = document.getElementById('focus-workspace');
  
  // Inputs
  el.playlistUrlInput = document.getElementById('playlist-url');
  el.importBtn = document.getElementById('import-btn');
  el.importedPlaylistsList = document.getElementById('imported-playlists-list');
  el.importedPlaylistsHeadline = document.getElementById('imported-playlists-headline');
  
  // Workspace Components
  el.treeRoot = document.getElementById('tree-root');
  el.videoPlayer = document.getElementById('video-player');
  el.focusBadge = document.getElementById('focus-badge');
  el.btnToggleFocus = document.getElementById('btn-toggle-focus');
  
  // Media Player Controls
  el.btnPlayPause = document.getElementById('btn-play-pause');
  el.btnPrev = document.getElementById('btn-prev');
  el.btnNext = document.getElementById('btn-next');
  el.playTimeText = document.getElementById('play-time-text');
  el.progressBarTrack = document.getElementById('progress-bar-track');
  el.progressBarFill = document.getElementById('progress-bar-fill');
  
  // Course Progress Bar (in explorer/sidebar)
  el.courseProgressPercentText = document.getElementById('course-progress-percent');
  el.courseProgressFractionText = document.getElementById('course-progress-fraction');
  el.courseProgressBarFill = document.getElementById('course-progress-bar-fill');
  
  // Volume Controls
  el.volumeIcon = document.getElementById('volume-icon');
  el.volumeSlider = document.getElementById('volume-slider');
  el.speedSelect = document.getElementById('speed-select');
  
  // Desktop Clock
  el.systemTime = document.getElementById('system-time');

  // Taskbar Volume Elements
  el.trayVolumeBtn = document.getElementById('tray-volume-btn');
  el.trayVolumeIcon = document.getElementById('tray-volume-icon');
  el.trayVolumePopup = document.getElementById('tray-volume-popup');
  el.trayVolumeSlider = document.getElementById('tray-volume-slider');
  el.trayVolumeMuteBtn = document.getElementById('tray-volume-mute-btn');

  // Personalization & Context Menu Elements
  el.desktopContextMenu = document.getElementById('desktop-context-menu');
  el.menuChangeWallpaper = document.getElementById('menu-change-wallpaper');
  el.menuResetWallpaper = document.getElementById('menu-reset-wallpaper');
  el.menuOpenApp = document.getElementById('menu-open-app');
  el.wallpaperUpload = document.getElementById('wallpaper-upload');
  el.desktopSettings = document.getElementById('desktop-settings');
  el.btnFullscreen = document.getElementById('btn-fullscreen');

  // Settings window elements
  el.settingsWindow = document.getElementById('settings-window');
  el.settingsTitlebar = document.getElementById('settings-titlebar');
  el.settingsMinimize = document.getElementById('settings-minimize');
  el.settingsMaximize = document.getElementById('settings-maximize');
  el.settingsClose = document.getElementById('settings-close');
  el.btnSettingsReset = document.getElementById('btn-settings-reset');
  el.btnSettingsClose = document.getElementById('btn-settings-close');
  el.btnSettingsUpload = document.getElementById('btn-settings-upload');
  el.taskbarAppSettings = document.getElementById('taskbar-app-settings');


  // Computer window elements
  el.computerWindow = document.getElementById('computer-window');
  el.computerTitlebar = document.getElementById('computer-titlebar');
  el.computerMinimize = document.getElementById('computer-minimize');
  el.computerMaximize = document.getElementById('computer-maximize');
  el.computerClose = document.getElementById('computer-close');
  el.computerNavBack = document.getElementById('computer-nav-back');
  el.computerAddressText = document.getElementById('computer-address-text');
  el.btnComputerNewDrive = document.getElementById('btn-computer-new-drive');
  el.btnComputerNewFile = document.getElementById('btn-computer-new-file');
  el.computerExplorerContent = document.getElementById('computer-explorer-content');
  el.taskbarAppComputer = document.getElementById('taskbar-app-computer');

  // Notepad window elements
  el.notepadWindow = document.getElementById('notepad-window');
  el.notepadTitlebar = document.getElementById('notepad-titlebar');
  el.notepadWindowTitle = document.getElementById('notepad-window-title');
  el.notepadMinimize = document.getElementById('notepad-minimize');
  el.notepadMaximize = document.getElementById('notepad-maximize');
  el.notepadClose = document.getElementById('notepad-close');
  el.notepadTextContent = document.getElementById('notepad-text-content');
  el.btnNotepadCancel = document.getElementById('btn-notepad-cancel');
  el.btnNotepadSave = document.getElementById('btn-notepad-save');
  el.notepadStatusMsg = document.getElementById('notepad-status-msg');
  el.taskbarAppNotepad = document.getElementById('taskbar-app-notepad');

  // Pomodoro Timer Elements
  el.pomodoroWindow = document.getElementById('pomodoro-window');
  el.pomodoroTitlebar = document.getElementById('pomodoro-titlebar');
  el.pomodoroMinimize = document.getElementById('pomodoro-minimize');
  el.pomodoroMaximize = document.getElementById('pomodoro-maximize');
  el.pomodoroClose = document.getElementById('pomodoro-close');
  el.desktopPomodoro = document.getElementById('desktop-pomodoro');
  el.taskbarAppPomodoro = document.getElementById('taskbar-app-pomodoro');
  el.btnPomoWork = document.getElementById('btn-pomo-work');
  el.btnPomoShort = document.getElementById('btn-pomo-short');
  el.btnPomoLong = document.getElementById('btn-pomo-long');
  el.pomoTimerDisplay = document.getElementById('pomo-timer-display');
  el.pomoTimerLabel = document.getElementById('pomo-timer-label');
  el.btnPomoStart = document.getElementById('btn-pomo-start');
  el.btnPomoReset = document.getElementById('btn-pomo-reset');
  el.pomoProgressFill = document.getElementById('pomo-progress-fill');
}

// ----------------------------------------------------
// Init System
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', async () => {
  initDOMElements();
  initSystemClock();
  initWindowControls();
  initImportListeners();
  initMediaControls();
  initTrayVolumeControls();
  initDesktopIcon();
  
  // Load saved wallpaper if it exists
  await initWallpaper();
  initPersonalizationControls();
  
  // Load YouTube Player API Script
  if (!window.YT) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
  }
  
  // Load saved state if it exists
  loadImportedPlaylistsFromLocalStorage();
  loadStateFromLocalStorage();

  // Initialize Computer Explorer and Notepad
  initDrives();
  initComputerActions();
  initNotepadControls();
  initPomodoroTimer();
  updateWindowClasses();
  renderComputerExplorer();
  
  // Check if we already have videos loaded
  if (state.videos && state.videos.length > 0) {
    switchToWorkspace();
  } else {
    switchToLanding();
  }
});

// Bind globally for YouTube script callback
window.onYouTubeIframeAPIReady = function() {
  if (state.videos && state.videos.length > 0) {
    initYouTubePlayer(state.videos[state.currentVideoIndex].id);
  }
};

// ----------------------------------------------------
// System Clock
// ----------------------------------------------------
function initSystemClock() {
  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    const dateStr = now.toLocaleDateString(undefined, { month: 'numeric', day: 'numeric', year: 'numeric' });
    
    if (el.systemTime) {
      el.systemTime.innerHTML = `<div style="text-align: right;">${hours}:${minutes} ${ampm}</div><div style="font-size: 10px; color: #d0e8ff; margin-top: 1px;">${dateStr}</div>`;
    }
  }
  updateClock();
  setInterval(updateClock, 10000);
}

// ----------------------------------------------------
// Window Controls & Window Drag
// ----------------------------------------------------
let maxZIndex = 20;

function focusWindow(windowEl) {
  maxZIndex++;
  windowEl.style.zIndex = maxZIndex;
}

function makeWindowDraggable(windowEl, titlebarEl, onMaximizeToggle) {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  titlebarEl.addEventListener('mousedown', (e) => {
    // Prevent dragging if maxed or clicking control buttons
    if (windowEl.classList.contains('maximized') || e.target.closest('.control-btn')) return;
    
    isDragging = true;
    offsetX = e.clientX - windowEl.offsetLeft;
    offsetY = e.clientY - windowEl.offsetTop;
    windowEl.style.transition = 'none'; // smooth manual dragging
    focusWindow(windowEl);
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    let left = e.clientX - offsetX;
    let top = e.clientY - offsetY;
    
    // Bounds check to avoid dragging completely offscreen
    const maxLeft = window.innerWidth - 150;
    const maxTop = window.innerHeight - 40;
    
    left = Math.max(-100, Math.min(left, maxLeft));
    top = Math.max(0, Math.min(top, maxTop));
    
    windowEl.style.left = `${left}px`;
    windowEl.style.top = `${top}px`;
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      windowEl.style.transition = '';
    }
  });

  // Double click header to maximize
  if (onMaximizeToggle) {
    titlebarEl.addEventListener('dblclick', (e) => {
      if (e.target.closest('.control-btn')) return;
      onMaximizeToggle();
    });
  }
}

function initWindowControls() {
  initAeroWindows();
}

function toggleMaximize() {
  if (el.aeroWindow.classList.contains('maximized')) {
    el.aeroWindow.classList.remove('maximized');
    el.btnMaximize.querySelector('svg').innerHTML = '<path d="M1 1h8v8H1V1zm1 2h6v5H2V3z"/>';
    // Restore size & position
    el.aeroWindow.style.left = '5%';
    el.aeroWindow.style.top = '5%';
  } else {
    el.aeroWindow.classList.add('maximized');
    el.btnMaximize.querySelector('svg').innerHTML = '<path d="M1 3h6v6H1V3zm2-2h6v6H7V3H3V1z"/>';
    el.aeroWindow.style.left = '0';
    el.aeroWindow.style.top = '0';
  }
}

function toggleMaximizeComputer() {
  if (el.computerWindow.classList.contains('maximized')) {
    el.computerWindow.classList.remove('maximized');
    el.computerMaximize.querySelector('svg').innerHTML = '<path d="M1 1h8v8H1V1zm1 2h6v5H2V3z"/>';
    el.computerWindow.style.left = '10%';
    el.computerWindow.style.top = '12%';
  } else {
    el.computerWindow.classList.add('maximized');
    el.computerMaximize.querySelector('svg').innerHTML = '<path d="M1 3h6v6H1V3zm2-2h6v6H7V3H3V1z"/>';
    el.computerWindow.style.left = '0';
    el.computerWindow.style.top = '0';
  }
}

function toggleMaximizeNotepad() {
  if (el.notepadWindow.classList.contains('maximized')) {
    el.notepadWindow.classList.remove('maximized');
    el.notepadMaximize.querySelector('svg').innerHTML = '<path d="M1 1h8v8H1V1zm1 2h6v5H2V3z"/>';
    el.notepadWindow.style.left = '20%';
    el.notepadWindow.style.top = '20%';
  } else {
    el.notepadWindow.classList.add('maximized');
    el.notepadMaximize.querySelector('svg').innerHTML = '<path d="M1 3h6v6H1V3zm2-2h6v6H7V3H3V1z"/>';
    el.notepadWindow.style.left = '0';
    el.notepadWindow.style.top = '0';
  }
}

function toggleMaximizeSettings() {
  if (el.settingsWindow.classList.contains('maximized')) {
    el.settingsWindow.classList.remove('maximized');
    el.settingsMaximize.querySelector('svg').innerHTML = '<path d="M1 1h8v8H1V1zm1 2h6v5H2V3z"/>';
    el.settingsWindow.style.left = '15%';
    el.settingsWindow.style.top = '18%';
  } else {
    el.settingsWindow.classList.add('maximized');
    el.settingsMaximize.querySelector('svg').innerHTML = '<path d="M1 3h6v6H1V3zm2-2h6v6H7V3H3V1z"/>';
    el.settingsWindow.style.left = '0';
    el.settingsWindow.style.top = '0';
  }
}

function initAeroWindows() {
  // Focus Window on mousedown
  [el.aeroWindow, el.computerWindow, el.notepadWindow, el.settingsWindow, el.pomodoroWindow].forEach(winEl => {
    winEl.addEventListener('mousedown', () => {
      focusWindow(winEl);
    });
  });

  // Make all windows draggable
  makeWindowDraggable(el.aeroWindow, el.windowTitlebar, toggleMaximize);
  makeWindowDraggable(el.computerWindow, el.computerTitlebar, toggleMaximizeComputer);
  makeWindowDraggable(el.notepadWindow, el.notepadTitlebar, toggleMaximizeNotepad);
  makeWindowDraggable(el.settingsWindow, el.settingsTitlebar, toggleMaximizeSettings);
  makeWindowDraggable(el.pomodoroWindow, el.pomodoroTitlebar, null);

  // Player Window Controls
  el.btnMinimize.addEventListener('click', () => {
    state.playerWindowState = 'minimized';
    updateWindowClasses();
    saveStateToLocalStorage();
  });
  el.btnMaximize.addEventListener('click', toggleMaximize);
  el.btnClose.addEventListener('click', () => {
    state.playerWindowState = 'closed';
    updateWindowClasses();
    saveStateToLocalStorage();
  });

  // Computer Window Controls
  el.computerMinimize.addEventListener('click', () => {
    state.computerWindowState = 'minimized';
    updateWindowClasses();
    saveStateToLocalStorage();
  });
  el.computerMaximize.addEventListener('click', toggleMaximizeComputer);
  el.computerClose.addEventListener('click', () => {
    state.computerWindowState = 'closed';
    updateWindowClasses();
    saveStateToLocalStorage();
  });

  // Notepad Window Controls
  el.notepadMinimize.addEventListener('click', () => {
    state.notepadWindowState = 'minimized';
    updateWindowClasses();
    saveStateToLocalStorage();
  });
  el.notepadMaximize.addEventListener('click', toggleMaximizeNotepad);
  el.notepadClose.addEventListener('click', () => {
    closeNotepadWindow();
  });

  // Settings Window Controls
  el.settingsMinimize.addEventListener('click', () => {
    state.settingsWindowState = 'minimized';
    updateWindowClasses();
    saveStateToLocalStorage();
  });
  el.settingsMaximize.addEventListener('click', toggleMaximizeSettings);
  el.settingsClose.addEventListener('click', () => {
    state.settingsWindowState = 'closed';
    updateWindowClasses();
    saveStateToLocalStorage();
  });

  // Pomodoro Window Controls
  el.pomodoroMinimize.addEventListener('click', () => {
    state.pomodoroWindowState = 'minimized';
    updateWindowClasses();
    saveStateToLocalStorage();
  });
  el.pomodoroClose.addEventListener('click', () => {
    state.pomodoroWindowState = 'closed';
    updateWindowClasses();
    saveStateToLocalStorage();
  });

  // Taskbar app buttons toggling behavior
  el.taskbarApp.addEventListener('click', () => {
    toggleWindow(el.aeroWindow, 'playerWindowState', el.taskbarApp);
  });
  el.taskbarAppComputer.addEventListener('click', () => {
    toggleWindow(el.computerWindow, 'computerWindowState', el.taskbarAppComputer);
  });
  el.taskbarAppNotepad.addEventListener('click', () => {
    toggleWindow(el.notepadWindow, 'notepadWindowState', el.taskbarAppNotepad);
  });
  el.taskbarAppSettings.addEventListener('click', () => {
    toggleWindow(el.settingsWindow, 'settingsWindowState', el.taskbarAppSettings);
  });
  el.taskbarAppPomodoro.addEventListener('click', () => {
    toggleWindow(el.pomodoroWindow, 'pomodoroWindowState', el.taskbarAppPomodoro);
  });
}

function toggleWindow(winEl, stateKey, taskbarEl) {
  if (state[stateKey] === 'minimized' || state[stateKey] === 'closed') {
    state[stateKey] = 'normal';
    focusWindow(winEl);
  } else {
    state[stateKey] = 'minimized';
  }
  updateWindowClasses();
  saveStateToLocalStorage();
}

function updateWindowClasses() {
  // Sync Player
  if (state.playerWindowState === 'minimized') {
    el.aeroWindow.classList.add('minimized');
    el.taskbarApp.classList.remove('active');
  } else if (state.playerWindowState === 'closed') {
    el.aeroWindow.classList.add('minimized');
    el.taskbarApp.classList.remove('active');
  } else {
    el.aeroWindow.classList.remove('minimized');
    el.taskbarApp.classList.add('active');
  }

  // Sync Computer
  if (state.computerWindowState === 'minimized') {
    el.computerWindow.classList.add('minimized');
    el.taskbarAppComputer.classList.remove('active');
    el.taskbarAppComputer.style.display = 'flex';
  } else if (state.computerWindowState === 'closed') {
    el.computerWindow.classList.add('minimized');
    el.taskbarAppComputer.classList.remove('active');
    el.taskbarAppComputer.style.display = 'none';
  } else {
    el.computerWindow.classList.remove('minimized');
    el.taskbarAppComputer.classList.add('active');
    el.taskbarAppComputer.style.display = 'flex';
  }

  // Sync Notepad
  if (state.notepadWindowState === 'minimized') {
    el.notepadWindow.classList.add('minimized');
    el.taskbarAppNotepad.classList.remove('active');
    el.taskbarAppNotepad.style.display = 'flex';
  } else if (state.notepadWindowState === 'closed') {
    el.notepadWindow.classList.add('minimized');
    el.taskbarAppNotepad.classList.remove('active');
    el.taskbarAppNotepad.style.display = 'none';
  } else {
    el.notepadWindow.classList.remove('minimized');
    el.taskbarAppNotepad.classList.add('active');
    el.taskbarAppNotepad.style.display = 'flex';
  }

  // Sync Settings
  if (state.settingsWindowState === 'minimized') {
    el.settingsWindow.classList.add('minimized');
    el.taskbarAppSettings.classList.remove('active');
    el.taskbarAppSettings.style.display = 'flex';
  } else if (state.settingsWindowState === 'closed') {
    el.settingsWindow.classList.add('minimized');
    el.taskbarAppSettings.classList.remove('active');
    el.taskbarAppSettings.style.display = 'none';
  } else {
    el.settingsWindow.classList.remove('minimized');
    el.taskbarAppSettings.classList.add('active');
    el.taskbarAppSettings.style.display = 'flex';
  }

  // Sync Pomodoro
  if (state.pomodoroWindowState === 'minimized') {
    el.pomodoroWindow.classList.add('minimized');
    el.taskbarAppPomodoro.classList.remove('active');
    el.taskbarAppPomodoro.style.display = 'flex';
  } else if (state.pomodoroWindowState === 'closed') {
    el.pomodoroWindow.classList.add('minimized');
    el.taskbarAppPomodoro.classList.remove('active');
    el.taskbarAppPomodoro.style.display = 'none';
  } else {
    el.pomodoroWindow.classList.remove('minimized');
    el.taskbarAppPomodoro.classList.add('active');
    el.taskbarAppPomodoro.style.display = 'flex';
  }
}

function initDesktopIcon() {
  const pcIcon = document.getElementById('desktop-focusaero-pc');
  const playerIcon = document.getElementById('desktop-focusaero-player');

  pcIcon.addEventListener('click', () => {
    state.computerWindowState = 'normal';
    updateWindowClasses();
    focusWindow(el.computerWindow);
    
    // Zoom focus effect
    el.computerWindow.style.transform = 'scale(0.85)';
    setTimeout(() => {
      el.computerWindow.style.transform = 'scale(1)';
    }, 50);

    renderComputerExplorer();
    saveStateToLocalStorage();
  });

  playerIcon.addEventListener('click', () => {
    state.playerWindowState = 'normal';
    updateWindowClasses();
    focusWindow(el.aeroWindow);
    
    el.aeroWindow.style.transform = 'scale(0.85)';
    setTimeout(() => {
      el.aeroWindow.style.transform = 'scale(1)';
    }, 50);

    saveStateToLocalStorage();
  });

  el.desktopSettings.addEventListener('click', () => {
    state.settingsWindowState = 'normal';
    updateWindowClasses();
    focusWindow(el.settingsWindow);

    el.settingsWindow.style.transform = 'scale(0.85)';
    setTimeout(() => {
      el.settingsWindow.style.transform = 'scale(1)';
    }, 50);

    saveStateToLocalStorage();
  });

  el.desktopPomodoro.addEventListener('click', () => {
    state.pomodoroWindowState = 'normal';
    updateWindowClasses();
    focusWindow(el.pomodoroWindow);

    el.pomodoroWindow.style.transform = 'scale(0.85)';
    setTimeout(() => {
      el.pomodoroWindow.style.transform = 'scale(1)';
    }, 50);

    saveStateToLocalStorage();
  });
}

// ----------------------------------------------------
// Navigation / Breadcrumbs
// ----------------------------------------------------
function updateBreadcrumbs() {
  if (el.addressText) {
    if (el.landingScreen.classList.contains('hidden')) {
      el.addressText.textContent = `Computer > FocusAero > Playlists > ${state.playlistTitle}`;
      el.navBack.classList.remove('disabled');
    } else {
      el.addressText.textContent = `Computer > FocusAero > Welcome`;
      el.navBack.classList.add('disabled');
    }
  }
}

function initImportListeners() {
  // Back button in Explorer Toolbar
  el.navBack.addEventListener('click', () => {
    if (confirm("Go back to Welcome Screen? Your current course progress will remain saved!")) {
      switchToLanding();
    }
  });

  // Search input in Explorer bar
  el.searchBox.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.toLowerCase();
    renderPlaylistSidebar();
  });

  // Import button
  el.importBtn.addEventListener('click', importPlaylist);
  el.playlistUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') importPlaylist();
  });

  // Populate user library list
  renderImportedPlaylists();

  // F2 key to rename course in sidebar
  document.addEventListener('keydown', (e) => {
    if (e.key === 'F2' && state.activePlaylistId && el.landingScreen.classList.contains('hidden')) {
      const renameBtn = el.treeRoot.querySelector('.folder-rename-btn');
      if (renameBtn) renameBtn.click();
    }
  });
}

// ----------------------------------------------------
// Playlist / URL Importer
// ----------------------------------------------------
async function importPlaylist() {
  const input = el.playlistUrlInput.value.trim();
  if (!input) {
    alert("Please enter a valid YouTube Playlist URL, Video URL, or individual links.");
    return;
  }

  el.importBtn.disabled = true;
  el.importBtn.textContent = "Resolving...";

  try {
    // 1. Check if it's a playlist URL
    const playlistIdMatch = input.match(/[&?]list=([^&]+)/);
    if (playlistIdMatch) {
      const playlistId = playlistIdMatch[1];
      const result = await fetchPlaylistViaIframe(playlistId);
      
      // Load playlist immediately with placeholders
      loadPlaylist(result.title, result.videos, playlistId);
      
      // Asynchronously resolve titles in the background
      resolvePlaylistDetailsAsync(playlistId, result.videos);
      return;
    }

    // 2. Check if it's a single video URL
    const singleVideoId = getYouTubeId(input);
    if (singleVideoId) {
      const title = await fetchVideoTitle(singleVideoId);
      loadPlaylist("Single Video import", [{ id: singleVideoId, title: title }]);
      return;
    }

    // 3. Fallback: Parse multiline video links
    const lines = input.split(/[\n,]+/).map(l => l.trim()).filter(l => l.length > 0);
    const videoList = [];
    
    for (let i = 0; i < lines.length; i++) {
      const id = getYouTubeId(lines[i]);
      if (id) {
        const title = await fetchVideoTitle(id);
        videoList.push({ id, title: `${i + 1}. ${title}` });
      }
    }

    if (videoList.length > 0) {
      loadPlaylist("Custom List import", videoList);
    } else {
      alert("Could not extract any YouTube video IDs. Please verify the URL structure.");
    }
  } catch (error) {
    console.error("Import error:", error);
    alert("Import failed: " + error.message);
  } finally {
    el.importBtn.disabled = false;
    el.importBtn.textContent = "Import Playlist";
    el.playlistUrlInput.value = '';
  }
}

// Extract Video ID
function getYouTubeId(url) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

// Fetch YouTube video title using CORS-enabled oEmbed
async function fetchVideoTitle(videoId) {
  try {
    const response = await fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${videoId}`);
    const data = await response.json();
    return data.title || `Video Lecture: ${videoId}`;
  } catch (e) {
    return `Video Lecture: ${videoId}`;
  }
}

// Bulletproof playlist resolver using temporary iframe communication
function fetchPlaylistViaIframe(playlistId) {
  return new Promise((resolve, reject) => {
    // Create a temporary hidden container for iframe
    const tempDiv = document.createElement('div');
    tempDiv.id = 'temp-playlist-player';
    tempDiv.style.position = 'absolute';
    tempDiv.style.width = '0';
    tempDiv.style.height = '0';
    tempDiv.style.opacity = '0';
    tempDiv.style.pointerEvents = 'none';
    document.body.appendChild(tempDiv);

    let resolved = false;

    // Timeout after 12s if the API fails to load/initialize
    const timeoutId = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        cleanup();
        reject(new Error("Timeout loading playlist. Check if the playlist is public and verify network connectivity."));
      }
    }, 12000);

    function cleanup() {
      clearTimeout(timeoutId);
      try {
        if (tempPlayer && typeof tempPlayer.destroy === 'function') {
          tempPlayer.destroy();
        }
      } catch (err) {
        console.error("Error destroying temp player:", err);
      }
      tempDiv.remove();
    }

    let tempPlayer = null;
    try {
      tempPlayer = new YT.Player('temp-playlist-player', {
        width: '200',
        height: '200',
        playerVars: {
          listType: 'playlist',
          list: playlistId,
          autoplay: 0,
          controls: 0
        },
        events: {
          onReady: (event) => {
            try {
              const playlistIds = event.target.getPlaylist();
              if (playlistIds && playlistIds.length > 0) {
                resolved = true;
                cleanup();
                resolve({
                  title: `Importing Playlist (${playlistId.substring(0, 8)}...)`,
                  videos: playlistIds.map((id, index) => ({
                    id: id,
                    title: `Lecture ${index + 1} (Loading title...)`
                  }))
                });
              } else {
                resolved = true;
                cleanup();
                reject(new Error("Playlist returned empty. Verify that it contains public videos."));
              }
            } catch (err) {
              resolved = true;
              cleanup();
              reject(err);
            }
          },
          onError: (event) => {
            if (!resolved) {
              resolved = true;
              cleanup();
              reject(new Error("YouTube Player error (code " + event.data + "). Make sure playlist is public."));
            }
          }
        }
      });
    } catch (err) {
      resolved = true;
      cleanup();
      reject(err);
    }
  });
}

// Background title resolver to prevent blocking import UI
async function resolvePlaylistDetailsAsync(playlistId, videos) {
  // 1. Fetch Playlist Title
  let resolvedTitle = null;

  // Try official YouTube oEmbed first
  try {
    const response = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/playlist?list=${playlistId}&format=json`);
    if (response.ok) {
      const data = await response.json();
      if (data.title) {
        resolvedTitle = data.title;
      }
    }
  } catch (err) {
    console.warn("Official YouTube oEmbed failed, trying noembed fallback...", err);
  }

  // Try noembed fallback
  if (!resolvedTitle) {
    try {
      const response = await fetch(`https://noembed.com/embed?url=https://www.youtube.com/playlist?list=${playlistId}`);
      if (response.ok) {
        const data = await response.json();
        if (data.title) {
          resolvedTitle = data.title;
        }
      }
    } catch (err) {
      console.warn("noembed fallback failed:", err);
    }
  }

  // Apply title update if resolved
  if (resolvedTitle) {
    const activeP = state.importedPlaylists.find(p => p.id === playlistId);
    if (activeP) {
      activeP.title = resolvedTitle;
      saveImportedPlaylistsToLocalStorage();
    }
    if (state.activePlaylistId === playlistId) {
      state.playlistTitle = resolvedTitle;
      updateBreadcrumbs();
      renderPlaylistSidebar();
    }
  }

  // 2. Fetch individual video titles in background
  const activePlaylist = state.importedPlaylists.find(p => p.id === playlistId);
  if (!activePlaylist) return;

  for (let i = 0; i < videos.length; i++) {
    // Stop if course deleted
    if (!state.importedPlaylists.some(p => p.id === playlistId)) return;

    try {
      const vid = videos[i];
      if (vid.title && !vid.title.includes('(Loading title...)')) continue;

      const response = await fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${vid.id}`);
      if (response.ok) {
        const data = await response.json();
        if (data.title) {
          const formattedTitle = `${i + 1}. ${data.title}`;
          vid.title = formattedTitle;
          
          if (state.activePlaylistId === playlistId) {
            state.videos[i].title = formattedTitle;
            renderPlaylistSidebar();
          }
          saveImportedPlaylistsToLocalStorage();
        }
      }
    } catch (e) {
      console.warn(`Failed to resolve title for video ${videos[i].id}:`, e);
    }
    await new Promise(r => setTimeout(r, 150));
  }
}


function loadPlaylist(title, videos, playlistId) {
  const pid = playlistId || `custom-${Date.now()}`;

  // Check if playlist already exists in library
  let existing = state.importedPlaylists.find(p => p.id === pid);
  if (!existing) {
    existing = {
      id: pid,
      title: title,
      videos: videos,
      completedVideoIds: [],
      lastWatchedIndex: 0
    };
    state.importedPlaylists.push(existing);
  } else {
    // Keep it up to date
    existing.videos = videos;
  }

  state.activePlaylistId = pid;
  state.playlistTitle = title;
  state.videos = videos;
  state.currentVideoIndex = existing.lastWatchedIndex || 0;
  state.completedVideos = new Set(existing.completedVideoIds || []);
  state.searchQuery = '';
  el.searchBox.value = '';
  
  saveStateToLocalStorage();
  saveImportedPlaylistsToLocalStorage();
  switchToWorkspace();
  
  if (state.computerWindowState !== 'closed') {
    renderComputerExplorer();
  }
  
  if (ytPlayer) {
    ytPlayer.loadVideoById(state.videos[state.currentVideoIndex].id);
  } else {
    initYouTubePlayer(state.videos[state.currentVideoIndex].id);
  }
}

// ----------------------------------------------------
// UI Screens Navigation
// ----------------------------------------------------
function switchToLanding() {
  el.landingScreen.classList.remove('hidden');
  el.focusWorkspace.classList.add('hidden');
  renderImportedPlaylists();
  updateBreadcrumbs();
  pauseProgressTracker();
}

function switchToWorkspace() {
  el.landingScreen.classList.add('hidden');
  el.focusWorkspace.classList.remove('hidden');
  
  renderPlaylistSidebar();
  updateCourseProgress();
  updateBreadcrumbs();
}

// ----------------------------------------------------
// Explorer Sidebar Playlist Rendering
// ----------------------------------------------------
function renderPlaylistSidebar() {
  el.treeRoot.innerHTML = '';

  const rootFolder = document.createElement('div');
  rootFolder.className = 'tree-folder';
  rootFolder.innerHTML = `
    <svg class="chevron" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>
    <svg class="folder-icon" viewBox="0 0 24 24"><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>
    <span class="folder-name-text" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; padding-right: 4px;">${state.playlistTitle}</span>
    <span class="folder-rename-btn" title="Rename Course (F2)" style="cursor: pointer; opacity: 0.6; padding: 2px 6px; display: flex; align-items: center; border-radius: 2px;">
      <svg viewBox="0 0 24 24" style="width: 12px; height: 12px; fill: #4c6680;"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
    </span>
  `;

  // Click rename button triggers inline rename
  const renameBtn = rootFolder.querySelector('.folder-rename-btn');
  renameBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent collapsing the folder
    
    const nameSpan = rootFolder.querySelector('.folder-name-text');
    if (!nameSpan || rootFolder.querySelector('.folder-rename-input')) return; // already renaming
    
    const oldTitle = nameSpan.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'folder-rename-input';
    input.value = oldTitle;
    input.style.width = '70%';
    input.style.fontSize = '12px';
    input.style.fontFamily = 'var(--font-aero)';
    input.style.border = '1px solid #7da2ce';
    input.style.outline = 'none';
    input.style.padding = '1px 3px';
    input.style.borderRadius = '2px';
    input.style.background = '#ffffff';
    input.style.color = '#333333';
    
    nameSpan.replaceWith(input);
    input.focus();
    input.select();
    
    let finished = false;
    
    function saveNewTitle() {
      if (finished) return;
      finished = true;
      
      const newTitle = input.value.trim() || oldTitle;
      state.playlistTitle = newTitle;
      
      const activeP = state.importedPlaylists.find(p => p.id === state.activePlaylistId);
      if (activeP) {
        activeP.title = newTitle;
        saveImportedPlaylistsToLocalStorage();
      }
      
      saveStateToLocalStorage();
      renderPlaylistSidebar();
      updateBreadcrumbs();
    }
    
    input.addEventListener('blur', saveNewTitle);
    input.addEventListener('keydown', (evt) => {
      if (evt.key === 'Enter') {
        saveNewTitle();
      } else if (evt.key === 'Escape') {
        finished = true;
        renderPlaylistSidebar(); // cancels and re-draws
      }
    });
  });

  const itemsContainer = document.createElement('div');
  itemsContainer.className = 'tree-items';

  let hasVisibleItems = false;
  state.videos.forEach((video, index) => {
    if (state.searchQuery && !video.title.toLowerCase().includes(state.searchQuery)) {
      return; // filter out by search query
    }
    hasVisibleItems = true;

    const item = document.createElement('div');
    const isActive = index === state.currentVideoIndex;
    const isCompleted = state.completedVideos.has(video.id);
    
    item.className = `lecture-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
    item.innerHTML = `
      <input type="checkbox" ${isCompleted ? 'checked' : ''} class="video-checkbox" data-index="${index}">
      <span class="lecture-icon">
        <svg viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
      </span>
      <span class="lecture-title" title="${video.title}">${video.title}</span>
    `;

    // Clicking item selects the video
    item.addEventListener('click', (e) => {
      if (e.target.type === 'checkbox') return; // ignore checkbox hit
      playVideoAtIndex(index);
    });

    // Checkbox toggling
    const checkbox = item.querySelector('.video-checkbox');
    checkbox.addEventListener('change', (e) => {
      const vid = state.videos[index].id;
      if (e.target.checked) {
        state.completedVideos.add(vid);
        item.classList.add('completed');
      } else {
        state.completedVideos.delete(vid);
        item.classList.remove('completed');
      }

      // Sync checkbox change to library
      const activeP = state.importedPlaylists.find(p => p.id === state.activePlaylistId);
      if (activeP) {
        activeP.completedVideoIds = Array.from(state.completedVideos);
        saveImportedPlaylistsToLocalStorage();
      }

      saveStateToLocalStorage();
      updateCourseProgress();
    });

    itemsContainer.appendChild(item);
  });

  if (!hasVisibleItems) {
    const noResult = document.createElement('div');
    noResult.className = 'lecture-item';
    noResult.style.color = '#778899';
    noResult.style.cursor = 'default';
    noResult.innerHTML = `<i>No lectures found</i>`;
    itemsContainer.appendChild(noResult);
  }

  // Handle collapsible sidebar folder
  rootFolder.addEventListener('click', (e) => {
    if (e.target.closest('span') || e.target.closest('svg')) {
      rootFolder.classList.toggle('collapsed');
    }
  });

  el.treeRoot.appendChild(rootFolder);
  el.treeRoot.appendChild(itemsContainer);
}

// ----------------------------------------------------
// Course Progress Tracker
// ----------------------------------------------------
function updateCourseProgress() {
  if (state.videos.length === 0) return;
  
  const completedCount = state.completedVideos.size;
  const totalCount = state.videos.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  el.courseProgressFractionText.textContent = `${completedCount} of ${totalCount} completed`;
  el.courseProgressPercentText.textContent = `${percent}%`;
  el.courseProgressBarFill.style.width = `${percent}%`;
}

// ----------------------------------------------------
// Play Video Controls
// ----------------------------------------------------
function playVideoAtIndex(index) {
  if (index < 0 || index >= state.videos.length) return;
  
  state.currentVideoIndex = index;
  
  // Track last watched video in library
  const activeP = state.importedPlaylists.find(p => p.id === state.activePlaylistId);
  if (activeP) {
    activeP.lastWatchedIndex = index;
    saveImportedPlaylistsToLocalStorage();
  }

  saveStateToLocalStorage();

  // Active highlights
  const items = el.treeRoot.querySelectorAll('.lecture-item');
  items.forEach((item, idx) => {
    if (idx === index) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Play video
  if (ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
    ytPlayer.loadVideoById(state.videos[index].id);
    state.isPlaying = true;
    updatePlayPauseButtonUI();
  }
}

// ----------------------------------------------------
// YouTube Player & Callbacks
// ----------------------------------------------------
function initYouTubePlayer(videoId) {
  if (ytPlayer) return;

  ytPlayer = new YT.Player('player-frame', {
    videoId: videoId,
    playerVars: {
      autoplay: 0,
      controls: 0, // Disable native player controls for distraction-free look
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      rel: 0,
      iv_load_policy: 3
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange
    }
  });
}

function onPlayerReady(event) {
  // Set initial volume
  ytPlayer.setVolume(state.volume);
  if (state.isMuted) {
    ytPlayer.mute();
  }
  updateVolumeUI();
  
  // Set initial playback speed
  if (typeof ytPlayer.setPlaybackRate === 'function') {
    ytPlayer.setPlaybackRate(state.playbackSpeed);
  }
  
  // Track video progress
  startProgressTracker();
}

function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.PLAYING) {
    state.isPlaying = true;
    updatePlayPauseButtonUI();
    startProgressTracker();
    
    // Ensure the playback speed matches the user's setting
    if (ytPlayer && typeof ytPlayer.setPlaybackRate === 'function') {
      ytPlayer.setPlaybackRate(state.playbackSpeed);
    }
  } else if (event.data === YT.PlayerState.PAUSED) {
    state.isPlaying = false;
    updatePlayPauseButtonUI();
    pauseProgressTracker();
  } else if (event.data === YT.PlayerState.ENDED) {
    state.isPlaying = false;
    updatePlayPauseButtonUI();
    pauseProgressTracker();
    
    // Auto complete current video
    const currentVidId = state.videos[state.currentVideoIndex].id;
    state.completedVideos.add(currentVidId);
    
    // Sync completed video state back to course library
    const activeP = state.importedPlaylists.find(p => p.id === state.activePlaylistId);
    if (activeP) {
      activeP.completedVideoIds = Array.from(state.completedVideos);
      saveImportedPlaylistsToLocalStorage();
    }

    saveStateToLocalStorage();
    renderPlaylistSidebar();
    updateCourseProgress();

    // Auto play next video
    if (state.currentVideoIndex < state.videos.length - 1) {
      setTimeout(() => {
        playVideoAtIndex(state.currentVideoIndex + 1);
      }, 1000);
    }
  }
}

// ----------------------------------------------------
// Playback Time Tracker
// ----------------------------------------------------
function startProgressTracker() {
  pauseProgressTracker();
  progressInterval = setInterval(() => {
    if (ytPlayer && ytPlayer.getCurrentTime) {
      const current = ytPlayer.getCurrentTime();
      const duration = ytPlayer.getDuration();
      
      if (duration > 0) {
        const pct = (current / duration) * 100;
        el.progressBarFill.style.width = `${pct}%`;
        el.playTimeText.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
      }
    }
  }, 250);
}

function pauseProgressTracker() {
  if (progressInterval) {
    clearInterval(progressInterval);
    progressInterval = null;
  }
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  
  const mStr = String(m).padStart(2, '0');
  const sStr = String(s).padStart(2, '0');

  if (h > 0) {
    return `${h}:${mStr}:${sStr}`;
  }
  return `${m}:${sStr}`;
}

// ----------------------------------------------------
// Media Panel Handlers
// ----------------------------------------------------
function initMediaControls() {
  // Play Pause Toggle
  el.btnPlayPause.addEventListener('click', togglePlayPause);

  // Keyboard Spacebar listener (distraction free toggle play)
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      togglePlayPause();
    }
  });

  // Prev / Next
  el.btnPrev.addEventListener('click', () => {
    if (state.currentVideoIndex > 0) {
      playVideoAtIndex(state.currentVideoIndex - 1);
    }
  });

  el.btnNext.addEventListener('click', () => {
    if (state.currentVideoIndex < state.videos.length - 1) {
      playVideoAtIndex(state.currentVideoIndex + 1);
    }
  });

  // Seek Progress Click handler
  el.progressBarTrack.addEventListener('click', (e) => {
    if (!ytPlayer || !ytPlayer.getDuration) return;
    
    const rect = el.progressBarTrack.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const pct = clickX / width;
    
    const duration = ytPlayer.getDuration();
    if (duration > 0) {
      const targetTime = duration * pct;
      ytPlayer.seekTo(targetTime, true);
      el.progressBarFill.style.width = `${pct * 100}%`;
    }
  });

  // Volume Slider Handler
  el.volumeSlider.addEventListener('input', (e) => {
    state.volume = parseInt(e.target.value);
    state.isMuted = state.volume === 0;
    
    if (ytPlayer && typeof ytPlayer.setVolume === 'function') {
      ytPlayer.setVolume(state.volume);
      if (state.isMuted) {
        ytPlayer.mute();
      } else {
        ytPlayer.unMute();
      }
    }
    updateVolumeUI();
    saveStateToLocalStorage();
  });

  // Volume Icon click to mute/unmute
  el.volumeIcon.addEventListener('click', () => {
    state.isMuted = !state.isMuted;
    
    if (ytPlayer && typeof ytPlayer.mute === 'function') {
      if (state.isMuted) {
        ytPlayer.mute();
      } else {
        ytPlayer.unMute();
      }
    }
    updateVolumeUI();
    saveStateToLocalStorage();
  });

  // Toggle Focus Mode (distraction free)
  el.btnToggleFocus.addEventListener('click', toggleFocusMode);
  el.focusBadge.addEventListener('click', toggleFocusMode);

  // Fullscreen Video Player
  el.btnFullscreen.addEventListener('click', toggleFullscreen);

  // Speed control handler
  if (el.speedSelect) {
    el.speedSelect.addEventListener('change', (e) => {
      state.playbackSpeed = parseFloat(e.target.value) || 1.0;
      if (ytPlayer && typeof ytPlayer.setPlaybackRate === 'function') {
        ytPlayer.setPlaybackRate(state.playbackSpeed);
      }
      saveStateToLocalStorage();
    });
  }

  // Monitor Fullscreen changes
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
}

function togglePlayPause() {
  if (!ytPlayer) return;
  
  if (state.isPlaying) {
    ytPlayer.pauseVideo();
    state.isPlaying = false;
  } else {
    ytPlayer.playVideo();
    state.isPlaying = true;
  }
  updatePlayPauseButtonUI();
}

function updatePlayPauseButtonUI() {
  if (state.isPlaying) {
    el.btnPlayPause.querySelector('svg').innerHTML = `
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
    `;
    el.btnPlayPause.title = "Pause (Space)";
    if (el.progressBarFill) el.progressBarFill.classList.add('playing');
  } else {
    el.btnPlayPause.querySelector('svg').innerHTML = `
      <path d="M8 5v14l11-7z"/>
    `;
    el.btnPlayPause.title = "Play (Space)";
    if (el.progressBarFill) el.progressBarFill.classList.remove('playing');
  }
}

function updateVolumeUI() {
  if (el.volumeSlider) el.volumeSlider.value = state.isMuted ? 0 : state.volume;
  if (el.trayVolumeSlider) el.trayVolumeSlider.value = state.isMuted ? 0 : state.volume;
  
  let iconHtml = '';
  let trayIconHtml = '';
  if (state.isMuted || state.volume === 0) {
    // Volume Muted
    iconHtml = '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zM3 9v6h4l5 5V4L7 9H3z" opacity="0.3"/><line x1="1" y1="1" x2="23" y2="23" stroke="#345c85" stroke-width="2"/>';
    trayIconHtml = '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zM3 9v6h4l5 5V4L7 9H3z" opacity="0.3"/><line x1="1" y1="1" x2="23" y2="23" stroke="#ffffff" stroke-width="2"/>';
  } else if (state.volume < 40) {
    // Low volume
    iconHtml = '<path d="M7 9v6h4l5 5V4L7 9H3zm11.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>';
    trayIconHtml = iconHtml;
  } else {
    // High volume
    iconHtml = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>';
    trayIconHtml = iconHtml;
  }
  
  if (el.volumeIcon) el.volumeIcon.innerHTML = `<svg viewBox="0 0 24 24">${iconHtml}</svg>`;
  if (el.trayVolumeIcon) el.trayVolumeIcon.innerHTML = trayIconHtml;
  if (el.trayVolumeMuteBtn) {
    el.trayVolumeMuteBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="#345c85">${iconHtml}</svg>`;
  }
}

function toggleFocusMode() {
  state.focusMode = !state.focusMode;
  
  if (state.focusMode) {
    el.focusWorkspace.classList.add('focus-mode-active');
    el.btnToggleFocus.querySelector('svg').innerHTML = `
      <path d="M3.41 18.59L8.83 13.17 11.66 16 19.59 8.07 21 9.48l-9.34 9.35-2.83-2.83-4 4z"/>
    `;
    el.btnToggleFocus.title = "Exit Focus Mode";
    el.focusBadge.querySelector('span').textContent = "Exit Focus Mode";
  } else {
    el.focusWorkspace.classList.remove('focus-mode-active');
    el.btnToggleFocus.querySelector('svg').innerHTML = `
      <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
    `;
    el.btnToggleFocus.title = "Distraction-Free Focus Mode";
    el.focusBadge.querySelector('span').textContent = "Distraction-Free";
  }
}

// ----------------------------------------------------
// Local Storage Persistence
// ----------------------------------------------------
function saveStateToLocalStorage() {
  const data = {
    activePlaylistId: state.activePlaylistId,
    playlistTitle: state.playlistTitle,
    videos: state.videos,
    currentVideoIndex: state.currentVideoIndex,
    completedVideos: Array.from(state.completedVideos),
    volume: state.volume,
    isMuted: state.isMuted,
    playbackSpeed: state.playbackSpeed,
    playerWindowState: state.playerWindowState,
    computerWindowState: state.computerWindowState,
    notepadWindowState: state.notepadWindowState,
    settingsWindowState: state.settingsWindowState,
    pomodoroWindowState: state.pomodoroWindowState,
    computerPath: state.computerPath,
    activeNoteId: state.activeNoteId,
    activeNoteDriveId: state.activeNoteDriveId,
    
    // Pomodoro timer persistence
    pomoMode: state.pomoMode,
    pomoDuration: state.pomoDuration,
    pomoTimeLeft: state.pomoTimeLeft
  };
  localStorage.setItem('focusaero_session_v1', JSON.stringify(data));
}

function loadStateFromLocalStorage() {
  try {
    const raw = localStorage.getItem('focusaero_session_v1');
    if (!raw) return;

    const data = JSON.parse(raw);
    state.activePlaylistId = data.activePlaylistId || null;
    state.playlistTitle = data.playlistTitle || 'My Imported Course';
    state.videos = data.videos || [];
    state.currentVideoIndex = data.currentVideoIndex || 0;
    state.completedVideos = new Set(data.completedVideos || []);
    state.volume = data.volume !== undefined ? data.volume : 80;
    state.isMuted = !!data.isMuted;
    state.playbackSpeed = data.playbackSpeed !== undefined ? data.playbackSpeed : 1.0;
    
    if (el.speedSelect) {
      el.speedSelect.value = state.playbackSpeed;
    }
    
    state.playerWindowState = data.playerWindowState || 'normal';
    state.computerWindowState = data.computerWindowState || 'closed';
    state.notepadWindowState = data.notepadWindowState || 'closed';
    state.settingsWindowState = data.settingsWindowState || 'closed';
    state.pomodoroWindowState = data.pomodoroWindowState || 'closed';
    state.computerPath = data.computerPath || ['Computer'];
    state.activeNoteId = data.activeNoteId || null;
    state.activeNoteDriveId = data.activeNoteDriveId || null;
    
    // Pomodoro state restore
    state.pomoMode = data.pomoMode || 'focus';
    state.pomoDuration = data.pomoDuration || 1500;
    state.pomoTimeLeft = data.pomoTimeLeft !== undefined ? data.pomoTimeLeft : state.pomoDuration;
  } catch (e) {
    console.error("Local Storage recovery failed:", e);
  }
}

function saveImportedPlaylistsToLocalStorage() {
  localStorage.setItem('focusaero_library_v1', JSON.stringify(state.importedPlaylists));
}

function loadImportedPlaylistsFromLocalStorage() {
  try {
    const raw = localStorage.getItem('focusaero_library_v1');
    state.importedPlaylists = raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Library recovery failed:", e);
    state.importedPlaylists = [];
  }
}

// ----------------------------------------------------
// Custom Learning Library Rendering
// ----------------------------------------------------
function renderImportedPlaylists() {
  if (!el.importedPlaylistsList || !el.importedPlaylistsHeadline) return;

  el.importedPlaylistsList.innerHTML = '';

  if (state.importedPlaylists.length === 0) {
    el.importedPlaylistsHeadline.classList.add('hidden');
    
    // Helpful guideline welcome box
    const welcomePrompt = document.createElement('div');
    welcomePrompt.className = 'curated-item';
    welcomePrompt.style.gridColumn = '1 / -1';
    welcomePrompt.style.cursor = 'default';
    welcomePrompt.style.background = 'rgba(255, 255, 255, 0.4)';
    welcomePrompt.style.borderColor = 'rgba(255, 255, 255, 0.5)';
    welcomePrompt.innerHTML = `
      <div class="curated-icon" style="background: radial-gradient(circle at 35% 35%, #ffd475 0%, #f4a251 70%, #d45b12 100%)">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
      </div>
      <div class="curated-info">
        <div class="curated-title" style="color: #2b4c6f;">Your Course Library is Empty</div>
        <div class="curated-desc" style="color: #587594; font-size: 11px;">Paste a YouTube playlist URL or custom video links in the form above and click "Import Playlist" to add courses here. You can manage multiple courses and track your progress separately for each!</div>
      </div>
    `;
    el.importedPlaylistsList.appendChild(welcomePrompt);
    return;
  }

  el.importedPlaylistsHeadline.classList.remove('hidden');

  state.importedPlaylists.forEach(playlist => {
    const item = document.createElement('div');
    item.className = 'curated-item';
    item.style.position = 'relative';

    const completed = playlist.completedVideoIds ? playlist.completedVideoIds.length : 0;
    const total = playlist.videos ? playlist.videos.length : 0;
    const progressText = total > 0 ? `${completed} of ${total} completed (${Math.round((completed / total) * 100)}%)` : '0 videos';

    item.innerHTML = `
      <div class="curated-icon">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
      <div class="curated-info" style="margin-right: 22px;">
        <div class="curated-title">${playlist.title}</div>
        <div class="curated-desc">${progressText}</div>
      </div>
      <button class="btn-delete-course" title="Remove course from library" style="position: absolute; right: 12px; top: 12px;">X</button>
    `;

    // Click card to load
    item.addEventListener('click', (e) => {
      if (e.target.closest('.btn-delete-course')) return; // ignore delete click
      loadPlaylistFromLibrary(playlist.id);
    });

    // Delete button click
    const deleteBtn = item.querySelector('.btn-delete-course');
    deleteBtn.addEventListener('click', () => {
      deletePlaylistFromLibrary(playlist.id);
    });

    el.importedPlaylistsList.appendChild(item);
  });
}

function loadPlaylistFromLibrary(playlistId) {
  const playlist = state.importedPlaylists.find(p => p.id === playlistId);
  if (!playlist) return;

  state.activePlaylistId = playlist.id;
  state.playlistTitle = playlist.title;
  state.videos = playlist.videos;
  state.currentVideoIndex = playlist.lastWatchedIndex || 0;
  state.completedVideos = new Set(playlist.completedVideoIds || []);
  state.searchQuery = '';
  el.searchBox.value = '';

  saveStateToLocalStorage();
  switchToWorkspace();

  if (ytPlayer) {
    ytPlayer.loadVideoById(state.videos[state.currentVideoIndex].id);
  } else {
    initYouTubePlayer(state.videos[state.currentVideoIndex].id);
  }
}

function deletePlaylistFromLibrary(playlistId) {
  const playlist = state.importedPlaylists.find(p => p.id === playlistId);
  const name = playlist ? playlist.title : "this course";
  
  if (confirm(`Are you sure you want to remove "${name}" from your library? Your progress will be deleted.`)) {
    state.importedPlaylists = state.importedPlaylists.filter(p => p.id !== playlistId);
    
    // If deleted playlist is the active one, clear active session
    if (state.activePlaylistId === playlistId) {
      state.activePlaylistId = null;
      state.playlistTitle = '';
      state.videos = [];
      state.currentVideoIndex = 0;
      state.completedVideos.clear();
      saveStateToLocalStorage();
    }
    
    saveImportedPlaylistsToLocalStorage();
    renderImportedPlaylists();
    
    if (state.computerWindowState !== 'closed') {
      renderComputerExplorer();
    }
  }
}

// ----------------------------------------------------
// Personalization & Desktop Context Menu Controls
// ----------------------------------------------------
// Personalization & Settings Controls
// ----------------------------------------------------
async function initWallpaper() {
  try {
    const preset = localStorage.getItem('focusaero_wallpaper_preset_v1') || 'stock';
    
    // De-select all presets first
    document.querySelectorAll('.wallpaper-preset-card').forEach(c => c.classList.remove('active-preset'));

    if (preset === 'stock') {
      const dataUrl = await loadWallpaperFromDB();
      if (dataUrl && el.desktop) {
        el.desktop.style.backgroundImage = `url('${dataUrl}')`;
        const customCard = document.getElementById('btn-settings-upload');
        if (customCard) customCard.classList.add('active-preset');
      } else {
        el.desktop.style.backgroundImage = `url('${defaultWallpaper}')`;
        const stockCard = document.querySelector('[data-preset="stock"]');
        if (stockCard) stockCard.classList.add('active-preset');
      }
    } else {
      setPresetWallpaperStyle(preset);
      const presetCard = document.querySelector(`[data-preset="${preset}"]`);
      if (presetCard) presetCard.classList.add('active-preset');
    }
  } catch (e) {
    console.error("Failed to load wallpaper:", e);
    if (el.desktop) el.desktop.style.backgroundImage = `url('${defaultWallpaper}')`;
  }
}

function setPresetWallpaperStyle(preset) {
  if (!el.desktop) return;
  if (preset === 'aurora') {
    el.desktop.style.backgroundImage = 'linear-gradient(135deg, #00c6ff 0%, #0072bc 100%)';
  } else if (preset === 'hill') {
    el.desktop.style.backgroundImage = 'linear-gradient(135deg, #a8ff78 0%, #78ffd6 100%)';
  } else if (preset === 'sky') {
    el.desktop.style.backgroundImage = 'linear-gradient(135deg, #ffafbd 0%, #ffc3a0 100%)';
  } else if (preset === 'glass') {
    el.desktop.style.backgroundImage = 'linear-gradient(135deg, #1f1f2e 0%, #0d0d13 100%)';
  }
}

function initPersonalizationControls() {
  if (!el.desktop || !el.wallpaperUpload || !el.desktopSettings) return;

  // Initialize preset cards selection in settings window
  document.querySelectorAll('.wallpaper-preset-card[data-preset]').forEach(card => {
    card.addEventListener('click', async () => {
      const presetName = card.getAttribute('data-preset');
      localStorage.setItem('focusaero_wallpaper_preset_v1', presetName);
      
      // Update UI active class
      document.querySelectorAll('.wallpaper-preset-card').forEach(c => c.classList.remove('active-preset'));
      card.classList.add('active-preset');

      if (presetName === 'stock') {
        // Clear IndexedDB custom image to load default stock asset
        await resetWallpaperInDB();
        el.desktop.style.backgroundImage = `url('${defaultWallpaper}')`;
      } else {
        setPresetWallpaperStyle(presetName);
      }
    });
  });

  // Clicking "Browse Custom..." box opens file picker
  el.btnSettingsUpload.addEventListener('click', () => {
    el.wallpaperUpload.click();
  });

  // Action Cancel/OK Close buttons
  el.btnSettingsClose.addEventListener('click', () => {
    state.settingsWindowState = 'closed';
    updateWindowClasses();
    saveStateToLocalStorage();
  });

  el.btnSettingsReset.addEventListener('click', async () => {
    if (confirm("Reset to default stock FocusAero wallpaper?")) {
      localStorage.setItem('focusaero_wallpaper_preset_v1', 'stock');
      await resetWallpaperInDB();
      await initWallpaper();
    }
  });

  // Right click on desktop shows custom context menu
  el.desktop.addEventListener('contextmenu', (e) => {
    if (e.target.closest('#aero-window') || e.target.closest('#computer-window') || e.target.closest('#notepad-window') || e.target.closest('#settings-window') || e.target.closest('.taskbar')) {
      return;
    }
    
    e.preventDefault();
    
    const menuWidth = 170;
    const menuHeight = 110;
    let x = e.clientX;
    let y = e.clientY;
    
    if (x + menuWidth > window.innerWidth) x -= menuWidth;
    if (y + menuHeight > window.innerHeight) y -= menuHeight;
    
    el.desktopContextMenu.style.left = `${x}px`;
    el.desktopContextMenu.style.top = `${y}px`;
    el.desktopContextMenu.classList.remove('hidden');
  });

  // Left click closes context menu
  document.addEventListener('click', (e) => {
    if (el.desktopContextMenu && !e.target.closest('#desktop-context-menu')) {
      el.desktopContextMenu.classList.add('hidden');
    }
  });

  // Context Menu Item triggers
  el.menuChangeWallpaper.addEventListener('click', () => {
    // Open settings window directly!
    state.settingsWindowState = 'normal';
    updateWindowClasses();
    focusWindow(el.settingsWindow);
    el.desktopContextMenu.classList.add('hidden');
  });

  el.menuResetWallpaper.addEventListener('click', async () => {
    el.desktopContextMenu.classList.add('hidden');
    if (confirm("Reset to default stock FocusAero wallpaper?")) {
      localStorage.setItem('focusaero_wallpaper_preset_v1', 'stock');
      try {
        await resetWallpaperInDB();
        await initWallpaper();
      } catch (e) {
        console.error("Failed to reset wallpaper:", e);
      }
    }
  });

  el.menuOpenApp.addEventListener('click', () => {
    el.desktopContextMenu.classList.add('hidden');
    state.playerWindowState = 'normal';
    updateWindowClasses();
    focusWindow(el.aeroWindow);
  });

  // Handle uploaded background image
  el.wallpaperUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      alert("This image is too large! Please choose an image smaller than 8MB for smooth loading.");
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target.result;
      el.desktop.style.backgroundImage = `url('${dataUrl}')`;
      localStorage.setItem('focusaero_wallpaper_preset_v1', 'stock');
      
      // Update UI active class
      document.querySelectorAll('.wallpaper-preset-card').forEach(c => c.classList.remove('active-preset'));
      el.btnSettingsUpload.classList.add('active-preset');

      try {
        await saveWallpaperToDB(dataUrl);
      } catch (err) {
        console.error("Error saving wallpaper to IndexedDB:", err);
      }
    };
    reader.readAsDataURL(file);
  });
}

// ----------------------------------------------------
// IndexedDB Wallpaper Storage helpers
// ----------------------------------------------------
const DB_NAME = 'FocusAeroDB';
const DB_VERSION = 1;
const STORE_NAME = 'settings';

function getDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = (e) => reject(e.target.error);
  });
}

async function saveWallpaperToDB(dataUrl) {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.put(dataUrl, 'custom_wallpaper');
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function loadWallpaperFromDB() {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const request = store.get('custom_wallpaper');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function resetWallpaperInDB() {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.delete('custom_wallpaper');
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

// ----------------------------------------------------
// HTML5 Fullscreen Handlers
// ----------------------------------------------------
function toggleFullscreen() {
  const container = document.querySelector('.player-container');
  if (!container) return;

  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    if (container.requestFullscreen) {
      container.requestFullscreen();
    } else if (container.webkitRequestFullscreen) {
      container.webkitRequestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
  }
}

function handleFullscreenChange() {
  const container = document.querySelector('.player-container');
  const btn = document.getElementById('btn-fullscreen');
  if (!container || !btn) return;

  const isFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement);
  
  if (isFullscreen) {
    container.classList.add('fullscreen-active');
    btn.title = "Exit Fullscreen";
    btn.querySelector('svg').innerHTML = '<path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>'; // shrink arrows icon
  } else {
    container.classList.remove('fullscreen-active');
    btn.title = "Fullscreen Video Player";
    btn.querySelector('svg').innerHTML = '<path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>'; // expand arrows icon
  }
}

// ----------------------------------------------------
// Drives & File System Initializer
// ----------------------------------------------------
function initDrives() {
  const stored = localStorage.getItem('focusaero_drives_v1');
  if (stored) {
    try {
      state.drives = JSON.parse(stored);
      return;
    } catch (e) {
      console.error("Error parsing stored drives:", e);
    }
  }

  // Seed default drives
  state.drives = [
    {
      id: 'c-drive',
      name: 'Local Disk (C:)',
      isSystem: true,
      totalSpace: 119.0,
      usedSpace: 73.8,
      items: []
    },
    {
      id: 'p-drive',
      name: 'Playlists (P:)',
      isPlaylists: true,
      totalSpace: 10.0,
      usedSpace: 0.0,
      items: []
    },
    {
      id: 'n-drive',
      name: 'Notes (N:)',
      isNotes: true,
      totalSpace: 5.0,
      usedSpace: 0.05,
      items: [
        {
          id: 'welcome-note',
          name: 'Welcome.txt',
          content: `Welcome to FocusAero!\n\nHere you can add notes, document your learning progress, or organize your ideas.\n\nDouble click the folders in Playlists (P:) to load a course playlist into the main player window instantly!\n\nClick "New Document" inside a drive to create a text file, and double click it to open it in Notepad.`
        }
      ]
    }
  ];
  saveDrivesToLocalStorage();
}

function saveDrivesToLocalStorage() {
  localStorage.setItem('focusaero_drives_v1', JSON.stringify(state.drives));
}

// ----------------------------------------------------
// Computer Explorer Render Loop
// ----------------------------------------------------
function renderComputerExplorer() {
  if (!el.computerExplorerContent) return;

  const path = state.computerPath;
  el.computerAddressText.textContent = path.map(p => {
    if (p === 'Computer') return 'Computer';
    const dr = state.drives.find(d => d.id === p);
    return dr ? dr.name : p;
  }).join(' > ');

  // Enable/disable back button
  if (path.length > 1) {
    el.computerNavBack.classList.remove('disabled');
  } else {
    el.computerNavBack.classList.add('disabled');
  }

  // Handle toolbar buttons visibility
  if (path.length === 1) {
    el.btnComputerNewDrive.classList.remove('hidden');
    el.btnComputerNewFile.classList.add('hidden');
  } else {
    el.btnComputerNewDrive.classList.add('hidden');
    
    const currentDriveId = path[1];
    const dr = state.drives.find(d => d.id === currentDriveId);
    if (dr && !dr.isSystem && !dr.isPlaylists) {
      el.btnComputerNewFile.classList.remove('hidden');
    } else {
      el.btnComputerNewFile.classList.add('hidden');
    }
  }

  el.computerExplorerContent.innerHTML = '';

  if (path.length === 1) {
    // Render drives grid
    const sectionTitle = document.createElement('div');
    sectionTitle.className = 'explorer-section-title';
    sectionTitle.textContent = `Hard Disk Drives (${state.drives.length})`;
    el.computerExplorerContent.appendChild(sectionTitle);

    const grid = document.createElement('div');
    grid.className = 'drives-grid';

    state.drives.forEach(drive => {
      const item = document.createElement('div');
      item.className = 'drive-item';
      
      // Calculate used percentage
      if (drive.isPlaylists) {
        drive.usedSpace = Math.min(drive.totalSpace - 0.1, state.importedPlaylists.length * 0.5);
      }
      if (drive.isNotes) {
        drive.usedSpace = Math.min(drive.totalSpace - 0.1, drive.items.length * 0.05 + 0.05);
      }
      
      const pct = (drive.usedSpace / drive.totalSpace) * 100;
      const freeSpace = (drive.totalSpace - drive.usedSpace).toFixed(2);
      
      item.innerHTML = `
        <div class="drive-icon-wrapper">
          <svg viewBox="0 0 48 48">
            <rect x="4" y="14" width="40" height="20" rx="3" fill="#cfd8dc" stroke="#90a4ae" stroke-width="2"/>
            <rect x="10" y="28" width="6" height="3" fill="#455a64"/>
            <circle cx="38" cy="24" r="2" fill="#4caf50"/>
            <path d="M4 16 L44 16 L44 20 L4 20 Z" fill="rgba(255,255,255,0.4)"/>
          </svg>
        </div>
        <div class="drive-info">
          <div class="drive-name">${drive.name}</div>
          <div class="drive-bar-track">
            <div class="drive-bar-fill" style="width: ${pct}%; background: ${pct > 90 ? 'linear-gradient(to bottom, #ff9b8c 0%, #d62c1a 100%)' : 'linear-gradient(to bottom, #7cdbf7 0%, #29a0cc 100%)'}"></div>
          </div>
          <div class="drive-desc">${freeSpace} GB free of ${drive.totalSpace.toFixed(1)} GB</div>
        </div>
      `;

      item.addEventListener('dblclick', () => {
        state.computerPath.push(drive.id);
        renderComputerExplorer();
        saveStateToLocalStorage();
      });

      grid.appendChild(item);
    });

    el.computerExplorerContent.appendChild(grid);

  } else if (path.length === 2) {
    // Inside a drive
    const driveId = path[1];
    const drive = state.drives.find(d => d.id === driveId);
    if (!drive) {
      state.computerPath = ['Computer'];
      renderComputerExplorer();
      saveStateToLocalStorage();
      return;
    }

    const list = document.createElement('div');
    list.className = 'explorer-items-list';

    if (drive.isPlaylists) {
      if (state.importedPlaylists.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.style.padding = '20px';
        emptyMsg.style.color = '#7f8c8d';
        emptyMsg.style.fontStyle = 'italic';
        emptyMsg.style.fontSize = '12px';
        emptyMsg.textContent = 'No playlists imported yet. Use the FocusAero Player window to import playlists.';
        el.computerExplorerContent.appendChild(emptyMsg);
        return;
      }

      state.importedPlaylists.forEach(playlist => {
        const item = document.createElement('div');
        item.className = 'explorer-item-node';
        item.innerHTML = `
          <div class="explorer-item-icon">
            <svg viewBox="0 0 48 48">
              <rect x="4" y="10" width="40" height="28" rx="3" fill="#ffd54f" stroke="#ffb300" stroke-width="1.5"/>
              <path d="M4 10 L16 10 L20 14 L40 14" fill="none" stroke="#ffb300" stroke-width="1.5"/>
              <path d="M6 14 H42 L42 20 L6 20 Z" fill="rgba(255,255,255,0.4)"/>
            </svg>
          </div>
          <div class="explorer-item-name" title="${playlist.title}">${playlist.title}</div>
        `;

        item.addEventListener('dblclick', () => {
          loadPlaylistFromLibrary(playlist.id);
          
          state.playerWindowState = 'normal';
          updateWindowClasses();
          focusWindow(el.aeroWindow);
          
          // Minimize computer window to focus player
          el.computerWindow.classList.add('minimized');
          state.computerWindowState = 'minimized';
          el.taskbarAppComputer.classList.remove('active');
          saveStateToLocalStorage();
        });

        list.appendChild(item);
      });

    } else if (drive.isSystem) {
      const emptyMsg = document.createElement('div');
      emptyMsg.style.padding = '20px';
      emptyMsg.style.color = '#c0392b';
      emptyMsg.style.fontWeight = 'bold';
      emptyMsg.style.fontSize = '12px';
      emptyMsg.textContent = 'This system folder is protected. Access Denied.';
      el.computerExplorerContent.appendChild(emptyMsg);
      return;

    } else {
      if (drive.items.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.style.padding = '20px';
        emptyMsg.style.color = '#7f8c8d';
        emptyMsg.style.fontStyle = 'italic';
        emptyMsg.style.fontSize = '12px';
        emptyMsg.textContent = 'This folder is empty. Click "New Document" to create notes.';
        el.computerExplorerContent.appendChild(emptyMsg);
        return;
      }

      drive.items.forEach(file => {
        const item = document.createElement('div');
        item.className = 'explorer-item-node';
        item.innerHTML = `
          <div class="explorer-item-icon">
            <svg viewBox="0 0 48 48">
              <path d="M10 4H30l10 10V42c0 2.2-1.8 4-4 4H10c-2.2 0-4-1.8-4-4V8c0-2.2 1.8-4 4-4z" fill="#fff" stroke="#fbc02d" stroke-width="2"/>
              <path d="M30 4v10h10z" fill="#ffe082"/>
              <line x1="12" y1="20" x2="36" y2="20" stroke="#fbc02d" stroke-width="1.5"/>
              <line x1="12" y1="26" x2="36" y2="26" stroke="#fbc02d" stroke-width="1.5"/>
              <line x1="12" y1="32" x2="28" y2="32" stroke="#fbc02d" stroke-width="1.5"/>
            </svg>
          </div>
          <div class="explorer-item-name" title="${file.name}">${file.name}</div>
        `;

        item.addEventListener('dblclick', () => {
          openNotepad(file.id, drive.id);
        });

        list.appendChild(item);
      });
    }

    el.computerExplorerContent.appendChild(list);
  }
}

// ----------------------------------------------------
// Computer Explorer Action Buttons
// ----------------------------------------------------
function initComputerActions() {
  // Back button
  el.computerNavBack.addEventListener('click', () => {
    if (state.computerPath.length > 1) {
      state.computerPath.pop();
      renderComputerExplorer();
      saveStateToLocalStorage();
    }
  });

  // Add new drive
  el.btnComputerNewDrive.addEventListener('click', () => {
    const driveName = prompt("Enter new drive name (e.g. Work, Notes):");
    if (!driveName) return;

    // Pick next letter
    const usedLetters = state.drives.map(d => {
      const match = d.name.match(/\(([A-Z]):\)/);
      return match ? match[1] : '';
    });
    
    let letter = '';
    for (let charCode = 68; charCode <= 90; charCode++) {
      const char = String.fromCharCode(charCode);
      if (!usedLetters.includes(char)) {
        letter = char;
        break;
      }
    }
    
    if (!letter) {
      alert("No drive letters available!");
      return;
    }

    const newDrive = {
      id: `drive-${Date.now()}`,
      name: `${driveName} (${letter}:)`,
      totalSpace: 10.0,
      usedSpace: 0.0,
      items: []
    };

    state.drives.push(newDrive);
    saveDrivesToLocalStorage();
    renderComputerExplorer();
  });

  // Add new note file
  el.btnComputerNewFile.addEventListener('click', () => {
    if (state.computerPath.length < 2) return;
    const driveId = state.computerPath[1];
    const drive = state.drives.find(d => d.id === driveId);
    if (!drive || drive.isSystem || drive.isPlaylists) return;

    let fileName = prompt("Enter text file name (e.g. homework.txt):", "Untitled.txt");
    if (!fileName) return;

    if (!fileName.endsWith('.txt')) {
      fileName += '.txt';
    }

    if (drive.items.some(f => f.name.toLowerCase() === fileName.toLowerCase())) {
      alert("A file with that name already exists!");
      return;
    }

    const newFile = {
      id: `file-${Date.now()}`,
      name: fileName,
      content: ''
    };

    drive.items.push(newFile);
    saveDrivesToLocalStorage();
    renderComputerExplorer();
    
    // Auto-open in notepad
    openNotepad(newFile.id, drive.id);
  });
}

// ----------------------------------------------------
// Notepad Application Logic
// ----------------------------------------------------
function openNotepad(fileId, driveId) {
  const drive = state.drives.find(d => d.id === driveId);
  if (!drive) return;

  const file = drive.items.find(f => f.id === fileId);
  if (!file) return;

  state.activeNoteId = fileId;
  state.activeNoteDriveId = driveId;

  el.notepadTextContent.value = file.content;
  el.notepadWindowTitle.textContent = `Notepad - ${file.name}`;
  el.notepadStatusMsg.textContent = '';

  state.notepadWindowState = 'normal';
  updateWindowClasses();
  focusWindow(el.notepadWindow);
  saveStateToLocalStorage();
}

function initNotepadControls() {
  el.btnNotepadCancel.addEventListener('click', () => {
    closeNotepadWindow();
  });

  el.btnNotepadSave.addEventListener('click', () => {
    if (!state.activeNoteId || !state.activeNoteDriveId) return;

    const drive = state.drives.find(d => d.id === state.activeNoteDriveId);
    if (!drive) return;

    const file = drive.items.find(f => f.id === state.activeNoteId);
    if (!file) return;

    file.content = el.notepadTextContent.value;
    saveDrivesToLocalStorage();
    
    const now = new Date();
    const timeStr = now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', second: '2-digit' });
    el.notepadStatusMsg.textContent = `Saved successfully at ${timeStr}`;
    el.notepadStatusMsg.style.color = '#27ae60';
  });
}

function closeNotepadWindow() {
  state.notepadWindowState = 'closed';
  updateWindowClasses();
  state.activeNoteId = null;
  state.activeNoteDriveId = null;
  saveStateToLocalStorage();
}

// ----------------------------------------------------
// Taskbar Tray Volume Controls
// ----------------------------------------------------
function initTrayVolumeControls() {
  if (!el.trayVolumeBtn || !el.trayVolumeSlider || !el.trayVolumeMuteBtn) return;

  // Toggle Popup
  el.trayVolumeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    el.trayVolumePopup.classList.toggle('hidden');
    
    // Close desktop context menu if open
    if (el.desktopContextMenu) el.desktopContextMenu.classList.add('hidden');
  });

  // Close popup clicking elsewhere
  document.addEventListener('click', (e) => {
    if (el.trayVolumePopup && !e.target.closest('#tray-volume-popup') && !e.target.closest('#tray-volume-btn')) {
      el.trayVolumePopup.classList.add('hidden');
    }
  });

  // Handle Slider adjustment
  el.trayVolumeSlider.addEventListener('input', (e) => {
    state.volume = parseInt(e.target.value);
    state.isMuted = state.volume === 0;

    if (ytPlayer && typeof ytPlayer.setVolume === 'function') {
      ytPlayer.setVolume(state.volume);
      if (state.isMuted) {
        ytPlayer.mute();
      } else {
        ytPlayer.unMute();
      }
    }
    updateVolumeUI();
    saveStateToLocalStorage();
  });

  // Handle Mute Button inside Popup click
  el.trayVolumeMuteBtn.addEventListener('click', () => {
    state.isMuted = !state.isMuted;

    if (ytPlayer && typeof ytPlayer.mute === 'function') {
      if (state.isMuted) {
        ytPlayer.mute();
      } else {
        ytPlayer.unMute();
      }
    }
    updateVolumeUI();
    saveStateToLocalStorage();
  });

  // Initial Sync
  updateVolumeUI();
}

// ----------------------------------------------------
// Pomodoro Timer Logic
// ----------------------------------------------------
let pomoInterval = null;

function initPomodoroTimer() {
  if (!el.btnPomoWork) return;

  // Mode Selection
  el.btnPomoWork.addEventListener('click', () => setPomodoroMode('focus'));
  el.btnPomoShort.addEventListener('click', () => setPomodoroMode('short'));
  el.btnPomoLong.addEventListener('click', () => setPomodoroMode('long'));

  // Start / Pause
  el.btnPomoStart.addEventListener('click', togglePomodoro);

  // Reset
  el.btnPomoReset.addEventListener('click', resetPomodoro);

  // Initialize from loaded state
  const savedTimeLeft = state.pomoTimeLeft;
  setPomodoroMode(state.pomoMode || 'focus');
  if (savedTimeLeft !== undefined) {
    state.pomoTimeLeft = savedTimeLeft;
  }
  updatePomodoroUI();
}

function setPomodoroMode(mode) {
  pausePomodoro();
  state.pomoMode = mode;
  if (mode === 'focus') {
    state.pomoDuration = 25 * 60;
    el.btnPomoWork.classList.add('active-mode');
    el.btnPomoShort.classList.remove('active-mode');
    el.btnPomoLong.classList.remove('active-mode');
    el.pomoTimerLabel.textContent = 'FOCUS TIME';
  } else if (mode === 'short') {
    state.pomoDuration = 5 * 60;
    el.btnPomoWork.classList.remove('active-mode');
    el.btnPomoShort.classList.add('active-mode');
    el.btnPomoLong.classList.remove('active-mode');
    el.pomoTimerLabel.textContent = 'SHORT BREAK';
  } else if (mode === 'long') {
    state.pomoDuration = 15 * 60;
    el.btnPomoWork.classList.remove('active-mode');
    el.btnPomoShort.classList.remove('active-mode');
    el.btnPomoLong.classList.add('active-mode');
    el.pomoTimerLabel.textContent = 'LONG BREAK';
  }
  state.pomoTimeLeft = state.pomoDuration;
  updatePomodoroUI();
  saveStateToLocalStorage();
}

function updatePomodoroUI() {
  const m = Math.floor(state.pomoTimeLeft / 60);
  const s = state.pomoTimeLeft % 60;
  el.pomoTimerDisplay.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  
  // Update progress bar
  const pct = (state.pomoTimeLeft / state.pomoDuration) * 100;
  el.pomoProgressFill.style.width = `${pct}%`;
  
  if (state.pomoIsRunning) {
    el.btnPomoStart.textContent = 'Pause';
    el.btnPomoStart.classList.remove('green');
    el.pomoProgressFill.classList.add('playing');
  } else {
    el.btnPomoStart.textContent = 'Start';
    el.btnPomoStart.classList.add('green');
    el.pomoProgressFill.classList.remove('playing');
  }
}

function togglePomodoro() {
  if (state.pomoIsRunning) {
    pausePomodoro();
  } else {
    startPomodoro();
  }
}

function startPomodoro() {
  if (state.pomoIsRunning) return;
  state.pomoIsRunning = true;
  updatePomodoroUI();
  
  pomoInterval = setInterval(() => {
    if (state.pomoTimeLeft > 0) {
      state.pomoTimeLeft--;
      updatePomodoroUI();
    } else {
      // Timer finished!
      playNotificationSound();
      pausePomodoro();
      
      // Auto cycle modes or notify
      if (state.pomoMode === 'focus') {
        alert("Focus session completed! Time for a break.");
        setPomodoroMode('short');
      } else {
        alert("Break completed! Ready to focus?");
        setPomodoroMode('focus');
      }
    }
  }, 1000);
  saveStateToLocalStorage();
}

function pausePomodoro() {
  if (!state.pomoIsRunning) return;
  state.pomoIsRunning = false;
  if (pomoInterval) {
    clearInterval(pomoInterval);
    pomoInterval = null;
  }
  updatePomodoroUI();
  saveStateToLocalStorage();
}

function resetPomodoro() {
  pausePomodoro();
  state.pomoTimeLeft = state.pomoDuration;
  updatePomodoroUI();
  saveStateToLocalStorage();
}

function playNotificationSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.15); // E5
    
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  } catch (e) {
    console.error("Audio beep failed:", e);
  }
}
