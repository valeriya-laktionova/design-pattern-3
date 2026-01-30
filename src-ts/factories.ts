import { News, BreakingNews, SportsNews, TechNews } from "./news";

export abstract class NewsFactory {
  abstract createBreakingNews(title: string, content: string): News;
  abstract createSportsNews(title: string, content: string): News;
  abstract createTechNews(title: string, content: string): News;

  getFactoryType(): string {
    return "Abstract News Factory";
  }
}

export class DefaultNewsFactory extends NewsFactory {
  private sport: string;
  private techCategory: string;

  constructor(sport: string, techCategory: string) {
    super();
    this.sport = sport;
    this.techCategory = techCategory;
  }

  createBreakingNews(title: string, content: string): News {
    console.log("📰 AbstractFactory: Creating Breaking News");
    return new BreakingNews(title, content);
  }

  createSportsNews(title: string, content: string): News {
    console.log(`⚽ AbstractFactory: Creating Sports News (${this.sport})`);
    return new SportsNews(title, content, this.sport);
  }

  createTechNews(title: string, content: string): News {
    console.log(`💻 AbstractFactory: Creating Tech News (${this.techCategory})`);
    return new TechNews(title, content, this.techCategory);
  }
}
