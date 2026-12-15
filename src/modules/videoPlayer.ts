import { getVideoSources, lockVideo } from './secureMedia';
import { getLang } from './i18n';

export interface Player {
  load: (idx: number, poster: string, dur?: number) => void;
  stop: () => void;
  toggle: () => void;
  getVideo: () => HTMLVideoElement | null;
  getWrap: () => HTMLElement | null;
}

const SPEEDS = [1, 1.25, 1.5, 2, 0.5];

// بتعمل مشغل فيديو مخصص بالتحكم في السرعة والصوت والشريط
export function makePlayer(): Player {
  const wrap = document.getElementById('vpWrap') as HTMLElement | null;
  const video = document.getElementById('lbVideo') as HTMLVideoElement | null;
  const centerPlay = document.getElementById('vpCenterPlay') as HTMLButtonElement | null;
  const playBtn = document.getElementById('vpPlayBtn') as HTMLButtonElement | null;
  const playIcon = document.getElementById('vpPlayIcon') as HTMLElement | null;
  const back5 = document.getElementById('vpBack5') as HTMLButtonElement | null;
  const fwd5 = document.getElementById('vpFwd5') as HTMLButtonElement | null;
  const muteBtn = document.getElementById('vpMuteBtn') as HTMLButtonElement | null;
  const muteIcon = document.getElementById('vpMuteIcon') as HTMLElement | null;
  const volIn = document.getElementById('vpVol') as HTMLInputElement | null;
  const timeEl = document.getElementById('vpTime') as HTMLElement | null;
  const speedBtn = document.getElementById('vpSpeedBtn') as HTMLButtonElement | null;
  const pipBtn = document.getElementById('vpPipBtn') as HTMLButtonElement | null;
  const fsBtn = document.getElementById('vpFsBtn') as HTMLButtonElement | null;
  const fsIcon = document.getElementById('vpFsIcon') as HTMLElement | null;
  const barWrap = document.getElementById('vpProgressWrap') as HTMLElement | null;
  const fill = document.getElementById('vpFill') as HTMLElement | null;
  const buf = document.getElementById('vpBuf') as HTMLElement | null;
  const thumb = document.getElementById('vpThumb') as HTMLElement | null;
  const tip = document.getElementById('vpTip') as HTMLElement | null;
  const status = document.getElementById('vpStatus') as HTMLElement | null;

  let savedDur = 0;
  let idleTimer: number | null = null;
  let dragging = false;

  const fmtTime = (sec: number) => {
    if (!isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };

  // بنرجع المدة من الفيديو أو من السجل الاحتياطي لو المتصفح لسه ماحسبش الطول
  const getDur = () => {
    if (!video) return 0;
    if (isFinite(video.duration) && video.duration > 0) return video.duration;
    if (video.seekable?.length) {
      const end = video.seekable.end(video.seekable.length - 1);
      if (isFinite(end) && end > 0) return end;
    }
    return isFinite(savedDur) && savedDur > 0 ? savedDur : 0;
  };

  const setLoading = (on: boolean) => wrap?.classList.toggle('is-loading', on);

  const bumpIdle = () => {
    if (!wrap) return;
    wrap.classList.remove('is-idle');
    if (idleTimer) clearTimeout(idleTimer);
    if (video && !video.paused) {
      idleTimer = window.setTimeout(() => {
        if (!dragging) wrap.classList.add('is-idle');
      }, 2400);
    }
  };

  const syncPlay = () => {
    if (!video || !wrap || !playIcon) return;
    const paused = video.paused;
    wrap.classList.toggle('is-paused', paused);
    playIcon.innerHTML = paused
      ? '<polygon points="7 4 20 12 7 20 7 4"/>'
      : '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>';
    if (paused) {
      wrap.classList.remove('is-idle');
      if (idleTimer) clearTimeout(idleTimer);
    } else {
      setLoading(false);
      bumpIdle();
    }
  };

  const syncVol = () => {
    if (!video || !muteIcon || !volIn) return;
    const muted = video.muted || video.volume === 0;
    volIn.value = muted ? '0' : String(video.volume);
    muteIcon.innerHTML = muted
      ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>'
      : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>';
  };

  const syncBar = () => {
    if (!video) return;
    const dur = getDur();
    const cur = video.currentTime || 0;
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
    if (fill) fill.style.width = pct + '%';
    if (thumb) thumb.style.left = pct + '%';
    barWrap?.setAttribute('aria-valuenow', String(Math.round(pct)));
    if (timeEl) timeEl.innerHTML = fmtTime(cur) + ' <span>/ ' + fmtTime(dur) + '</span>';
    if (buf && dur > 0 && video.buffered?.length) {
      const end = video.buffered.end(video.buffered.length - 1);
      buf.style.width = Math.min(100, (end / dur) * 100) + '%';
    }
  };

  // لو المتصفح منع التشغيل التلقائي بالصوت بنجرب نشغله مكتوم الأول عشان الفيديو مايقفش
  const safePlay = () => {
    if (!video) return;
    video.play()?.catch(() => {
      if (!video.muted) {
        video.muted = true;
        syncVol();
        video.play().catch(() => {
          setLoading(false);
          syncPlay();
        });
      } else {
        setLoading(false);
        syncPlay();
      }
    });
  };

  const toggle = () => {
    if (!video || !wrap || wrap.hidden) return;
    if (video.paused) safePlay();
    else video.pause();
  };

  const seekTo = (x: number) => {
    const dur = getDur();
    if (!barWrap || !video || !dur) return;
    const r = barWrap.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (x - r.left) / r.width));
    video.currentTime = ratio * dur;
    syncBar();
  };

  const showTip = (x: number) => {
    const dur = getDur();
    if (!barWrap || !tip || !video || !dur) return;
    const r = barWrap.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (x - r.left) / r.width));
    tip.style.left = ratio * 100 + '%';
    tip.textContent = fmtTime(ratio * dur);
  };

  const showErr = () => {
    if (!wrap || !status) return;
    setLoading(false);
    const isEn = getLang() === 'en';
    wrap.classList.add('is-unavailable');
    status.hidden = false;
    if (!navigator.onLine) {
      status.innerHTML = isEn
        ? '<span>Offline — Video not cached yet</span><small>Connect once to save this video preview for offline viewing.</small>'
        : '<span>وضع عدم الاتصال — الفيديو غير محفوظ بعد</span><small>اتصل بالإنترنت مرة واحدة ليتم حفظ هذه المعاينة وتشغيلها بدون إنترنت.</small>';
    } else {
      status.innerHTML = isEn
        ? '<span>Video preview unavailable</span><small>Unable to play this video in the current browser.</small>'
        : '<span>تعذر تشغيل معاينة الفيديو</span><small>حدث خطأ أثناء تحميل ملف الفيديو في المتصفح الحالي.</small>';
    }
  };

  const clearErr = () => {
    wrap?.classList.remove('is-unavailable');
    if (status) {
      status.hidden = true;
      status.innerHTML = '';
    }
  };

  if (video && wrap) {
    lockVideo(video);
    video.addEventListener('click', toggle);
    video.addEventListener('dblclick', () => fsBtn?.click());
    video.addEventListener('loadstart', () => {
      if (video.getAttribute('src')) setLoading(true);
    });
    video.addEventListener('waiting', () => {
      if (video.getAttribute('src')) setLoading(true);
    });
    video.addEventListener('playing', () => {
      setLoading(false);
      syncPlay();
    });
    video.addEventListener('play', syncPlay);
    video.addEventListener('pause', syncPlay);
    video.addEventListener('ended', syncPlay);
    video.addEventListener('timeupdate', syncBar);
    video.addEventListener('loadedmetadata', syncBar);
    video.addEventListener('loadeddata', () => {
      setLoading(false);
      syncBar();
    });
    video.addEventListener('canplay', () => {
      setLoading(false);
      syncBar();
    });
    video.addEventListener('durationchange', syncBar);
    video.addEventListener('seeking', syncBar);
    video.addEventListener('seeked', syncBar);
    video.addEventListener('progress', syncBar);
    video.addEventListener('volumechange', syncVol);
    video.addEventListener('error', () => {
      if (video.getAttribute('src')) showErr();
    });
  }

  centerPlay?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle();
  });
  playBtn?.addEventListener('click', toggle);
  back5?.addEventListener('click', () => {
    if (video) video.currentTime = Math.max(0, video.currentTime - 5);
  });
  fwd5?.addEventListener('click', () => {
    if (video) {
      const dur = getDur() || video.currentTime + 5;
      video.currentTime = Math.min(dur, video.currentTime + 5);
    }
  });

  muteBtn?.addEventListener('click', () => {
    if (!video) return;
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 0.8;
    } else {
      video.muted = true;
    }
  });

  volIn?.addEventListener('input', () => {
    if (!video) return;
    video.volume = Number(volIn.value);
    video.muted = video.volume === 0;
  });

  speedBtn?.addEventListener('click', () => {
    if (!video) return;
    const next = SPEEDS[(SPEEDS.indexOf(video.playbackRate) + 1) % SPEEDS.length];
    video.playbackRate = next;
    speedBtn.textContent = next + 'x';
  });

  pipBtn?.addEventListener('click', () => {
    if (!video || !document.pictureInPictureEnabled) return;
    if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => {});
    else video.requestPictureInPicture().catch(() => {});
  });

  if (fsBtn && wrap) {
    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement === wrap) document.exitFullscreen().catch(() => {});
      else wrap.requestFullscreen?.().catch(() => {});
    });
    document.addEventListener('fullscreenchange', () => {
      if (!fsIcon) return;
      const isFs = document.fullscreenElement === wrap;
      fsIcon.innerHTML = isFs
        ? '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>'
        : '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>';
    });
  }

  if (wrap) {
    wrap.addEventListener('mousemove', bumpIdle);
    wrap.addEventListener('touchstart', bumpIdle, { passive: true });
  }

  if (barWrap) {
    barWrap.addEventListener('pointerdown', (e) => {
      dragging = true;
      barWrap.classList.add('dragging');
      barWrap.setPointerCapture(e.pointerId);
      seekTo(e.clientX);
      showTip(e.clientX);
    });
    barWrap.addEventListener('pointermove', (e) => {
      showTip(e.clientX);
      if (dragging) seekTo(e.clientX);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      barWrap.classList.remove('dragging');
      bumpIdle();
    };
    barWrap.addEventListener('pointerup', endDrag);
    barWrap.addEventListener('pointercancel', endDrag);
  }

  return {
    load: (idx: number, poster: string, dur = 0) => {
      if (!video || !wrap) return;
      const src = getVideoSources(idx, dur);
      savedDur = src.duration || dur;
      wrap.hidden = false;
      clearErr();
      video.poster = poster;
      if (src.url) {
        setLoading(true);
        video.src = src.url;
        video.load();
        video.playbackRate = 1;
        if (speedBtn) speedBtn.textContent = '1x';
        if (pipBtn) pipBtn.hidden = !document.pictureInPictureEnabled;
        syncVol();
        syncBar();
        safePlay();
        syncPlay();
      } else {
        video.removeAttribute('src');
        video.load();
        showErr();
      }
    },
    stop: () => {
      if (idleTimer) clearTimeout(idleTimer);
      if (wrap && document.fullscreenElement === wrap && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      savedDur = 0;
      setLoading(false);
      clearErr();
      if (video) {
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
      if (wrap) wrap.hidden = true;
      if (fill) fill.style.width = '0%';
      if (buf) buf.style.width = '0%';
      if (thumb) thumb.style.left = '0%';
      if (timeEl) timeEl.innerHTML = '00:00 <span>/ 00:00</span>';
      syncPlay();
    },
    toggle,
    getVideo: () => video,
    getWrap: () => wrap,
  };
}
