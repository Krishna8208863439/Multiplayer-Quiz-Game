import { AntiCheatLog } from '../types/quiz';

class AntiCheatEngine {
  private logs: AntiCheatLog[] = [
    {
      id: 'ac-101',
      userId: 'usr-902',
      userName: 'CyberShadow',
      type: 'tab_switch',
      severity: 'medium',
      confidenceScore: 88,
      timestamp: '2 mins ago',
      actionTaken: 'Warning Issued'
    },
    {
      id: 'ac-102',
      userId: 'usr-774',
      userName: 'BotMaster_X',
      type: 'macro_pattern',
      severity: 'critical',
      confidenceScore: 99,
      timestamp: '15 mins ago',
      actionTaken: 'Account Suspended'
    },
    {
      id: 'ac-103',
      userId: 'usr-311',
      userName: 'SpeedRacer99',
      type: 'suspicious_speed',
      severity: 'low',
      confidenceScore: 65,
      timestamp: '1 hour ago',
      actionTaken: 'Flagged'
    }
  ];

  private listenersAttached: boolean = false;
  private tabSwitchCount: number = 0;
  private onFlagCallback: ((log: AntiCheatLog) => void) | null = null;

  public initListeners(currentUserId: string, currentUserName: string, onFlagged?: (log: AntiCheatLog) => void) {
    if (this.listenersAttached || typeof window === 'undefined') return;
    this.listenersAttached = true;
    this.onFlagCallback = onFlagged || null;

    window.addEventListener('blur', () => {
      this.tabSwitchCount++;
      if (this.tabSwitchCount >= 2) {
        const newLog: AntiCheatLog = {
          id: `ac-${Date.now()}`,
          userId: currentUserId,
          userName: currentUserName,
          type: 'tab_switch',
          severity: this.tabSwitchCount > 3 ? 'high' : 'medium',
          confidenceScore: Math.min(95, 70 + this.tabSwitchCount * 8),
          timestamp: 'Just now',
          actionTaken: this.tabSwitchCount > 3 ? 'Match Forfeited' : 'Warning Issued'
        };

        this.logs.unshift(newLog);
        if (this.onFlagCallback) {
          this.onFlagCallback(newLog);
        }
      }
    });
  }

  public getLogs(): AntiCheatLog[] {
    return [...this.logs];
  }

  public clearLogs() {
    this.logs = [];
  }

  public logSuspiciousClick(userId: string, userName: string, timeMs: number) {
    if (timeMs < 400) { // Clicked faster than human reaction threshold (400ms)
      const log: AntiCheatLog = {
        id: `ac-${Date.now()}`,
        userId: userId,
        userName: userName,
        type: 'suspicious_speed',
        severity: 'high',
        confidenceScore: 92,
        timestamp: 'Just now',
        actionTaken: 'Flagged'
      };
      this.logs.unshift(log);
      if (this.onFlagCallback) {
        this.onFlagCallback(log);
      }
    }
  }
}

export const antiCheatEngine = new AntiCheatEngine();
