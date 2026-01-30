export abstract class News {
  protected id: string;
  protected title: string;
  protected content: string;
  protected timestamp: Date;

  constructor(title: string, content: string) {
    this.id = Math.random().toString(36).substring(7);
    this.title = title;
    this.content = content;
    this.timestamp = new Date();
  }

  abstract getType(): string;
  abstract getUrgency(): string;

  getDetails(): string {
    return `[${this.getType()}] ${this.title} (${this.timestamp.toLocaleTimeString()})`;
  }

  toString(): string {
    return `${this.getDetails()}\nContent: ${this.content}`;
  }
}

export class BreakingNews extends News {
  private isUrgent: boolean = true;

  getType(): string {
    return "BREAKING NEWS";
  }

  getUrgency(): string {
    return "CRITICAL";
  }

  getAlertLevel(): string {
    return this.isUrgent ? "🚨 URGENT" : "⚠️ IMPORTANT";
  }
}

export class SportsNews extends News {
  private sport: string;

  constructor(title: string, content: string, sport: string) {
    super(title, content);
    this.sport = sport;
  }

  getType(): string {
    return "SPORTS NEWS";
  }

  getUrgency(): string {
    return "NORMAL";
  }

  getSport(): string {
    return this.sport;
  }
}


export class TechNews extends News {
  private techCategory: string;

  constructor(title: string, content: string, techCategory: string) {
    super(title, content);
    this.techCategory = techCategory;
  }

  getType(): string {
    return "TECHNOLOGY NEWS";
  }

  getUrgency(): string {
    return "NORMAL";
  }

  getTechCategory(): string {
    return this.techCategory;
  }
}
