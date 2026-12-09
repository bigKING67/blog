export interface MusicTrack {
	name: string;
	artist: string;
	url: string;
	pic?: string;
}

export interface MusicInitConfig {
	playlist: MusicTrack[];
	volume: number;
	playMode: "list" | "one" | "random";
	i18n: {
		noPlaying: string;
		noSongs: string;
		error: string;
		play: string;
		pause: string;
		music: string;
	};
}

export function formatMusicTime(seconds: number): string {
	if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
	const min = Math.floor(seconds / 60);
	const sec = Math.floor(seconds % 60);
	return `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

export function computeNextTrackIndex(
	currentIndex: number,
	length: number,
	playMode: number,
	auto: boolean,
	rand: () => number = Math.random,
): number {
	if (length <= 0) return -1;
	if (playMode === 1 && auto)
		return Math.max(0, Math.min(currentIndex, length - 1));
	if (playMode === 2) {
		if (length === 1) return 0;
		const idx = Math.floor(rand() * length);
		return idx === currentIndex ? (idx + 1) % length : idx;
	}
	return (Math.max(0, currentIndex) + 1) % length;
}

export function computePrevTrackIndex(
	currentIndex: number,
	length: number,
	playMode: number,
	rand: () => number = Math.random,
): number {
	if (length <= 0) return -1;
	if (playMode === 2) return Math.floor(rand() * length);
	return (Math.max(0, currentIndex) - 1 + length) % length;
}

export function initMusicSystem(): void {
	if (typeof window === "undefined" || typeof document === "undefined") return;
	const cfgEl = document.getElementById("firefly-music-config");
	if (!cfgEl?.dataset.config) return;

	if (!window.__fireflyMusic) {
		const config = JSON.parse(cfgEl.dataset.config) as MusicInitConfig;
		const audio = document.createElement("audio");
		audio.crossOrigin = "anonymous";
		audio.style.display = "none";
		audio.preload = "none";
		document.body.appendChild(audio);

		const storedVol = Number.parseFloat(
			localStorage.getItem("music-player-volume") ?? "",
		);
		const state = {
			playlist: config.playlist || [],
			currentIndex: 0,
			isPlaying: false,
			playMode:
				config.playMode === "random" ? 2 : config.playMode === "one" ? 1 : 0,
			volume: Number.isFinite(storedVol)
				? Math.min(1, Math.max(0, storedVol))
				: Math.min(1, Math.max(0, config.volume ?? 0.7)),
			isMuted: false,
			initialized: false,
			error: null as string | null,
			consecutiveErrors: 0,
		};

		let loadVersion = 0;

		const emit = (name: string, detail: Record<string, unknown> = {}) => {
			window.dispatchEvent(new CustomEvent(name, { detail }));
		};

		const loadTrack = (index: number, autoPlay: boolean) => {
			if (index < 0 || index >= state.playlist.length) return;
			state.currentIndex = index;
			const track = state.playlist[index];
			const ver = ++loadVersion;
			audio.src = track.url;
			emit("fm:track", { index, track, autoPlay });
			if (autoPlay) {
				audio
					.play()
					.then(() => {
						if (ver !== loadVersion) return;
						state.isPlaying = true;
						state.error = null;
						state.consecutiveErrors = 0;
						emit("fm:play-state", { isPlaying: true });
					})
					.catch((e: Error) => {
						if (ver !== loadVersion || e.name === "AbortError") return;
						state.isPlaying = false;
						emit("fm:play-state", { isPlaying: false });
					});
			} else {
				state.isPlaying = false;
				emit("fm:play-state", { isPlaying: false });
			}
		};

		const togglePlay = () => {
			if (state.playlist.length === 0) return;
			if (!audio.src) loadTrack(state.currentIndex, true);
			else if (audio.paused) {
				audio
					.play()
					.then(() => {
						state.isPlaying = true;
						state.consecutiveErrors = 0;
						emit("fm:play-state", { isPlaying: true });
					})
					.catch(() => {
						state.isPlaying = false;
						emit("fm:play-state", { isPlaying: false });
					});
			} else {
				audio.pause();
				state.isPlaying = false;
				emit("fm:play-state", { isPlaying: false });
			}
		};

		const playNext = (auto: boolean) => {
			if (state.playlist.length === 0) return;
			if (state.playMode === 1 && auto) {
				audio.currentTime = 0;
				void audio.play();
				return;
			}
			const next = computeNextTrackIndex(
				state.currentIndex,
				state.playlist.length,
				state.playMode,
				auto,
			);
			if (next >= 0) loadTrack(next, true);
		};

		const playPrev = () => {
			const prev = computePrevTrackIndex(
				state.currentIndex,
				state.playlist.length,
				state.playMode,
			);
			if (prev >= 0) loadTrack(prev, true);
		};

		audio.addEventListener("timeupdate", () => {
			if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
			emit("fm:time", {
				progress: (audio.currentTime / audio.duration) * 100,
				currentTimeStr: formatMusicTime(audio.currentTime),
				durationStr: formatMusicTime(audio.duration),
			});
		});

		audio.addEventListener("ended", () => playNext(true));
		audio.addEventListener("error", () => {
			state.isPlaying = false;
			state.error = config.i18n.error;
			emit("fm:play-state", { isPlaying: false });
			emit("fm:error", { message: config.i18n.error });
			// 连续失败超过曲目数后停止自动跳过，防止单曲失败无限死循环
			state.consecutiveErrors++;
			if (
				state.playlist.length > 1 &&
				state.consecutiveErrors < state.playlist.length
			) {
				window.setTimeout(() => playNext(false), 1500);
			}
		});

		audio.volume = state.volume;

		window.__fireflyMusic = {
			init: async () => {
				if (state.initialized) return;
				state.initialized = true;
				emit("fm:init", {
					playlist: state.playlist,
					playMode: state.playMode,
					volume: state.volume,
					isMuted: state.isMuted,
				});
				if (state.playlist.length > 0) loadTrack(0, false);
			},
			getState: () => ({
				playlist: state.playlist,
				currentIndex: state.currentIndex,
				track: state.playlist[state.currentIndex] ?? null,
				isPlaying: state.isPlaying,
				playMode: state.playMode,
				volume: state.volume,
				isMuted: state.isMuted,
				currentTime: audio.currentTime,
				duration: audio.duration || 0,
				progress: audio.duration
					? (audio.currentTime / audio.duration) * 100
					: 0,
				currentTimeStr: formatMusicTime(audio.currentTime),
				durationStr: formatMusicTime(audio.duration),
				initialized: state.initialized,
				error: state.error,
			}),
			togglePlay,
			playNext: () => playNext(false),
			playPrev,
			cyclePlayMode: () => {
				state.playMode = (state.playMode + 1) % 3;
				emit("fm:mode", { playMode: state.playMode });
			},
			setVolume: (val: number) => {
				const safe = Number.isFinite(val)
					? Math.min(1, Math.max(0, val))
					: state.volume;
				state.volume = safe;
				state.isMuted = false;
				audio.volume = safe;
				audio.muted = false;
				localStorage.setItem("music-player-volume", String(safe));
				emit("fm:volume", { volume: safe, isMuted: false });
			},
			toggleMute: () => {
				state.isMuted = !state.isMuted;
				audio.muted = state.isMuted;
				emit("fm:volume", { volume: state.volume, isMuted: state.isMuted });
			},
			seek: (pct: number) => {
				if (!audio.duration || !Number.isFinite(pct)) return;
				audio.currentTime = Math.min(1, Math.max(0, pct)) * audio.duration;
			},
			playTrackByIndex: (index: number) => {
				if (index === state.currentIndex && !audio.paused) togglePlay();
				else loadTrack(index, true);
			},
			loadTrack,
		};
	}

	bindMusicWidgets();
	void window.__fireflyMusic.init();
}

function bindMusicWidgets(): void {
	const mgr = window.__fireflyMusic;
	if (!mgr) return;

	const syncAllWidgets = () => {
		const s = mgr.getState();
		document
			.querySelectorAll<HTMLElement>(".music-player-widget")
			.forEach((w) => {
				const title = w.querySelector<HTMLElement>(".music-title");
				const artist = w.querySelector<HTMLElement>(".music-artist");
				const cover = w.querySelector<HTMLImageElement>(".music-cover");
				const curTime = w.querySelector<HTMLElement>(".current-time");
				const totTime = w.querySelector<HTMLElement>(".total-time");
				const progBar = w.querySelector<HTMLElement>(".progress-bar");
				const volBar = w.querySelector<HTMLElement>(".vol-bar");

				if (s.track) {
					if (title) title.textContent = s.track.name;
					if (artist) artist.textContent = s.track.artist;
					if (
						cover &&
						s.track.pic &&
						cover.getAttribute("src") !== s.track.pic
					) {
						cover.src = s.track.pic;
						cover.classList.remove("opacity-0");
					}
				}
				if (cover)
					cover.style.animationPlayState = s.isPlaying ? "running" : "paused";
				w.querySelector(".icon-play")?.classList.toggle("hidden", s.isPlaying);
				w.querySelector(".icon-pause")?.classList.toggle(
					"hidden",
					!s.isPlaying,
				);
				w.querySelector(".icon-repeat")?.classList.toggle(
					"hidden",
					s.playMode !== 0,
				);
				w.querySelector(".icon-repeat-one")?.classList.toggle(
					"hidden",
					s.playMode !== 1,
				);
				w.querySelector(".icon-shuffle")?.classList.toggle(
					"hidden",
					s.playMode !== 2,
				);
				w.querySelector(".icon-vol-high")?.classList.toggle(
					"hidden",
					s.isMuted || s.volume === 0,
				);
				w.querySelector(".icon-vol-mute")?.classList.toggle(
					"hidden",
					!(s.isMuted || s.volume === 0),
				);
				if (volBar)
					volBar.style.width = `${s.isMuted ? 0 : Math.round(s.volume * 100)}%`;
				if (curTime) curTime.textContent = s.currentTimeStr;
				if (totTime) totTime.textContent = s.durationStr;
				if (progBar) progBar.style.width = `${s.progress}%`;

				const listEl = w.querySelector<HTMLElement>(".playlist-container");
				if (listEl && listEl.childElementCount !== s.playlist.length) {
					listEl.replaceChildren();
					s.playlist.forEach((track, idx) => {
						const row = document.createElement("button");
						row.type = "button";
						row.className =
							"w-full text-left flex items-center gap-2 p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-xs transition-colors";
						row.dataset.trackIndex = String(idx);
						row.textContent = `${track.name} — ${track.artist}`;
						listEl.append(row);
					});
				}
			});
	};

	if (
		!(window as unknown as { __musicEventsBound?: boolean }).__musicEventsBound
	) {
		(window as unknown as { __musicEventsBound?: boolean }).__musicEventsBound =
			true;
		for (const ev of [
			"fm:init",
			"fm:track",
			"fm:play-state",
			"fm:mode",
			"fm:volume",
			"fm:time",
		]) {
			window.addEventListener(ev, syncAllWidgets);
		}
		document.addEventListener("click", (e) => {
			const el = e.target instanceof Element ? e.target : null;
			const widget = el?.closest<HTMLElement>(".music-player-widget");
			if (!widget || !el) return;
			if (el.closest(".btn-play")) mgr.togglePlay();
			else if (el.closest(".btn-prev")) mgr.playPrev();
			else if (el.closest(".btn-next")) mgr.playNext();
			else if (el.closest(".btn-repeat")) mgr.cyclePlayMode();
			else if (el.closest(".btn-mute")) mgr.toggleMute();
			else if (el.closest(".btn-drawer-toggle")) {
				const drawer = widget.querySelector<HTMLElement>(".playlist-drawer");
				if (drawer) {
					const open = drawer.classList.toggle("grid-rows-[1fr]");
					drawer.classList.toggle("grid-rows-[0fr]", !open);
					drawer.classList.toggle("opacity-100", open);
					drawer.classList.toggle("opacity-0", !open);
				}
			} else if (el.closest(".progress-container")) {
				const bar = el.closest<HTMLElement>(".progress-container");
				const rect = bar?.getBoundingClientRect();
				if (rect && rect.width > 0)
					mgr.seek((e.clientX - rect.left) / rect.width);
			} else if (el.closest(".vol-container")) {
				const bar = el.closest<HTMLElement>(".vol-container");
				const rect = bar?.getBoundingClientRect();
				if (rect && rect.width > 0)
					mgr.setVolume((e.clientX - rect.left) / rect.width);
			} else if (el.closest<HTMLElement>("[data-track-index]")) {
				const idx = Number(
					el.closest<HTMLElement>("[data-track-index]")?.dataset.trackIndex,
				);
				if (Number.isInteger(idx)) mgr.playTrackByIndex(idx);
			}
		});
	}

	syncAllWidgets();
}
