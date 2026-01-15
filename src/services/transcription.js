export async function transcribeAudio(path) {
  return {
    segments: [
      { start: 0, end: 10, text: "Project discussion about timelines." },
      { start: 10, end: 20, text: "Concerns raised about delivery delays." },
    ],
  };
}
