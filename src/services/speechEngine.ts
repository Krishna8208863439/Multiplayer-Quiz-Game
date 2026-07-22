class SpeechEngine {
  private enabled: boolean = true;
  private voice: SpeechSynthesisVoice | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        this.selectBestVoice();
      };
      this.selectBestVoice();
    }
  }

  private selectBestVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    // Prefer English natural or Google/Microsoft voices if available
    const preferred = voices.find(
      v => v.lang.includes('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('Arthur'))
    ) || voices.find(v => v.lang.includes('en'));

    this.voice = preferred || null;
  }

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public speak(text: string, rate: number = 1.0, pitch: number = 1.0) {
    if (!this.enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel(); // Stop ongoing speech for fast live commentary
    const utterance = new SpeechSynthesisUtterance(text);
    if (this.voice) {
      utterance.voice = this.voice;
    }
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 0.95;

    window.speechSynthesis.speak(utterance);
  }

  public announceQuestion(qNum: number, topic: string) {
    this.speak(`Question ${qNum}: Topic is ${topic}. Read carefully!`, 1.05, 1.0);
  }

  public announceStreak(playerName: string, streak: number) {
    this.speak(`Unbelievable! ${playerName} is on a ${streak} question streak!`, 1.15, 1.1);
  }

  public announcePowerup(playerName: string, powerupName: string) {
    this.speak(`${playerName} activated ${powerupName}!`, 1.1, 1.05);
  }

  public announceVictor(playerName: string, score: number) {
    this.speak(`Victory! ${playerName} dominates the battle with ${score} points!`, 1.05, 1.1);
  }
}

export const speechEngine = new SpeechEngine();
