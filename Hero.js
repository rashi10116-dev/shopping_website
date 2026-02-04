const Hero = () =>{
    return(
        <div className="hero-content">
            <div className="hero-text">
                <p className="rating">★★★★★ Trusted by 50,000+ customers</p>
                <h2>Shop Smarter,
                <span>Live Better</span>
                </h2>
                <p className="hero-description">
                Discover premium electronics and gadgets at unbeatable prices.
                Experience quality, innovation, and style with every purchase.
                </p>

                <div className="hero-buttons">
                    <button>Explore Products</button>
                    <button>Join 50K+ Customers</button>
                </div>

                <div className="hero-stats">
                    <div className="stat">
                        <h3>1000+</h3>
                        <p>Products</p>
                    </div>

                    <div className="stat">
                        <h3>50K+</h3>
                        <p>Happy Customers</p>
                    </div>

                    <div className="stat">
                        <h3>4.8/5</h3>
                        <p>Rating</p>
                    </div>
                </div>
            </div>
            <div className="hero-card">
                <h3>Premium Quality</h3>
                <p>Curated collection of the best products</p>
            </div>
        </div>
    );
}

export default Hero;