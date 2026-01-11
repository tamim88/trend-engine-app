import { useState, useEffect } from 'react'
import './App.css'

interface EnrichedProduct {
    name: string;
    original_price_cny: number;
    description: string;
    category: string;
    calculated_duty: number;
    calculated_margin: number;
    final_price_cad: number;
}

function App() {
    const [products, setProducts] = useState<EnrichedProduct[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data)
                setLoading(false)
            })
            .catch(err => {
                console.error("Failed to fetch products", err)
                setLoading(false)
            })
    }, [])

    return (
        <div className="dashboard">
            <header className="header">
                <h1>Trend-to-Market Engine</h1>
                <p>Logistics Agent Active | Target Margin: 40% | Duty: 13%</p>
            </header>

            <main className="grid">
                {loading ? (
                    <div className="loading">Loading Market Data...</div>
                ) : (
                    products.map((product, index) => (
                        <div key={index} className="card">
                            <div className="card-header">
                                <span className="category">{product.category}</span>
                                <h2>{product.name}</h2>
                            </div>
                            <p className="description">{product.description}</p>

                            <div className="metrics">
                                <div className="metric-row">
                                    <span>Original (CNY):</span>
                                    <span>¥{product.original_price_cny}</span>
                                </div>
                                <div className="metric-row duty">
                                    <span>Duty (13%):</span>
                                    <span>+${product.calculated_duty} CAD</span>
                                </div>
                                <div className="metric-row margin">
                                    <span>Margin (40%):</span>
                                    <span>+${product.calculated_margin} CAD</span>
                                </div>
                                <div className="divider"></div>
                                <div className="metric-row total">
                                    <span>Final Price (CAD):</span>
                                    <span className="price">${product.final_price_cad}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </main>
        </div>
    )
}

export default App
