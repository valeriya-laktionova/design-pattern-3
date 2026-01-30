import { News, BreakingNews, SportsNews, TechNews } from "./news";

export abstract class NewsFactory {
  abstract createNews(title: string, content: string): News;

  getNewsType(): string {
    return "Unknown";
  }
}

export class BreakingNewsFactory extends NewsFactory {
  createNews(title: string, content: string): News {
    console.log(`📰 Factory: Creating Breaking News...`);
    return new BreakingNews(title, content);
  }

  getNewsType(): string {
    return "Breaking News Factory";
  }
}

export class SportsNewsFactory extends NewsFactory {
  private sport: string;

  constructor(sport: string) {
    super();
    this.sport = sport;
  }

  createNews(title: string, content: string): News {
    console.log(`⚽ Factory: Creating Sports News (${this.sport})...`);
    return new SportsNews(title, content, this.sport);
  }

  getNewsType(): string {
    return "Sports News Factory";
  }
}

export class TechNewsFactory extends NewsFactory {
  private category: string;

  constructor(category: string) {
    super();
    this.category = category;
  }

  createNews(title: string, content: string): News {
    console.log(`💻 Factory: Creating Tech News (${this.category})...`);
    return new TechNews(title, content, this.category);
  }

  getNewsType(): string {
    return "Tech News Factory";
  }
}
