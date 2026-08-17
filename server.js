const express = require('express');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello GlowUp Makeup Shop! API is running.');
});

app.get('/store-info', (req, res) => {
    res.json({
        storeName: "GlowUp Makeup Shop",
        owner: "Phiuna Mendeja Razol",
        location: "Lucena City, Philippines",
        contactNumber: "0917-123-4567",
        email: "glowupmakeup@gmail.com",
        onlineStore: true
    });
});

app.get('/products', (req, res) => {
    res.json([
        {
            id: 1,
            name: "Matte Lipstick",
            price: 199,
            category: "Lips"
        },
        {
            id: 2,
            name: "Liquid Foundation",
            price: 399,
            category: "Face"
        },
        {
            id: 3,
            name: "Blush Palette",
            price: 299,
            category: "Face"
        },
        {
            id: 4,
            name: "Eyeshadow Palette",
            price: 499,
            category: "Eyes"
        },
        {
            id: 5,
            name: "Makeup Setting Spray",
            price: 349,
            category: "Face"
        }
    ]);
});

app.get('/store-hours', (req, res) => {
    res.json({
        storeHours: {
            monday: {
                open: "9:00 AM",
                close: "6:00 PM"
            },
            tuesday: {
                open: "9:00 AM",
                close: "6:00 PM"
            },
            wednesday: {
                open: "9:00 AM",
                close: "6:00 PM"
            },
            thursday: {
                open: "9:00 AM",
                close: "6:00 PM"
            },
            friday: {
                open: "9:00 AM",
                close: "6:00 PM"
            },
            saturday: {
                open: "10:00 AM",
                close: "5:00 PM"
            },
            sunday: {
                open: "Closed",
                close: "Closed"
            }
        }
    });
});


app.get('/services', (req, res) => {
    res.json([
        "Online Ordering",
        "Cash on Delivery",
        "Same-Day Delivery",
        "Gift Wrapping",
        "Makeup Product Recommendations"
    ]);
});

app.get('/promo', (req, res) => {
    res.json({
        currentPromotion: {
            name: "GlowUp Summer Sale",
            discount: "20%",
            minimumPurchase: 500,
            freeShipping: true
        },
        specialOffers: [
            "Buy 2 lip products and get 10% off",
            "Free shipping for orders over ₱1,000",
            "Free makeup pouch for orders over ₱1,500"
        ]
    });
});

app.get('/categories', (req, res) => {
    res.json([
        "Lips",
        "Face",
        "Eyes",
        "Makeup Tools",
        "Skincare"
    ]);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});