/**
 * ਬੋਲ - Punjabi Text-to-Speech (TTS) Engine
 * Direct Google Cloud Text-to-Speech API integration with Gurmukhi Chunking
 */

// --- Sample Punjabi Presets ---
const PUNJABI_SAMPLES = {
  greeting: `ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ ਜੀ! ਬੋਲ ਪੰਜਾਬੀ ਟੈਕਸਟ ਟੂ ਸਪੀਚ ਐਪ ਵਿੱਚ ਤੁਹਾਡਾ ਨਿੱਘਾ ਸਵਾਗਤ ਹੈ। ਇਹ ਐਪਲੀਕੇਸ਼ਨ ਤੁਹਾਡੇ ਪੰਜਾਬੀ ਗੁਰਮੁਖੀ ਟੈਕਸਟ ਨੂੰ ਬਹੁਤ ਹੀ ਸਾਫ਼ ਅਤੇ ਕੁਦਰਤੀ ਆਵਾਜ਼ ਵਿੱਚ ਬਦਲ ਸਕਦੀ ਹੈ।`,
  story: `ਇੱਕ ਵਾਰ ਦੀ ਗੱਲ ਹੈ, ਇੱਕ ਪਿੰਡ ਵਿੱਚ ਇੱਕ ਬਹੁਤ ਹੀ ਸਿਆਣਾ ਬਜ਼ੁਰਗ ਰਹਿੰਦਾ ਸੀ। ਪਿੰਡ ਦੇ ਸਾਰੇ ਲੋਕ ਆਪਣੀਆਂ ਮੁਸ਼ਕਿਲਾਂ ਲੈ ਕੇ ਉਸ ਕੋਲ ਆਉਂਦੇ ਸਨ। ਉਹ ਹਮੇਸ਼ਾ ਮੁਸਕਰਾ ਕੇ ਸਾਰਿਆਂ ਨੂੰ ਇੱਕੋ ਸਲਾਹ ਦਿੰਦਾ ਸੀ: "ਮਿਹਨਤ ਅਤੇ ਸਬਰ ਨਾਲ ਹਰ ਮੁਸ਼ਕਿਲ ਦਾ ਹੱਲ ਨਿਕਲ ਆਉਂਦਾ ਹੈ।" ਉਸ ਦੀ ਇਹ ਮਿੱਠੀ ਬੋਲੀ ਸਾਰਿਆਂ ਦੇ ਦਿਲਾਂ ਨੂੰ ਮੋਹ ਲੈਂਦੀ ਸੀ।`,
  news: `ਅੱਜ ਦੀਆਂ ਮੁੱਖ ਖ਼ਬਰਾਂ: ਪੰਜਾਬ ਵਿੱਚ ਨਵੀਂ ਖੇਤੀਬਾੜੀ ਅਤੇ ਤਕਨਾਲੋਜੀ ਨੀਤੀ ਦਾ ਐਲਾਨ ਕੀਤਾ ਗਿਆ ਹੈ। ਇਸ ਨਾਲ ਨੌਜਵਾਨਾਂ ਨੂੰ ਡਿਜੀਟਲ ਹੁਨਰ ਸਿੱਖਣ ਦੇ ਨਵੇਂ ਮੌਕੇ ਮਿਲਣਗੇ। ਮੌਸਮ ਵਿਭਾਗ ਅਨੁਸਾਰ ਅਗਲੇ ਦੋ ਦਿਨਾਂ ਵਿੱਚ ਮਾਲਵਾ ਅਤੇ ਮਾਝਾ ਖੇਤਰਾਂ ਵਿੱਚ ਹਲਕੀ ਬਾਰਿਸ਼ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।`,
  long: `ਪੰਜਾਬ ਦੀ ਧਰਤੀ ਪੰਜ ਦਰਿਆਵਾਂ, ਅਮੀਰ ਵਿਰਸੇ ਅਤੇ ਮਹਾਨ ਸੱਭਿਆਚਾਰ ਦੀ ਧਰਤੀ ਹੈ। ਗੁਰੂਆਂ, ਪੀਰਾਂ ਅਤੇ ਫ਼ਕੀਰਾਂ ਦੀ ਇਸ ਪਵਿੱਤਰ ਧਰਤੀ ਨੇ ਦੁਨੀਆ ਨੂੰ ਪਿਆਰ, ਸਾਂਝੀਵਾਲਤਾ ਅਤੇ ਸੇਵਾ ਦਾ ਸੁਨੇਹਾ ਦਿੱਤਾ ਹੈ।

ਪੰਜਾਬੀ ਬੋਲੀ ਦੀ ਮਿਠਾਸ ਅਤੇ ਗੁਰਮੁਖੀ ਲਿਪੀ ਦੀ ਖੂਬਸੂਰਤੀ ਹਰ ਕਿਸੇ ਦੇ ਮਨ ਨੂੰ ਛੂਹ ਲੈਂਦੀ ਹੈ। ਜਦੋਂ ਅਸੀਂ ਪੰਜਾਬੀ ਸਾਹਿਤ, ਲੋਕ-ਗੀਤਾਂ ਅਤੇ ਵਾਰਾਂ ਨੂੰ ਸੁਣਦੇ ਹਾਂ, ਤਾਂ ਮਨ ਵਿੱਚ ਇੱਕ ਵੱਖਰਾ ਹੀ ਜੋਸ਼ ਅਤੇ ਸਕੂਨ ਪੈਦਾ ਹੁੰਦਾ ਹੈ।

ਅਜੋਕੇ ਡਿਜੀਟਲ ਯੁੱਗ ਵਿੱਚ ਮਾਂ-ਬੋਲੀ ਪੰਜਾਬੀ ਨੂੰ ਆਧੁਨਿਕ ਤਕਨਾਲੋਜੀ ਨਾਲ ਜੋੜਨਾ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ। ਆਰਟੀਫੀਸ਼ੀਅਲ ਇੰਟੈਲੀਜੈਂਸ ਅਤੇ ਟੈਕਸਟ-ਟੂ-ਸਪੀਚ ਦੀ ਮਦਦ ਨਾਲ ਹੁਣ ਅਸੀਂ ਲਿਖਤੀ ਪੰਜਾਬੀ ਨੂੰ ਕੁਦਰਤੀ ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣ ਸਕਦੇ ਹਾਂ, ਜਿਸ ਨਾਲ ਪੜ੍ਹਨ-ਸੁਣਨ ਦੀ ਸਹੂਲਤ ਹੋਰ ਵੀ ਆਸਾਨ ਹੋ ਜਾਂਦੀ ਹੈ।`
};

// --- Storage Keys ---
const STORAGE_KEYS = {
  API_KEY: 'bol_punjabi_tts_api_key',
  LAST_VOICE: 'bol_punjabi_last_voice',
  LAST_RATE: 'bol_punjabi_last_rate',
  LAST_PITCH: 'bol_punjabi_last_pitch',
  LAST_CHUNK_SIZE: 'bol_punjabi_last_chunk_size'
};

// --- Application State ---
const state = {
  apiKey: localStorage.getItem(STORAGE_KEYS.API_KEY) || '',
  chunks: [],
  isSynthesizing: false,
  currentlyPlayingIndex: -1,
  activeAudioElements: []
};

// --- DOM Elements ---
const DOM = {
  // Header & Modal
  apiKeyStatusBadge: document.getElementById('apiKeyStatusBadge'),
  openSettingsBtn: document.getElementById('openSettingsBtn'),
  settingsModal: document.getElementById('settingsModal'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  apiKeyInput: document.getElementById('apiKeyInput'),
  toggleKeyVisibilityBtn: document.getElementById('toggleKeyVisibilityBtn'),
  testApiKeyBtn: document.getElementById('testApiKeyBtn'),
  saveApiKeyBtn: document.getElementById('saveApiKeyBtn'),
  clearKeyBtn: document.getElementById('clearKeyBtn'),
  keyTestFeedback: document.getElementById('keyTestFeedback'),

  // Editor & Controls
  punjabiTextInput: document.getElementById('punjabiTextInput'),
  sampleTextSelect: document.getElementById('sampleTextSelect'),
  trySampleQuickBtn: document.getElementById('trySampleQuickBtn'),
  pasteBtn: document.getElementById('pasteBtn'),
  clearBtn: document.getElementById('clearBtn'),
  charCount: document.getElementById('charCount'),
  wordCount: document.getElementById('wordCount'),
  chunkCount: document.getElementById('chunkCount'),
  costEstimate: document.getElementById('costEstimate'),

  // Voice Settings
  voiceSelect: document.getElementById('voiceSelect'),
  speakingRateSlider: document.getElementById('speakingRateSlider'),
  speakingRateVal: document.getElementById('speakingRateVal'),
  pitchSlider: document.getElementById('pitchSlider'),
  pitchVal: document.getElementById('pitchVal'),
  chunkSizeInput: document.getElementById('chunkSizeInput'),
  chunkSizeVal: document.getElementById('chunkSizeVal'),

  // Synthesis & Output
  synthesizeBtn: document.getElementById('synthesizeBtn'),
  synthesizeBtnText: document.getElementById('synthesizeBtnText'),
  conversionProgressBar: document.getElementById('conversionProgressBar'),
  progressStatusText: document.getElementById('progressStatusText'),
  progressPercentage: document.getElementById('progressPercentage'),
  progressFill: document.getElementById('progressFill'),
  emptyState: document.getElementById('emptyState'),
  audioPartsList: document.getElementById('audioPartsList'),
  batchActionsBar: document.getElementById('batchActionsBar'),
  playAllBtn: document.getElementById('playAllBtn'),
  downloadMergedBtn: document.getElementById('downloadMergedBtn'),
  outputSubtext: document.getElementById('outputSubtext'),
  toastContainer: document.getElementById('toastContainer')
};

// --- Toast Notification Helper ---
function showToast(message, type = 'info', duration = 3500) {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-message">${message}</span>
  `;
  DOM.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// --- Text Chunking Logic ---
/**
 * Splits Punjabi Gurmukhi text into natural sentences and groups them
 * into chunks that do not exceed maxChars.
 */
function splitPunjabiTextIntoChunks(text, maxChars = 1500) {
  if (!text || !text.trim()) return [];

  // Punctuation delimiter regex matching Punjabi danda (।), double danda (॥), period, newline, ?, !
  // Captures delimiters to preserve natural flow
  const rawSentences = text
    .split(/([।॥\n\.\?\!]+)/)
    .reduce((acc, curr, idx, arr) => {
      if (idx % 2 === 0) {
        const punctuation = arr[idx + 1] || '';
        const fullSentence = (curr + punctuation).trim();
        if (fullSentence) acc.push(fullSentence);
      }
      return acc;
    }, []);

  const chunks = [];
  let currentChunk = '';

  for (const sentence of rawSentences) {
    // If a single sentence is longer than maxChars, split by words
    if (sentence.length > maxChars) {
      if (currentChunk.trim()) {
        chunks.push(currentChunk.trim());
        currentChunk = '';
      }
      const words = sentence.split(/\s+/);
      let tempWordChunk = '';
      for (const word of words) {
        if ((tempWordChunk + ' ' + word).trim().length <= maxChars) {
          tempWordChunk = (tempWordChunk + ' ' + word).trim();
        } else {
          if (tempWordChunk) chunks.push(tempWordChunk);
          tempWordChunk = word;
        }
      }
      if (tempWordChunk) currentChunk = tempWordChunk;
      continue;
    }

    if ((currentChunk + ' ' + sentence).trim().length <= maxChars) {
      currentChunk = (currentChunk + ' ' + sentence).trim();
    } else {
      if (currentChunk.trim()) chunks.push(currentChunk.trim());
      currentChunk = sentence;
    }
  }

  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }

  return chunks;
}

// --- Metrics & Cost Calculator ---
function updateTextMetrics() {
  const text = DOM.punjabiTextInput.value;
  const charLen = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chunkSize = parseInt(DOM.chunkSizeInput.value, 10) || 1500;
  
  const estimatedChunks = text.trim() ? splitPunjabiTextIntoChunks(text, chunkSize).length : 0;

  DOM.charCount.textContent = charLen.toLocaleString();
  DOM.wordCount.textContent = words.toLocaleString();
  DOM.chunkCount.textContent = estimatedChunks;

  // Google Cloud TTS Pricing:
  // WaveNet/Neural2: $16.00 per 1M characters (1st 1M free every month)
  // Standard: $4.00 per 1M characters (1st 4M free every month)
  const selectedVoice = DOM.voiceSelect.value;
  const isStandard = selectedVoice.includes('Standard');
  const pricePerChar = isStandard ? 0.000004 : 0.000016;
  const estCost = charLen * pricePerChar;

  DOM.costEstimate.textContent = `$${estCost.toFixed(4)}`;
}

// --- Google Cloud API Service ---
const GoogleTTS = {
  /**
   * Validate key by testing actual synthesis with a minimal word
   */
  async testApiKey(apiKey) {
    if (!apiKey) throw new Error('API key is empty.');

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;
    const payload = {
      input: { text: "ਸਤਿ" },
      voice: {
        languageCode: "pa-IN",
        name: "pa-IN-Wavenet-A",
        ssmlGender: "FEMALE"
      },
      audioConfig: {
        audioEncoding: "MP3"
      }
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
      const msg = data.error?.message || 'Failed to authenticate with Google Cloud TTS API.';
      throw new Error(msg);
    }
    return data;
  },

  /**
   * Synthesize text chunk to MP3 base64
   */
  async synthesizeChunk(text, voiceName, gender, rate, pitch, apiKey) {
    if (!apiKey) throw new Error('Google Cloud API Key is required. Please set it in Settings.');

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`;
    const payload = {
      input: { text: text },
      voice: {
        languageCode: 'pa-IN',
        name: voiceName,
        ssmlGender: gender
      },
      audioConfig: {
        audioEncoding: 'MP3',
        speakingRate: parseFloat(rate),
        pitch: parseFloat(pitch)
      }
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || `Google TTS error (${response.status})`);
    }

    if (!data.audioContent) {
      throw new Error('Google API returned empty audio response.');
    }

    return data.audioContent; // Base64 string
  }
};

// --- Base64 & Blob Utilities ---
function base64ToBlob(base64, mimeType = 'audio/mp3') {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mimeType });
}

function formatDuration(seconds) {
  if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// --- Security & Sanitation Helper ---
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// --- Audio Playback & Card Management ---
function renderAudioParts(chunksData) {
  DOM.audioPartsList.innerHTML = '';
  state.activeAudioElements = [];

  if (chunksData.length === 0) {
    DOM.emptyState.style.display = 'flex';
    DOM.audioPartsList.style.display = 'none';
    DOM.batchActionsBar.style.display = 'none';
    DOM.outputSubtext.textContent = 'No audio generated';
    return;
  }

  DOM.emptyState.style.display = 'none';
  DOM.audioPartsList.style.display = 'flex';
  DOM.batchActionsBar.style.display = 'flex';
  DOM.outputSubtext.textContent = `${chunksData.length} ${chunksData.length === 1 ? 'part' : 'parts'} generated`;

  chunksData.forEach((item, index) => {
    const partCard = document.createElement('div');
    partCard.className = 'part-card';
    partCard.id = `partCard_${index}`;

    const partNum = index + 1;
    const blobUrl = item.audioUrl;
    const safeText = escapeHtml(item.text);

    partCard.innerHTML = `
      <div class="part-header">
        <div class="part-badge-group">
          <span class="part-num-badge">Part ${partNum}</span>
          <span class="part-chars-badge">${item.text.length} characters</span>
        </div>
        <div class="part-actions">
          <button class="btn btn-secondary btn-xs resynthesize-part-btn" data-index="${index}" title="Re-synthesize this part only">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 4 23 10 17 10"></polyline>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
            </svg>
            Re-run
          </button>
          <a class="btn btn-primary btn-xs download-part-btn" href="${blobUrl}" download="bol-punjabi-part${partNum}.mp3" title="Download MP3">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download MP3
          </a>
        </div>
      </div>

      <div class="part-text-preview" title="${safeText}">
        ${safeText}
      </div>

      <!-- Minimal Audio Player -->
      <div class="custom-audio-player">
        <button class="player-play-btn" id="playBtn_${index}" data-index="${index}" title="Play / Pause">
          <svg class="icon-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
          <svg class="icon-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="display: none;">
            <rect x="6" y="4" width="4" height="16"></rect>
            <rect x="14" y="4" width="4" height="16"></rect>
          </svg>
        </button>

        <div class="player-timeline-wrap">
          <input type="range" class="player-scrubber" id="scrubber_${index}" min="0" max="100" value="0" step="0.1">
          <div class="player-times">
            <span id="currentTime_${index}">0:00</span>
            <span id="totalDuration_${index}">--:--</span>
          </div>
        </div>

        <audio id="audioElement_${index}" src="${blobUrl}" preload="metadata"></audio>
      </div>
    `;

    DOM.audioPartsList.appendChild(partCard);

    // Audio Event Bindings
    const audio = partCard.querySelector(`#audioElement_${index}`);
    const playBtn = partCard.querySelector(`#playBtn_${index}`);
    const scrubber = partCard.querySelector(`#scrubber_${index}`);
    const currentTimeEl = partCard.querySelector(`#currentTime_${index}`);
    const totalDurationEl = partCard.querySelector(`#totalDuration_${index}`);
    const iconPlay = playBtn.querySelector('.icon-play');
    const iconPause = playBtn.querySelector('.icon-pause');

    state.activeAudioElements.push(audio);

    audio.addEventListener('loadedmetadata', () => {
      totalDurationEl.textContent = formatDuration(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        scrubber.value = progress;
        currentTimeEl.textContent = formatDuration(audio.currentTime);
      }
    });

    audio.addEventListener('ended', () => {
      iconPlay.style.display = 'block';
      iconPause.style.display = 'none';
      partCard.classList.remove('active-playing');
      scrubber.value = 0;
      currentTimeEl.textContent = '0:00';

      // If "Play All" was active, continue to next part
      if (state.currentlyPlayingIndex === index) {
        const nextIndex = index + 1;
        if (nextIndex < state.activeAudioElements.length) {
          playAudioPart(nextIndex);
        } else {
          state.currentlyPlayingIndex = -1;
          DOM.playAllBtn.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            <span>Play All</span>
          `;
        }
      }
    });

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        // Pause any other playing audio
        pauseAllAudios();
        audio.play();
        iconPlay.style.display = 'none';
        iconPause.style.display = 'block';
        partCard.classList.add('active-playing');
        state.currentlyPlayingIndex = index;
      } else {
        audio.pause();
        iconPlay.style.display = 'block';
        iconPause.style.display = 'none';
        partCard.classList.remove('active-playing');
        state.currentlyPlayingIndex = -1;
      }
    });

    scrubber.addEventListener('input', () => {
      if (audio.duration) {
        audio.currentTime = (scrubber.value / 100) * audio.duration;
      }
    });

    // Re-synthesize Single Part Button
    const resynthBtn = partCard.querySelector('.resynthesize-part-btn');
    resynthBtn.addEventListener('click', async () => {
      await resynthesizeSinglePart(index);
    });
  });
}

function pauseAllAudios() {
  state.activeAudioElements.forEach((audio, idx) => {
    if (!audio.paused) {
      audio.pause();
      const card = document.getElementById(`partCard_${idx}`);
      if (card) {
        card.classList.remove('active-playing');
        const playBtn = card.querySelector(`#playBtn_${idx}`);
        if (playBtn) {
          playBtn.querySelector('.icon-play').style.display = 'block';
          playBtn.querySelector('.icon-pause').style.display = 'none';
        }
      }
    }
  });
}

function playAudioPart(index) {
  pauseAllAudios();
  const audio = state.activeAudioElements[index];
  const card = document.getElementById(`partCard_${index}`);
  if (audio && card) {
    audio.play();
    card.classList.add('active-playing');
    const playBtn = card.querySelector(`#playBtn_${index}`);
    if (playBtn) {
      playBtn.querySelector('.icon-play').style.display = 'none';
      playBtn.querySelector('.icon-pause').style.display = 'block';
    }
    state.currentlyPlayingIndex = index;
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// --- Single Part Re-synthesis ---
async function resynthesizeSinglePart(index) {
  if (!state.apiKey) {
    openSettings();
    showToast('Please enter your Google Cloud API key first.', 'error');
    return;
  }

  const part = state.chunks[index];
  if (!part) return;

  const resynthBtn = document.querySelector(`.resynthesize-part-btn[data-index="${index}"]`);
  if (resynthBtn) {
    resynthBtn.disabled = true;
    resynthBtn.innerHTML = `Running...`;
  }

  try {
    const selectedVoiceOption = DOM.voiceSelect.options[DOM.voiceSelect.selectedIndex];
    const voiceName = DOM.voiceSelect.value;
    const gender = selectedVoiceOption.getAttribute('data-gender') || 'FEMALE';
    const rate = DOM.speakingRateSlider.value;
    const pitch = DOM.pitchSlider.value;

    const base64Audio = await GoogleTTS.synthesizeChunk(part.text, voiceName, gender, rate, pitch, state.apiKey);
    const blob = base64ToBlob(base64Audio, 'audio/mp3');
    const blobUrl = URL.createObjectURL(blob);

    // Update state
    state.chunks[index].audioBlob = blob;
    state.chunks[index].audioUrl = blobUrl;
    state.chunks[index].base64 = base64Audio;

    renderAudioParts(state.chunks);
    showToast(`Part ${index + 1} audio updated successfully!`, 'success');
  } catch (err) {
    console.error(err);
    showToast(`Error updating Part ${index + 1}: ${err.message}`, 'error', 5000);
  } finally {
    if (resynthBtn) {
      resynthBtn.disabled = false;
    }
  }
}

// --- Full Synthesis Workflow ---
async function handleSynthesize() {
  const text = DOM.punjabiTextInput.value.trim();
  if (!text) {
    showToast('ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਪੰਜਾਬੀ ਟੈਕਸਟ ਦਰਜ ਕਰੋ (Please enter Punjabi text first).', 'error');
    DOM.punjabiTextInput.focus();
    return;
  }

  if (!state.apiKey) {
    openSettings();
    showToast('Google Cloud API Key is required to convert speech.', 'error');
    return;
  }

  const chunkSize = parseInt(DOM.chunkSizeInput.value, 10) || 1500;
  const chunkTexts = splitPunjabiTextIntoChunks(text, chunkSize);

  if (chunkTexts.length === 0) {
    showToast('No valid Punjabi text found to process.', 'error');
    return;
  }

  state.isSynthesizing = true;
  DOM.synthesizeBtn.disabled = true;
  DOM.synthesizeBtnText.textContent = 'ਆਵਾਜ਼ ਤਿਆਰ ਹੋ ਰਹੀ ਹੈ (Converting...)';
  DOM.conversionProgressBar.style.display = 'flex';
  DOM.progressFill.style.width = '0%';
  DOM.progressPercentage.textContent = '0%';
  DOM.progressStatusText.textContent = `Starting conversion (0 / ${chunkTexts.length})...`;

  pauseAllAudios();
  state.chunks = [];

  const selectedVoiceOption = DOM.voiceSelect.options[DOM.voiceSelect.selectedIndex];
  const voiceName = DOM.voiceSelect.value;
  const gender = selectedVoiceOption.getAttribute('data-gender') || 'FEMALE';
  const rate = DOM.speakingRateSlider.value;
  const pitch = DOM.pitchSlider.value;

  try {
    for (let i = 0; i < chunkTexts.length; i++) {
      const chunkText = chunkTexts[i];
      const partNum = i + 1;
      
      DOM.progressStatusText.textContent = `ਕੰਵਰਟ ਹੋ ਰਿਹਾ ਹੈ: ਭਾਗ ${partNum} / ${chunkTexts.length}...`;
      const currentPct = Math.round((i / chunkTexts.length) * 100);
      DOM.progressFill.style.width = `${currentPct}%`;
      DOM.progressPercentage.textContent = `${currentPct}%`;

      const base64Audio = await GoogleTTS.synthesizeChunk(chunkText, voiceName, gender, rate, pitch, state.apiKey);
      const blob = base64ToBlob(base64Audio, 'audio/mp3');
      const blobUrl = URL.createObjectURL(blob);

      state.chunks.push({
        partNumber: partNum,
        text: chunkText,
        audioBlob: blob,
        audioUrl: blobUrl,
        base64: base64Audio
      });
    }

    DOM.progressFill.style.width = '100%';
    DOM.progressPercentage.textContent = '100%';
    DOM.progressStatusText.textContent = `ਸਾਰਾ ਆਡੀਓ ਤਿਆਰ ਹੈ (${chunkTexts.length} ਭਾਗ)!`;

    renderAudioParts(state.chunks);
    showToast(`ਸਫਲਤਾਪੂਰਵਕ ${state.chunks.length} ਭਾਗ ਤਿਆਰ ਹੋ ਗਏ (Audio generated successfully)!`, 'success');
  } catch (error) {
    console.error('Synthesis failed:', error);
    showToast(`Error: ${error.message}`, 'error', 6000);
  } finally {
    state.isSynthesizing = false;
    DOM.synthesizeBtn.disabled = false;
    DOM.synthesizeBtnText.textContent = 'ਆਵਾਜ਼ ਬਣਾਓ (Convert to Speech)';
    setTimeout(() => {
      if (!state.isSynthesizing) {
        DOM.conversionProgressBar.style.display = 'none';
      }
    }, 2000);
  }
}

// --- Merged MP3 Download ---
function handleDownloadMerged() {
  if (state.chunks.length === 0) return;

  const blobs = state.chunks.map(c => c.audioBlob);
  const mergedBlob = new Blob(blobs, { type: 'audio/mp3' });
  const mergedUrl = URL.createObjectURL(mergedBlob);

  const a = document.createElement('a');
  a.href = mergedUrl;
  a.download = `bol-punjabi-full-speech.mp3`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(mergedUrl);

  showToast('Combined Punjabi MP3 downloaded!', 'success');
}

// --- Sequential Play All ---
function handlePlayAll() {
  if (state.chunks.length === 0) return;

  if (state.currentlyPlayingIndex >= 0) {
    // Already playing, stop it
    pauseAllAudios();
    state.currentlyPlayingIndex = -1;
    DOM.playAllBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
      <span>Play All</span>
    `;
  } else {
    DOM.playAllBtn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <rect x="6" y="4" width="4" height="16"></rect>
        <rect x="14" y="4" width="4" height="16"></rect>
      </svg>
      <span>Stop All</span>
    `;
    playAudioPart(0);
  }
}

// --- API Key Modal & Settings Management ---
function updateApiKeyStatusUI() {
  if (state.apiKey && state.apiKey.trim()) {
    DOM.apiKeyStatusBadge.className = 'api-status-badge configured';
    DOM.apiKeyStatusBadge.querySelector('.status-text').textContent = 'API Key Configured';
  } else {
    DOM.apiKeyStatusBadge.className = 'api-status-badge unconfigured';
    DOM.apiKeyStatusBadge.querySelector('.status-text').textContent = 'No API Key';
  }
}

function openSettings() {
  DOM.apiKeyInput.value = state.apiKey;
  DOM.keyTestFeedback.style.display = 'none';
  DOM.settingsModal.style.display = 'flex';
}

function closeSettings() {
  DOM.settingsModal.style.display = 'none';
}

async function handleTestApiKey() {
  const keyToTest = DOM.apiKeyInput.value.trim();
  if (!keyToTest) {
    DOM.keyTestFeedback.className = 'key-test-feedback error';
    DOM.keyTestFeedback.textContent = 'Please enter an API Key to test.';
    DOM.keyTestFeedback.style.display = 'block';
    return;
  }

  DOM.testApiKeyBtn.disabled = true;
  DOM.testApiKeyBtn.textContent = 'Testing...';
  DOM.keyTestFeedback.style.display = 'none';

  try {
    const result = await GoogleTTS.testApiKey(keyToTest);
    DOM.keyTestFeedback.className = 'key-test-feedback success';
    DOM.keyTestFeedback.innerHTML = `✓ <strong>API Key is working!</strong> Successfully verified with Google Cloud Punjabi TTS.`;
    DOM.keyTestFeedback.style.display = 'block';
  } catch (err) {
    DOM.keyTestFeedback.className = 'key-test-feedback error';
    let extraTip = '';
    if (err.message.includes('blocked') || err.message.includes('TextToSpeech')) {
      extraTip = `<br><br><strong>Fix:</strong> In Google Cloud Console:
        <br>1. Go to <strong>APIs & Services &gt; Enabled APIs</strong> and ensure <strong>"Cloud Text-to-Speech API"</strong> is Enabled.
        <br>2. Go to <strong>APIs & Services &gt; Credentials</strong>, edit this API Key, and under <strong>API restrictions</strong> choose <em>"Don't restrict key"</em> (or explicitly allow <em>"Cloud Text-to-Speech API"</em>).`;
    }
    DOM.keyTestFeedback.innerHTML = `✗ <strong>Connection failed:</strong> ${err.message}${extraTip}`;
    DOM.keyTestFeedback.style.display = 'block';
  } finally {
    DOM.testApiKeyBtn.disabled = false;
    DOM.testApiKeyBtn.textContent = 'Test Connection';
  }
}

function handleSaveApiKey() {
  const newKey = DOM.apiKeyInput.value.trim();
  if (!newKey) {
    showToast('Please enter a valid API key.', 'error');
    return;
  }

  state.apiKey = newKey;
  localStorage.setItem(STORAGE_KEYS.API_KEY, newKey);
  updateApiKeyStatusUI();
  closeSettings();
  showToast('Google Cloud API Key saved locally!', 'success');
}

function handleClearApiKey() {
  state.apiKey = '';
  localStorage.removeItem(STORAGE_KEYS.API_KEY);
  DOM.apiKeyInput.value = '';
  updateApiKeyStatusUI();
  DOM.keyTestFeedback.style.display = 'none';
  showToast('API Key removed.', 'info');
}

// --- Event Listeners Setup ---
function setupEventListeners() {
  // Settings & Modal
  DOM.openSettingsBtn.addEventListener('click', openSettings);
  DOM.closeModalBtn.addEventListener('click', closeSettings);
  DOM.settingsModal.addEventListener('click', (e) => {
    if (e.target === DOM.settingsModal) closeSettings();
  });
  DOM.toggleKeyVisibilityBtn.addEventListener('click', () => {
    const isPassword = DOM.apiKeyInput.type === 'password';
    DOM.apiKeyInput.type = isPassword ? 'text' : 'password';
    DOM.toggleKeyVisibilityBtn.textContent = isPassword ? 'Hide' : 'Show';
  });
  DOM.testApiKeyBtn.addEventListener('click', handleTestApiKey);
  DOM.saveApiKeyBtn.addEventListener('click', handleSaveApiKey);
  DOM.clearKeyBtn.addEventListener('click', handleClearApiKey);

  // Editor Inputs
  DOM.punjabiTextInput.addEventListener('input', updateTextMetrics);

  // Presets
  DOM.sampleTextSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val && PUNJABI_SAMPLES[val]) {
      DOM.punjabiTextInput.value = PUNJABI_SAMPLES[val];
      updateTextMetrics();
      showToast('Sample text loaded.', 'info');
    }
  });

  DOM.trySampleQuickBtn.addEventListener('click', () => {
    DOM.punjabiTextInput.value = PUNJABI_SAMPLES.greeting;
    DOM.sampleTextSelect.value = 'greeting';
    updateTextMetrics();
  });

  // Quick Action Buttons
  DOM.pasteBtn.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        DOM.punjabiTextInput.value = text;
        updateTextMetrics();
        showToast('Text pasted from clipboard.', 'info');
      }
    } catch (e) {
      showToast('Please paste manually using Ctrl+V / Cmd+V', 'info');
    }
  });

  DOM.clearBtn.addEventListener('click', () => {
    DOM.punjabiTextInput.value = '';
    DOM.sampleTextSelect.value = '';
    updateTextMetrics();
  });

  // Voice & Slider controls
  DOM.speakingRateSlider.addEventListener('input', (e) => {
    DOM.speakingRateVal.textContent = `${parseFloat(e.target.value).toFixed(2)}x`;
    localStorage.setItem(STORAGE_KEYS.LAST_RATE, e.target.value);
  });

  DOM.pitchSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    DOM.pitchVal.textContent = `${val > 0 ? '+' : ''}${val.toFixed(1)} st`;
    localStorage.setItem(STORAGE_KEYS.LAST_PITCH, e.target.value);
  });

  DOM.chunkSizeInput.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    DOM.chunkSizeVal.textContent = val.toLocaleString();
    localStorage.setItem(STORAGE_KEYS.LAST_CHUNK_SIZE, e.target.value);
    updateTextMetrics();
  });

  DOM.voiceSelect.addEventListener('change', (e) => {
    localStorage.setItem(STORAGE_KEYS.LAST_VOICE, e.target.value);
    updateTextMetrics();
  });

  // Synthesis & Batch Actions
  DOM.synthesizeBtn.addEventListener('click', handleSynthesize);
  DOM.playAllBtn.addEventListener('click', handlePlayAll);
  DOM.downloadMergedBtn.addEventListener('click', handleDownloadMerged);
}

// --- Initialization ---
function initApp() {
  // Load saved preferences
  const savedVoice = localStorage.getItem(STORAGE_KEYS.LAST_VOICE);
  if (savedVoice) DOM.voiceSelect.value = savedVoice;

  const savedRate = localStorage.getItem(STORAGE_KEYS.LAST_RATE);
  if (savedRate) {
    DOM.speakingRateSlider.value = savedRate;
    DOM.speakingRateVal.textContent = `${parseFloat(savedRate).toFixed(2)}x`;
  }

  const savedPitch = localStorage.getItem(STORAGE_KEYS.LAST_PITCH);
  if (savedPitch) {
    DOM.pitchSlider.value = savedPitch;
    const pVal = parseFloat(savedPitch);
    DOM.pitchVal.textContent = `${pVal > 0 ? '+' : ''}${pVal.toFixed(1)} st`;
  }

  const savedChunkSize = localStorage.getItem(STORAGE_KEYS.LAST_CHUNK_SIZE);
  if (savedChunkSize) {
    DOM.chunkSizeInput.value = savedChunkSize;
    DOM.chunkSizeVal.textContent = parseInt(savedChunkSize, 10).toLocaleString();
  }

  updateApiKeyStatusUI();
  setupEventListeners();

  // Load default welcome text
  DOM.punjabiTextInput.value = PUNJABI_SAMPLES.greeting;
  DOM.sampleTextSelect.value = 'greeting';
  updateTextMetrics();

  // If no API key is present, show a gentle prompt toast
  if (!state.apiKey) {
    setTimeout(() => {
      showToast('Welcome! Click "API Key Settings" at top to add your Google Cloud API key.', 'info', 6000);
    }, 800);
  }
}

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);
