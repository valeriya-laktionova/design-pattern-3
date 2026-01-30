export interface RSSFeedEvent {
  title: string;
  description: string;
  pubDate: string;
  category: string;
}

export interface APIEventFormat {
  headline: string;
  body: string;
  timestamp: number;
  priority: "low" | "medium" | "high";
}

export interface UnifiedNewsEvent {
  title: string;
  content: string;
  type: string;
  urgency: string;
}

export class RSSFeedAdapter implements UnifiedNewsEvent {
  title: string;
  content: string;
  type: string;
  urgency: string;

  constructor(rssFeed: RSSFeedEvent) {
    console.log(`🔄 Adapter: Converting RSS Feed to Unified Event...`);
    this.title = rssFeed.title;
    this.content = rssFeed.description;
    this.type = rssFeed.category;
    this.urgency = this.calculateUrgency(rssFeed.pubDate);
  }

  private calculateUrgency(pubDate: string): string {
    const feedDate = new Date(pubDate);
    const now = new Date();
    const hoursDifference = (now.getTime() - feedDate.getTime()) / (1000 * 60 * 60);

    if (hoursDifference < 1) return "CRITICAL";
    if (hoursDifference < 24) return "HIGH";
    return "NORMAL";
  }
}

export class APIEventAdapter implements UnifiedNewsEvent {
  title: string;
  content: string;
  type: string;
  urgency: string;

  constructor(apiEvent: APIEventFormat) {
    console.log(`🔄 Adapter: Converting API Event to Unified Event...`);
    this.title = apiEvent.headline;
    this.content = apiEvent.body;
    this.type = "GENERAL";
    this.urgency = this.mapPriority(apiEvent.priority);
  }

  private mapPriority(priority: string): string {
    const priorityMap: { [key: string]: string } = {
      low: "NORMAL",
      medium: "HIGH",
      high: "CRITICAL",
    };
    return priorityMap[priority] || "NORMAL";
  }
}
