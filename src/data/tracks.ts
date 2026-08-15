export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
}

export const tracks: Track[] = [
  {
    id: "tumhi-dekho-naa",
    title: "Tumhi Dekho Naa (Sitar Lofi)",
    artist: "Rishabh Rikhi Ram",
    src: "/audio/track.mp3",
  },
];

export const DEFAULT_TRACK_INDEX = 0;
