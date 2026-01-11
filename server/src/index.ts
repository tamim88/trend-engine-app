import express, { Request, Response } from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { TrendHunterService } from './services/trendHunter';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Initialize Services
const trendHunter = new TrendHunterService();

interface Product {
    name: string;
    original_price_cny: number;
    description: string;
    category: string;
}

interface EnrichedProduct extends Product {
    calculated_duty: number;
    calculated_margin: number;
    final_price_cad: number;
}

// Logistics Constants
const DUTY_RATE = 0.13;
const TARGET_MARGIN = 0.40;
const CNY_TO_CAD_RATE = 0.19; // Approximate exchange rate

const getProducts = (): Product[] => {
    const dataPath = path.join(__dirname, '../data/products.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(rawData);
};

app.get('/', (req: Request, res: Response) => {
    res.send('Trend-to-Market Logistics Agent API is running. Check /api/products');
});

app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'Trend-To-Market Logistics Agent' });
});

app.get('/api/products', (req: Request, res: Response) => {
    try {
        const products = getProducts();

        // Logistics Agent Logic
        const enrichedProducts: EnrichedProduct[] = products.map(product => {
            const basePriceCad = product.original_price_cny * CNY_TO_CAD_RATE;
            const duty = basePriceCad * DUTY_RATE;
            const landedCost = basePriceCad + duty;
            // Price = Cost / (1 - Margin) to achieve target margin on sell price
            // Or Price = Cost * (1 + Markup). Margin usually implies (Price - Cost) / Price.
            // Let's assume User meant Markup or Profit Margin on Cost? 
            // "Target Margin 40%" usually means Gross Margin = 40%, so Price = Cost / (1 - 0.40).

            const sellingPrice = landedCost / (1 - TARGET_MARGIN);
            const profit = sellingPrice - landedCost;

            return {
                ...product,
                calculated_duty: parseFloat(duty.toFixed(2)),
                calculated_margin: parseFloat(profit.toFixed(2)),
                final_price_cad: parseFloat(sellingPrice.toFixed(2))
            };
        });

        res.json(enrichedProducts);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Manual Trigger for Trend Hunter
app.post('/api/trends/refresh', (req: Request, res: Response) => {
    try {
        const newTrends = trendHunter.refreshTrends();
        res.json({ message: 'Trend Hunter triggered successfully', new_trends: newTrends });
    } catch (error) {
        console.error('Trend Hunter failed:', error);
        res.status(500).json({ error: 'Failed to update trends' });
    }
});

app.listen(port, () => {
    console.log(`Logistics Agent Server running at http://localhost:${port}`);
});
