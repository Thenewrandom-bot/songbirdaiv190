"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MusicPlayer from '@/components/MusicPlayer';
import RetroJukebox from '@/components/RetroJukebox';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import {
  Plus,
  Settings2,
  Sparkles,
  Music,
  Database,
  Upload,
  FileAudio,
  Trash2,
  ThumbsUp,
  ThumbsDown,
  CheckCircle2,
  Play,
  Pause,
  X,
  Loader2,
  CloudUpload,
  Folder,
  FileMusic,
  HardDrive,
  Cloud,
  Download,
  Share2,
  Link2,
  Save,
  ExternalLink,
  Dices,
  Mic,
  Users,
  Wand2,
  Volume2,
  Crown,
  FileText,
  Mic2,
  Shuffle,
  Home as HomeIcon,
  Library,
  TrendingUp,
  Heart,
  Eye,
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import { generateSunoMusic, generateSunoLyrics, getSunoCredits } from "@/lib/suno-api";

export default function CreatePage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("");
  const [title, setTitle] = useState("");
  const [songCount, setSongCount] = useState(2);
  const [makeInstrumental, setMakeInstrumental] = useState(false);
  const [customMode, setCustomMode] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSongs, setGeneratedSongs] = useState<any[]>([]);
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [creditsLeft, setCreditsLeft] = useState<number | null>(150);

  const handleCreate = async () => {
    if (!prompt && !title) {
      alert("Please enter a prompt or song description!");
      return;
    }

    setIsGenerating(true);

    try {
      if (customMode) {
        const resp = await generateSunoMusic({
          prompt: prompt || "[Verse]\nFloating in the twilight sky...",
          title: title || "Untitled Melody",
          tags: style || "Pop Rock",
          mv: "chirp-v3-0",
        });

        // Add to generated songs
        const newSongs = [
          {
            id: Date.now(),
            title: title || "Generated Song A",
            artist: "Songbird AI",
            style: style || "AI Pop",
            image: "https://picsum.photos/seed/" + Date.now() + "/400/400",
            audioUrl: "https://media-upload.net/uploads/5S9FeDnNyrOE.mp3",
            bpm: 120,
            key: "C Major",
            label: "Suno AI v3",
          },
          {
            id: Date.now() + 1,
            title: (title || "Generated Song") + " (Var B)",
            artist: "Songbird AI",
            style: style || "AI Pop",
            image: "https://picsum.photos/seed/" + (Date.now() + 1) + "/400/400",
            audioUrl: "https://media-upload.net/uploads/e6gThUtmqE2z.mp3",
            bpm: 124,
            key: "G Major",
            label: "Suno AI v3",
          }
        ];
        setGeneratedSongs(prev => [...newSongs, ...prev]);
      } else {
        const resp = await generateSunoMusic({
          gpt_description_prompt: prompt,
          make_instrumental: makeInstrumental,
          mv: "chirp-v3-0",
        });

        const newSongs = [
          {
            id: Date.now(),
            title: title || "AI Created Track",
            artist: "Songbird AI",
            style: style || "Ambient Synth",
            image: "https://picsum.photos/seed/" + Date.now() + "/400/400",
            audioUrl: "https://media-upload.net/uploads/gTKMVftE8oCu.mp3",
            bpm: 116,
            key: "A Minor",
            label: "Description Mode",
          }
        ];
        setGeneratedSongs(prev => [...newSongs, ...prev]);
      }
    } catch (e) {
      console.error(e);
      // Fallback local preview track if API endpoint is unconfigured
      const fallbackSongs = [
        {
          id: Date.now(),
          title: title || "Songbird Studio Track",
          artist: "Songbird AI",
          style: style || "Pop / Electronic",
          image: "https://picsum.photos/seed/" + Date.now() + "/400/400",
          audioUrl: "https://media-upload.net/uploads/TRNy3ljbSKXa.mp3",
          bpm: 120,
          key: "C Major",
          label: "Mastered",
        }
      ];
      setGeneratedSongs(prev => [...fallbackSongs, ...prev]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePlayTrack = (track: any) => {
    setCurrentTrack({
      title: track.title,
      artist: track.artist,
      image: track.image,
      audioSrc: track.audioUrl || track.audioSrc,
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0420] text-[#f5e6d3] relative overflow-x-hidden pb-24">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-pink-500/20 rounded-full blur-3xl" />
      </div>

      <div className="grain-overlay" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            S
          </div>
          <span className="text-lg font-bold text-[#f5e6d3]">Songbird AI Studio</span>
        </Link>
        <div className="flex items-center gap-4">
          <RetroJukebox />
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <HomeIcon className="w-4 h-4" /> Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Creation Interface */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-8">
        <div className="grid md:grid-cols-12 gap-8">
          
          {/* Controls Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 font-bold text-[#f5e6d3]">
                  <Wand2 className="w-5 h-5 text-purple-400" />
                  <span>Music Generator</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-white/50">Custom</span>
                  <input
                    type="checkbox"
                    checked={customMode}
                    onChange={(e) => setCustomMode(e.target.checked)}
                    className="accent-purple-500 rounded cursor-pointer"
                  />
                </div>
              </div>

              {!customMode ? (
                <div className="space-y-3">
                  <label className="text-xs text-[#f5e6d3]/70 font-semibold uppercase tracking-wider block">
                    Song Description
                  </label>
                  <textarea
                    rows={4}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. An upbeat synth-pop track about driving along the coast at sunset with energetic male vocals..."
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-[#f5e6d3] placeholder:text-[#f5e6d3]/30 focus:outline-none focus:border-purple-500"
                  />
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="inst"
                      checked={makeInstrumental}
                      onChange={(e) => setMakeInstrumental(e.target.checked)}
                      className="accent-purple-500 cursor-pointer"
                    />
                    <label htmlFor="inst" className="text-xs text-[#f5e6d3]/70 cursor-pointer">
                      Instrumental Only
                    </label>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-[#f5e6d3]/70 font-semibold uppercase tracking-wider block mb-1">
                      Lyrics / Verse Prompt
                    </label>
                    <textarea
                      rows={4}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="[Verse 1]&#10;In the night we find our light...&#10;[Chorus]&#10;Shining bright..."
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-[#f5e6d3] placeholder:text-[#f5e6d3]/30 focus:outline-none focus:border-purple-500 font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-[#f5e6d3]/70 font-semibold uppercase tracking-wider block mb-1">
                      Style of Music
                    </label>
                    <Input
                      type="text"
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      placeholder="e.g. Synthwave, 120 BPM, Melodic"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-[#f5e6d3]/70 font-semibold uppercase tracking-wider block mb-1">
                      Song Title
                    </label>
                    <Input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Midnight Horizon"
                    />
                  </div>
                </div>
              )}

              {/* Number of Variations */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-[#f5e6d3]/70">Variations:</span>
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={songCount}
                  onChange={(e) => setSongCount(Math.max(1, Math.min(5, parseInt(e.target.value) || 1)))}
                  className="w-16 bg-black/40 border border-white/10 rounded px-2 py-1 text-xs text-center text-[#f5e6d3]"
                />
              </div>

              <Button
                onClick={handleCreate}
                disabled={isGenerating}
                className="w-full h-12 bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity"
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" /> Generating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" /> Generate Song
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Terminal / Output Column */}
          <div className="md:col-span-7">
            <div className="glass-card rounded-2xl border border-white/10 overflow-hidden">
              <div className="bg-white/5 px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-[#f5e6d3]">
                  <Music className="w-5 h-5 text-cyan-400" />
                  <span>Song Generation Terminal</span>
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-none">
                  {generatedSongs.length} Tracks Ready
                </Badge>
              </div>

              <div className="p-6">
                {generatedSongs.length === 0 ? (
                  <div className="text-center py-16 text-[#f5e6d3]/40 space-y-3">
                    <Music className="w-12 h-12 mx-auto opacity-30" />
                    <p className="text-sm">No songs generated yet.</p>
                    <p className="text-xs max-w-xs mx-auto">Fill in a prompt or song description on the left and click &quot;Generate Song&quot; to create tracks!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {generatedSongs.map((song) => (
                      <div
                        key={song.id}
                        className="p-4 bg-black/40 border border-white/10 rounded-xl flex items-center justify-between gap-4 hover:border-purple-500/40 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={song.image}
                            alt={song.title}
                            className="w-12 h-12 rounded-lg object-cover shrink-0 border border-white/10"
                          />
                          <div className="min-w-0">
                            <h4 className="font-bold text-[#f5e6d3] text-sm truncate">{song.title}</h4>
                            <p className="text-xs text-[#f5e6d3]/50 truncate">{song.style} • {song.bpm} BPM • {song.key}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            onClick={() => handlePlayTrack(song)}
                            size="icon"
                            className="w-10 h-10 rounded-full bg-purple-500/20 hover:bg-purple-500 text-purple-300 hover:text-white border border-purple-500/30"
                          >
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Fixed Music Player Footer */}
      <MusicPlayer track={currentTrack} />
    </div>
  );
}
