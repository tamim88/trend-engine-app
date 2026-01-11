import fs from 'fs';
import path from 'path';
import cron from 'node-cron';

interface Product {
    name: string;
    original_price_cny: number;
    description: string;
    category: string;
}

// Mock Database of "New Trends" to rotate through
const MOCK_TRENDS_POOL: Product[] = [
    { name: "Holographic Keyboard", original_price_cny: 350, description: "Laser projection keyboard for any surface.", category: "smart-gadget" },
    { name: "Levitating Plant Pot", original_price_cny: 280, description: "Magnetic levitation technology for decorative plants.", category: "home-tech" },
    { name: "AI Smart Mirror", original_price_cny: 1500, description: "Touchscreen mirror with daily briefings and health stats.", category: "smart-home" },
    { name: "Drone Camera Mini", original_price_cny: 450, description: "Pocket-sized 4K drone with auto-follow mode.", category: "photography" },
    { name: "E-Ink Tablet Pro", original_price_cny: 2200, description: "Paper-like feel for digital writing and reading.", category: "productivity" },
    { name: "Bone Conduction Headphones", original_price_cny: 600, description: "Open-ear audio technology for sports.", category: "audio" },
    { name: "Smart Water Bottle", original_price_cny: 180, description: "Tracks hydration and glows to remind you to drink.", category: "health" },
    { name: "Retro Game Console", original_price_cny: 300, description: "Handheld console with 5000+ classic games.", category: "gaming" },
    { name: "Laser Measuring Tape", original_price_cny: 120, description: "Digital precision measurement tool.", category: "tools" }
];

export class TrendHunterService {
    private dataPath: string;

    constructor() {
        this.dataPath = path.join(__dirname, '../../data/products.json');
        this.initScheduler();
    }

    private initScheduler() {
        // Schedule task to run every day at midnight (0 0 * * *)
        // For demo purposes, we can also log when it runs.
        cron.schedule('0 0 * * *', () => {
            console.log('Running daily Trend Hunter task...');
            this.refreshTrends();
        });
        console.log('Trend Hunter Scheduler initialized (Daily at 00:00).');
    }

    public refreshTrends(): Product[] {
        console.log('Fetching new trends...');

        // Simulate finding 3 random "Hot" items from the pool
        const newTrends = this.getRandomTrends(3);

        this.saveProducts(newTrends);
        console.log('Trend Hunter updated products.json with 3 new items.');

        return newTrends;
    }

    private getRandomTrends(count: number): Product[] {
        const shuffled = [...MOCK_TRENDS_POOL].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    private saveProducts(products: Product[]) {
        try {
            fs.writeFileSync(this.dataPath, JSON.stringify(products, null, 2), 'utf-8');
        } catch (error) {
            console.error('Error saving products:', error);
        }
    }
}
