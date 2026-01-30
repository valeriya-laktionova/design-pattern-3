import { DefaultNewsFactory } from "./factories";
import {
  NewsPublisher,
  UserSubscriber,
  AdminSubscriber,
  LogSubscriber,
} from "./observers";
import { RSSFeedAdapter, APIEventAdapter } from "./adapters";

function main() {
  console.log("\n");
  console.log("╔".padEnd(60, "═") + "╗");
  console.log(
    "║ News Management System - Design Patterns Demonstration".padEnd(59) + "║"
  );
  console.log("╚".padEnd(60, "═") + "╝");
  console.log("\n");

  console.log("┌─── PART 1: ABSTRACT FACTORY PATTERN ────────────────────┐");
  console.log("│ Creating different types of news using abstract factory  │\n");

  const newsFactory = new DefaultNewsFactory(
    "Football",
    "Artificial Intelligence"
  );

  const breakingNews = newsFactory.createBreakingNews(
    "Major Discovery",
    "Scientists announce breakthrough in quantum computing research"
  );

  const sportsNews = newsFactory.createSportsNews(
    "Championship Final",
    "Team A wins the championship in a thrilling match against Team B"
  );

  const techNews = newsFactory.createTechNews(
    "AI Revolution",
    "New AI model achieves unprecedented performance in language tasks"
  );

  console.log("\n");

  console.log("┌─── PART 2: OBSERVER PATTERN ──────────────────────────────┐");
  console.log("│ Setting up subscribers to receive news notifications     │\n");

  const publisher = new NewsPublisher();

  const user1 = new UserSubscriber("John");
  const user2 = new UserSubscriber("Alice");
  const admin = new AdminSubscriber("ADMIN-001");
  const logger = new LogSubscriber();

  publisher.attach(user1);
  publisher.attach(user2);
  publisher.attach(admin);
  publisher.attach(logger);

  console.log("\n");

  publisher.publishNews(breakingNews);

  console.log("\n");
  publisher.publishNews(sportsNews);

  console.log("\n");

  console.log("┌─── PART 3: ADAPTER PATTERN ────────────────────────────────┐");
  console.log("│ Adapting different event formats to unified system        │\n");

  const rssEvent = {
    title: "Breaking News from Reuters",
    description:
      "Global markets show strong recovery after policy announcement",
    pubDate: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    category: "Finance",
  };

  const adaptedRssEvent = new RSSFeedAdapter(rssEvent);

  console.log("\n");

  const apiEvent = {
    headline: "New Smartphone Released",
    body:
      "Company unveils latest flagship smartphone with advanced features",
    timestamp: Date.now() - 5 * 60 * 1000,
    priority: "high" as const,
  };

  const adaptedApiEvent = new APIEventAdapter(apiEvent);

  console.log("\n");

  publisher.publishNews(adaptedRssEvent);

  console.log("\n");
  publisher.publishNews(adaptedApiEvent);

  console.log("\n");

  console.log("┌─── Detaching User 'John' from notifications ───────────────┐");
  publisher.detach(user1);

  console.log("\n");
  console.log("Publishing Tech News (John will not receive this):");
  publisher.publishNews(techNews);

  console.log("\n");
  console.log("╔".padEnd(60, "═") + "╗");
  console.log(
    "║ Demonstration Complete - All patterns successfully demonstrated".padEnd(59) +
      "║"
  );
  console.log("╚".padEnd(60, "═") + "╝");
  console.log("\n");
}

main();
