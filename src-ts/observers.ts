import { News } from "./news";
import { UnifiedNewsEvent } from "./adapters";


export interface NewsObserver {
  update(news: News | UnifiedNewsEvent): void;
}


export class UserSubscriber implements NewsObserver {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  update(news: News | UnifiedNewsEvent): void {
    console.log(`👤 User "${this.name}" received notification:`);
    if (news instanceof News) {
      console.log(`   → ${news.getDetails()}`);
    } else {
      console.log(
        `   → [${(news as UnifiedNewsEvent).type}] ${(news as UnifiedNewsEvent).title}`
      );
    }
  }
}

export class AdminSubscriber implements NewsObserver {
  private adminId: string;

  constructor(adminId: string) {
    this.adminId = adminId;
  }

  update(news: News | UnifiedNewsEvent): void {
    console.log(`🔐 Admin (${this.adminId}) received notification:`);
    if (news instanceof News) {
      console.log(`   → Full Details: ${news.toString().replace(/\n/g, "\n   ")}`);
      console.log(`   → Urgency Level: ${news.getUrgency()}`);
    } else {
      console.log(`   → [${(news as UnifiedNewsEvent).type}] ${(news as UnifiedNewsEvent).title}`);
      console.log(`   → Urgency: ${(news as UnifiedNewsEvent).urgency}`);
    }
  }
}

export class LogSubscriber implements NewsObserver {
  update(news: News | UnifiedNewsEvent): void {
    console.log(`📝 [LOG] News event logged at ${new Date().toLocaleTimeString()}`);
    if (news instanceof News) {
      console.log(`   → ${news.getDetails()}`);
    } else {
      console.log(`   → ${(news as UnifiedNewsEvent).title}`);
    }
  }
}


export class NewsPublisher {
  private observers: NewsObserver[] = [];


  attach(observer: NewsObserver): void {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
      console.log(`✅ Observer attached. Total observers: ${this.observers.length}\n`);
    }
  }


  detach(observer: NewsObserver): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
      console.log(` Observer detached. Total observers: ${this.observers.length}\n`);
    }
  }

 
  notifyObservers(news: News | UnifiedNewsEvent): void {
    console.log(`\n📢 Broadcasting to ${this.observers.length} subscribers...\n`);
    this.observers.forEach((observer) => observer.update(news));
  }

  
  publishNews(news: News | UnifiedNewsEvent): void {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`Publishing News...`);
    console.log(`${"=".repeat(60)}\n`);
    this.notifyObservers(news);
  }
}
