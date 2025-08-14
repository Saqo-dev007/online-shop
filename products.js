const products = [
    {
        "id": 1,
        "brand": "nike",
        "description": "Cap for men, color black, size XXL, 100% polyester",
        "images": [
            "https://example.com/images/img1_a.jpg",
            "https://example.com/images/img1_b.jpg",
            "https://example.com/images/img1_c.jpg"
        ],
        "meta keys": [
            "nike",
            "cap",
            "black cap"
        ],
        "weight": 0.09,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 19.99,
        "sale": 10,
        "rating": 4.98,
        "stock": 1000
    },
    {
        "id": 2,
        "brand": "adidas",
        "description": "Jacket for women, color orange, size XXL, 100% silk",
        "images": [
            "https://example.com/images/img2_a.jpg",
            "https://example.com/images/img2_b.jpg",
            "https://example.com/images/img2_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "jacket",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 10,
        "rating": 3.7,
        "stock": 300
    },
    {
        "id": 3,
        "brand": "levi's",
        "description": "Socks for women, color black, size M, 100% leather",
        "images": [
            "https://example.com/images/img3_a.jpg",
            "https://example.com/images/img3_b.jpg",
            "https://example.com/images/img3_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "socks",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 15,
        "rating": 3.8,
        "stock": 400
    },
    {
        "id": 4,
        "brand": "zara",
        "description": "Jacket for men, color gray, size S, 100% silk",
        "images": [
            "https://example.com/images/img4_a.jpg",
            "https://example.com/images/img4_b.jpg",
            "https://example.com/images/img4_c.jpg"
        ],
        "meta keys": [
            "zara",
            "jacket",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 0,
        "rating": 3.9,
        "stock": 500
    },
    {
        "id": 5,
        "brand": "under armour",
        "description": "Shoes for women, color yellow, size M, 100% leather",
        "images": [
            "https://example.com/images/img5_a.jpg",
            "https://example.com/images/img5_b.jpg",
            "https://example.com/images/img5_c.jpg"
        ],
        "meta keys": [
            "under armour",
            "shoes",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 5,
        "rating": 4.0,
        "stock": 600
    },
    {
        "id": 6,
        "brand": "under armour",
        "description": "Watch for unisex, color orange, size M, 100% cotton",
        "images": [
            "https://example.com/images/img6_a.jpg",
            "https://example.com/images/img6_b.jpg",
            "https://example.com/images/img6_c.jpg"
        ],
        "meta keys": [
            "under armour",
            "watch",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.04,
            "height": 0.02
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 10,
        "rating": 4.1,
        "stock": 700
    },
    {
        "id": 7,
        "brand": "nike",
        "description": "Shorts for men, color purple, size XXL, 100% silk",
        "images": [
            "https://example.com/images/img7_a.jpg",
            "https://example.com/images/img7_b.jpg",
            "https://example.com/images/img7_c.jpg"
        ],
        "meta keys": [
            "nike",
            "shorts",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.05,
            "height": 0.03
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 15,
        "rating": 4.2,
        "stock": 800
    },
    {
        "id": 8,
        "brand": "new balance",
        "description": "Backpack for unisex, color purple, size XS, 100% cotton",
        "images": [
            "https://example.com/images/img8_a.jpg",
            "https://example.com/images/img8_b.jpg",
            "https://example.com/images/img8_c.jpg"
        ],
        "meta keys": [
            "new balance",
            "backpack",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 0,
        "rating": 4.3,
        "stock": 900
    },
    {
        "id": 9,
        "brand": "new balance",
        "description": "Shoes for unisex, color gray, size XXL, 100% silk",
        "images": [
            "https://example.com/images/img9_a.jpg",
            "https://example.com/images/img9_b.jpg",
            "https://example.com/images/img9_c.jpg"
        ],
        "meta keys": [
            "new balance",
            "shoes",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 5,
        "rating": 4.4,
        "stock": 1000
    },
    {
        "id": 10,
        "brand": "zara",
        "description": "Jeans for women, color green, size M, 100% silk",
        "images": [
            "https://example.com/images/img10_a.jpg",
            "https://example.com/images/img10_b.jpg",
            "https://example.com/images/img10_c.jpg"
        ],
        "meta keys": [
            "zara",
            "jeans",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.05,
            "height": 0.02
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 10,
        "rating": 4.5,
        "stock": 100
    },
    {
        "id": 11,
        "brand": "under armour",
        "description": "Shoes for unisex, color white, size XXL, 100% wool",
        "images": [
            "https://example.com/images/img11_a.jpg",
            "https://example.com/images/img11_b.jpg",
            "https://example.com/images/img11_c.jpg"
        ],
        "meta keys": [
            "under armour",
            "shoes",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.06,
            "height": 0.03
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 15,
        "rating": 4.6,
        "stock": 200
    },
    {
        "id": 12,
        "brand": "levi's",
        "description": "Shoes for unisex, color orange, size S, 100% wool",
        "images": [
            "https://example.com/images/img12_a.jpg",
            "https://example.com/images/img12_b.jpg",
            "https://example.com/images/img12_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "shoes",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 0,
        "rating": 4.7,
        "stock": 300
    },
    {
        "id": 13,
        "brand": "under armour",
        "description": "Socks for men, color gray, size XS, 100% leather",
        "images": [
            "https://example.com/images/img13_a.jpg",
            "https://example.com/images/img13_b.jpg",
            "https://example.com/images/img13_c.jpg"
        ],
        "meta keys": [
            "under armour",
            "socks",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 5,
        "rating": 4.8,
        "stock": 400
    },
    {
        "id": 14,
        "brand": "levi's",
        "description": "Shorts for men, color purple, size L, 100% polyester",
        "images": [
            "https://example.com/images/img14_a.jpg",
            "https://example.com/images/img14_b.jpg",
            "https://example.com/images/img14_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "shorts",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 10,
        "rating": 4.9,
        "stock": 500
    },
    {
        "id": 15,
        "brand": "nike",
        "description": "Jacket for women, color purple, size XXL, 100% silk",
        "images": [
            "https://example.com/images/img15_a.jpg",
            "https://example.com/images/img15_b.jpg",
            "https://example.com/images/img15_c.jpg"
        ],
        "meta keys": [
            "nike",
            "jacket",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 15,
        "rating": 3.5,
        "stock": 600
    },
    {
        "id": 16,
        "brand": "gucci",
        "description": "Jeans for women, color yellow, size XL, 100% silk",
        "images": [
            "https://example.com/images/img16_a.jpg",
            "https://example.com/images/img16_b.jpg",
            "https://example.com/images/img16_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "jeans",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 0,
        "rating": 3.6,
        "stock": 700
    },
    {
        "id": 17,
        "brand": "new balance",
        "description": "Backpack for women, color brown, size S, 100% wool",
        "images": [
            "https://example.com/images/img17_a.jpg",
            "https://example.com/images/img17_b.jpg",
            "https://example.com/images/img17_c.jpg"
        ],
        "meta keys": [
            "new balance",
            "backpack",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 5,
        "rating": 3.7,
        "stock": 800
    },
    {
        "id": 18,
        "brand": "levi's",
        "description": "Socks for unisex, color white, size L, 100% nylon",
        "images": [
            "https://example.com/images/img18_a.jpg",
            "https://example.com/images/img18_b.jpg",
            "https://example.com/images/img18_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "socks",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.04,
            "height": 0.02
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 10,
        "rating": 3.8,
        "stock": 900
    },
    {
        "id": 19,
        "brand": "h&m",
        "description": "Backpack for women, color black, size XL, 100% wool",
        "images": [
            "https://example.com/images/img19_a.jpg",
            "https://example.com/images/img19_b.jpg",
            "https://example.com/images/img19_c.jpg"
        ],
        "meta keys": [
            "h&m",
            "backpack",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.05,
            "height": 0.03
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 15,
        "rating": 3.9,
        "stock": 1000
    },
    {
        "id": 20,
        "brand": "reebok",
        "description": "Socks for men, color blue, size XL, 100% nylon",
        "images": [
            "https://example.com/images/img20_a.jpg",
            "https://example.com/images/img20_b.jpg",
            "https://example.com/images/img20_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "socks",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 0,
        "rating": 4.0,
        "stock": 100
    },
    {
        "id": 21,
        "brand": "adidas",
        "description": "Shoes for men, color red, size XXL, 100% wool",
        "images": [
            "https://example.com/images/img21_a.jpg",
            "https://example.com/images/img21_b.jpg",
            "https://example.com/images/img21_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "shoes",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 5,
        "rating": 4.1,
        "stock": 200
    },
    {
        "id": 22,
        "brand": "zara",
        "description": "Jeans for women, color white, size XS, 100% silk",
        "images": [
            "https://example.com/images/img22_a.jpg",
            "https://example.com/images/img22_b.jpg",
            "https://example.com/images/img22_c.jpg"
        ],
        "meta keys": [
            "zara",
            "jeans",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.05,
            "height": 0.02
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 10,
        "rating": 4.2,
        "stock": 300
    },
    {
        "id": 23,
        "brand": "gucci",
        "description": "Jacket for unisex, color white, size S, 100% cotton",
        "images": [
            "https://example.com/images/img23_a.jpg",
            "https://example.com/images/img23_b.jpg",
            "https://example.com/images/img23_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "jacket",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.06,
            "height": 0.03
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 15,
        "rating": 4.3,
        "stock": 400
    },
    {
        "id": 24,
        "brand": "reebok",
        "description": "Sweater for women, color gray, size L, 100% silk",
        "images": [
            "https://example.com/images/img24_a.jpg",
            "https://example.com/images/img24_b.jpg",
            "https://example.com/images/img24_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "sweater",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 0,
        "rating": 4.4,
        "stock": 500
    },
    {
        "id": 25,
        "brand": "nike",
        "description": "Jacket for women, color blue, size XL, 100% cotton",
        "images": [
            "https://example.com/images/img25_a.jpg",
            "https://example.com/images/img25_b.jpg",
            "https://example.com/images/img25_c.jpg"
        ],
        "meta keys": [
            "nike",
            "jacket",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 5,
        "rating": 4.5,
        "stock": 600
    },
    {
        "id": 26,
        "brand": "reebok",
        "description": "T-shirt for men, color blue, size XL, 100% nylon",
        "images": [
            "https://example.com/images/img26_a.jpg",
            "https://example.com/images/img26_b.jpg",
            "https://example.com/images/img26_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "t-shirt",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 10,
        "rating": 4.6,
        "stock": 700
    },
    {
        "id": 27,
        "brand": "levi's",
        "description": "Watch for unisex, color yellow, size L, 100% wool",
        "images": [
            "https://example.com/images/img27_a.jpg",
            "https://example.com/images/img27_b.jpg",
            "https://example.com/images/img27_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "watch",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 15,
        "rating": 4.7,
        "stock": 800
    },
    {
        "id": 28,
        "brand": "gucci",
        "description": "Cap for unisex, color brown, size M, 100% wool",
        "images": [
            "https://example.com/images/img28_a.jpg",
            "https://example.com/images/img28_b.jpg",
            "https://example.com/images/img28_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "cap",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 0,
        "rating": 4.8,
        "stock": 900
    },
    {
        "id": 29,
        "brand": "gucci",
        "description": "T-shirt for women, color orange, size XS, 100% silk",
        "images": [
            "https://example.com/images/img29_a.jpg",
            "https://example.com/images/img29_b.jpg",
            "https://example.com/images/img29_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "t-shirt",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 5,
        "rating": 4.9,
        "stock": 1000
    },
    {
        "id": 30,
        "brand": "zara",
        "description": "Cap for men, color green, size XS, 100% wool",
        "images": [
            "https://example.com/images/img30_a.jpg",
            "https://example.com/images/img30_b.jpg",
            "https://example.com/images/img30_c.jpg"
        ],
        "meta keys": [
            "zara",
            "cap",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.04,
            "height": 0.02
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 10,
        "rating": 3.5,
        "stock": 100
    },
    {
        "id": 31,
        "brand": "puma",
        "description": "Shorts for women, color black, size XL, 100% silk",
        "images": [
            "https://example.com/images/img31_a.jpg",
            "https://example.com/images/img31_b.jpg",
            "https://example.com/images/img31_c.jpg"
        ],
        "meta keys": [
            "puma",
            "shorts",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.05,
            "height": 0.03
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 15,
        "rating": 3.6,
        "stock": 200
    },
    {
        "id": 32,
        "brand": "levi's",
        "description": "T-shirt for men, color orange, size XL, 100% polyester",
        "images": [
            "https://example.com/images/img32_a.jpg",
            "https://example.com/images/img32_b.jpg",
            "https://example.com/images/img32_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "t-shirt",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 0,
        "rating": 3.7,
        "stock": 300
    },
    {
        "id": 33,
        "brand": "gucci",
        "description": "Jacket for men, color orange, size S, 100% cotton",
        "images": [
            "https://example.com/images/img33_a.jpg",
            "https://example.com/images/img33_b.jpg",
            "https://example.com/images/img33_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "jacket",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 5,
        "rating": 3.8,
        "stock": 400
    },
    {
        "id": 34,
        "brand": "new balance",
        "description": "Sweater for women, color purple, size S, 100% silk",
        "images": [
            "https://example.com/images/img34_a.jpg",
            "https://example.com/images/img34_b.jpg",
            "https://example.com/images/img34_c.jpg"
        ],
        "meta keys": [
            "new balance",
            "sweater",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.05,
            "height": 0.02
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 10,
        "rating": 3.9,
        "stock": 500
    },
    {
        "id": 35,
        "brand": "under armour",
        "description": "Socks for unisex, color blue, size XL, 100% leather",
        "images": [
            "https://example.com/images/img35_a.jpg",
            "https://example.com/images/img35_b.jpg",
            "https://example.com/images/img35_c.jpg"
        ],
        "meta keys": [
            "under armour",
            "socks",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.06,
            "height": 0.03
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 15,
        "rating": 4.0,
        "stock": 600
    },
    {
        "id": 36,
        "brand": "gucci",
        "description": "Cap for unisex, color purple, size XL, 100% leather",
        "images": [
            "https://example.com/images/img36_a.jpg",
            "https://example.com/images/img36_b.jpg",
            "https://example.com/images/img36_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "cap",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 0,
        "rating": 4.1,
        "stock": 700
    },
    {
        "id": 37,
        "brand": "reebok",
        "description": "Cap for unisex, color blue, size XS, 100% cotton",
        "images": [
            "https://example.com/images/img37_a.jpg",
            "https://example.com/images/img37_b.jpg",
            "https://example.com/images/img37_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "cap",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 5,
        "rating": 4.2,
        "stock": 800
    },
    {
        "id": 38,
        "brand": "adidas",
        "description": "Shoes for women, color yellow, size XXL, 100% cotton",
        "images": [
            "https://example.com/images/img38_a.jpg",
            "https://example.com/images/img38_b.jpg",
            "https://example.com/images/img38_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "shoes",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 10,
        "rating": 4.3,
        "stock": 900
    },
    {
        "id": 39,
        "brand": "gucci",
        "description": "Socks for women, color green, size XXL, 100% leather",
        "images": [
            "https://example.com/images/img39_a.jpg",
            "https://example.com/images/img39_b.jpg",
            "https://example.com/images/img39_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "socks",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 15,
        "rating": 4.4,
        "stock": 1000
    },
    {
        "id": 40,
        "brand": "adidas",
        "description": "Watch for unisex, color black, size M, 100% wool",
        "images": [
            "https://example.com/images/img40_a.jpg",
            "https://example.com/images/img40_b.jpg",
            "https://example.com/images/img40_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "watch",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 0,
        "rating": 4.5,
        "stock": 100
    },
    {
        "id": 41,
        "brand": "levi's",
        "description": "Shoes for men, color purple, size XXL, 100% silk",
        "images": [
            "https://example.com/images/img41_a.jpg",
            "https://example.com/images/img41_b.jpg",
            "https://example.com/images/img41_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "shoes",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 5,
        "rating": 4.6,
        "stock": 200
    },
    {
        "id": 42,
        "brand": "h&m",
        "description": "T-shirt for women, color blue, size M, 100% silk",
        "images": [
            "https://example.com/images/img42_a.jpg",
            "https://example.com/images/img42_b.jpg",
            "https://example.com/images/img42_c.jpg"
        ],
        "meta keys": [
            "h&m",
            "t-shirt",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.04,
            "height": 0.02
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 10,
        "rating": 4.7,
        "stock": 300
    },
    {
        "id": 43,
        "brand": "nike",
        "description": "Shoes for men, color red, size S, 100% leather",
        "images": [
            "https://example.com/images/img43_a.jpg",
            "https://example.com/images/img43_b.jpg",
            "https://example.com/images/img43_c.jpg"
        ],
        "meta keys": [
            "nike",
            "shoes",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.05,
            "height": 0.03
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 15,
        "rating": 4.8,
        "stock": 400
    },
    {
        "id": 44,
        "brand": "gucci",
        "description": "Cap for women, color white, size L, 100% leather",
        "images": [
            "https://example.com/images/img44_a.jpg",
            "https://example.com/images/img44_b.jpg",
            "https://example.com/images/img44_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "cap",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 0,
        "rating": 4.9,
        "stock": 500
    },
    {
        "id": 45,
        "brand": "levi's",
        "description": "Shorts for unisex, color brown, size XL, 100% polyester",
        "images": [
            "https://example.com/images/img45_a.jpg",
            "https://example.com/images/img45_b.jpg",
            "https://example.com/images/img45_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "shorts",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 5,
        "rating": 3.5,
        "stock": 600
    },
    {
        "id": 46,
        "brand": "adidas",
        "description": "Jacket for women, color brown, size M, 100% polyester",
        "images": [
            "https://example.com/images/img46_a.jpg",
            "https://example.com/images/img46_b.jpg",
            "https://example.com/images/img46_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "jacket",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.05,
            "height": 0.02
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 10,
        "rating": 3.6,
        "stock": 700
    },
    {
        "id": 47,
        "brand": "adidas",
        "description": "Backpack for unisex, color purple, size XXL, 100% nylon",
        "images": [
            "https://example.com/images/img47_a.jpg",
            "https://example.com/images/img47_b.jpg",
            "https://example.com/images/img47_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "backpack",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.06,
            "height": 0.03
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 15,
        "rating": 3.7,
        "stock": 800
    },
    {
        "id": 48,
        "brand": "puma",
        "description": "T-shirt for unisex, color orange, size XXL, 100% silk",
        "images": [
            "https://example.com/images/img48_a.jpg",
            "https://example.com/images/img48_b.jpg",
            "https://example.com/images/img48_c.jpg"
        ],
        "meta keys": [
            "puma",
            "t-shirt",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 0,
        "rating": 3.8,
        "stock": 900
    },
    {
        "id": 49,
        "brand": "under armour",
        "description": "Jacket for unisex, color white, size L, 100% silk",
        "images": [
            "https://example.com/images/img49_a.jpg",
            "https://example.com/images/img49_b.jpg",
            "https://example.com/images/img49_c.jpg"
        ],
        "meta keys": [
            "under armour",
            "jacket",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 5,
        "rating": 3.9,
        "stock": 1000
    },
    {
        "id": 50,
        "brand": "puma",
        "description": "Backpack for men, color orange, size XXL, 100% polyester",
        "images": [
            "https://example.com/images/img50_a.jpg",
            "https://example.com/images/img50_b.jpg",
            "https://example.com/images/img50_c.jpg"
        ],
        "meta keys": [
            "puma",
            "backpack",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 10,
        "rating": 4.0,
        "stock": 100
    },
    {
        "id": 51,
        "brand": "reebok",
        "description": "Watch for men, color yellow, size XL, 100% silk",
        "images": [
            "https://example.com/images/img51_a.jpg",
            "https://example.com/images/img51_b.jpg",
            "https://example.com/images/img51_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "watch",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 15,
        "rating": 4.1,
        "stock": 200
    },
    {
        "id": 52,
        "brand": "new balance",
        "description": "T-shirt for men, color purple, size S, 100% wool",
        "images": [
            "https://example.com/images/img52_a.jpg",
            "https://example.com/images/img52_b.jpg",
            "https://example.com/images/img52_c.jpg"
        ],
        "meta keys": [
            "new balance",
            "t-shirt",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 0,
        "rating": 4.2,
        "stock": 300
    },
    {
        "id": 53,
        "brand": "nike",
        "description": "Socks for women, color brown, size L, 100% polyester",
        "images": [
            "https://example.com/images/img53_a.jpg",
            "https://example.com/images/img53_b.jpg",
            "https://example.com/images/img53_c.jpg"
        ],
        "meta keys": [
            "nike",
            "socks",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 5,
        "rating": 4.3,
        "stock": 400
    },
    {
        "id": 54,
        "brand": "reebok",
        "description": "Socks for women, color orange, size XL, 100% leather",
        "images": [
            "https://example.com/images/img54_a.jpg",
            "https://example.com/images/img54_b.jpg",
            "https://example.com/images/img54_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "socks",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.04,
            "height": 0.02
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 10,
        "rating": 4.4,
        "stock": 500
    },
    {
        "id": 55,
        "brand": "levi's",
        "description": "Cap for unisex, color white, size XXL, 100% polyester",
        "images": [
            "https://example.com/images/img55_a.jpg",
            "https://example.com/images/img55_b.jpg",
            "https://example.com/images/img55_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "cap",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.05,
            "height": 0.03
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 15,
        "rating": 4.5,
        "stock": 600
    },
    {
        "id": 56,
        "brand": "gucci",
        "description": "Shoes for men, color yellow, size XS, 100% cotton",
        "images": [
            "https://example.com/images/img56_a.jpg",
            "https://example.com/images/img56_b.jpg",
            "https://example.com/images/img56_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "shoes",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 0,
        "rating": 4.6,
        "stock": 700
    },
    {
        "id": 57,
        "brand": "nike",
        "description": "Backpack for women, color green, size L, 100% polyester",
        "images": [
            "https://example.com/images/img57_a.jpg",
            "https://example.com/images/img57_b.jpg",
            "https://example.com/images/img57_c.jpg"
        ],
        "meta keys": [
            "nike",
            "backpack",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 5,
        "rating": 4.7,
        "stock": 800
    },
    {
        "id": 58,
        "brand": "gucci",
        "description": "Watch for unisex, color orange, size L, 100% wool",
        "images": [
            "https://example.com/images/img58_a.jpg",
            "https://example.com/images/img58_b.jpg",
            "https://example.com/images/img58_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "watch",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.05,
            "height": 0.02
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 10,
        "rating": 4.8,
        "stock": 900
    },
    {
        "id": 59,
        "brand": "reebok",
        "description": "Sweater for men, color yellow, size M, 100% wool",
        "images": [
            "https://example.com/images/img59_a.jpg",
            "https://example.com/images/img59_b.jpg",
            "https://example.com/images/img59_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "sweater",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.06,
            "height": 0.03
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 15,
        "rating": 4.9,
        "stock": 1000
    },
    {
        "id": 60,
        "brand": "new balance",
        "description": "Jeans for men, color white, size XS, 100% wool",
        "images": [
            "https://example.com/images/img60_a.jpg",
            "https://example.com/images/img60_b.jpg",
            "https://example.com/images/img60_c.jpg"
        ],
        "meta keys": [
            "new balance",
            "jeans",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 0,
        "rating": 3.5,
        "stock": 100
    },
    {
        "id": 61,
        "brand": "levi's",
        "description": "Socks for unisex, color white, size L, 100% nylon",
        "images": [
            "https://example.com/images/img61_a.jpg",
            "https://example.com/images/img61_b.jpg",
            "https://example.com/images/img61_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "socks",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 5,
        "rating": 3.6,
        "stock": 200
    },
    {
        "id": 62,
        "brand": "levi's",
        "description": "Shorts for women, color red, size M, 100% polyester",
        "images": [
            "https://example.com/images/img62_a.jpg",
            "https://example.com/images/img62_b.jpg",
            "https://example.com/images/img62_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "shorts",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 10,
        "rating": 3.7,
        "stock": 300
    },
    {
        "id": 63,
        "brand": "h&m",
        "description": "T-shirt for unisex, color orange, size XL, 100% nylon",
        "images": [
            "https://example.com/images/img63_a.jpg",
            "https://example.com/images/img63_b.jpg",
            "https://example.com/images/img63_c.jpg"
        ],
        "meta keys": [
            "h&m",
            "t-shirt",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 15,
        "rating": 3.8,
        "stock": 400
    },
    {
        "id": 64,
        "brand": "levi's",
        "description": "Socks for women, color orange, size XL, 100% wool",
        "images": [
            "https://example.com/images/img64_a.jpg",
            "https://example.com/images/img64_b.jpg",
            "https://example.com/images/img64_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "socks",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 0,
        "rating": 3.9,
        "stock": 500
    },
    {
        "id": 65,
        "brand": "levi's",
        "description": "Sweater for women, color gray, size S, 100% silk",
        "images": [
            "https://example.com/images/img65_a.jpg",
            "https://example.com/images/img65_b.jpg",
            "https://example.com/images/img65_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "sweater",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 5,
        "rating": 4.0,
        "stock": 600
    },
    {
        "id": 66,
        "brand": "levi's",
        "description": "Socks for unisex, color black, size L, 100% silk",
        "images": [
            "https://example.com/images/img66_a.jpg",
            "https://example.com/images/img66_b.jpg",
            "https://example.com/images/img66_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "socks",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.04,
            "height": 0.02
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 10,
        "rating": 4.1,
        "stock": 700
    },
    {
        "id": 67,
        "brand": "gucci",
        "description": "Shoes for women, color orange, size XS, 100% nylon",
        "images": [
            "https://example.com/images/img67_a.jpg",
            "https://example.com/images/img67_b.jpg",
            "https://example.com/images/img67_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "shoes",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.05,
            "height": 0.03
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 15,
        "rating": 4.2,
        "stock": 800
    },
    {
        "id": 68,
        "brand": "puma",
        "description": "Watch for unisex, color purple, size L, 100% nylon",
        "images": [
            "https://example.com/images/img68_a.jpg",
            "https://example.com/images/img68_b.jpg",
            "https://example.com/images/img68_c.jpg"
        ],
        "meta keys": [
            "puma",
            "watch",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 0,
        "rating": 4.3,
        "stock": 900
    },
    {
        "id": 69,
        "brand": "puma",
        "description": "Shorts for men, color green, size XS, 100% leather",
        "images": [
            "https://example.com/images/img69_a.jpg",
            "https://example.com/images/img69_b.jpg",
            "https://example.com/images/img69_c.jpg"
        ],
        "meta keys": [
            "puma",
            "shorts",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 5,
        "rating": 4.4,
        "stock": 1000
    },
    {
        "id": 70,
        "brand": "levi's",
        "description": "Jeans for women, color brown, size XL, 100% polyester",
        "images": [
            "https://example.com/images/img70_a.jpg",
            "https://example.com/images/img70_b.jpg",
            "https://example.com/images/img70_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "jeans",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.05,
            "height": 0.02
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 10,
        "rating": 4.5,
        "stock": 100
    },
    {
        "id": 71,
        "brand": "puma",
        "description": "Jacket for unisex, color red, size XS, 100% silk",
        "images": [
            "https://example.com/images/img71_a.jpg",
            "https://example.com/images/img71_b.jpg",
            "https://example.com/images/img71_c.jpg"
        ],
        "meta keys": [
            "puma",
            "jacket",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.06,
            "height": 0.03
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 15,
        "rating": 4.6,
        "stock": 200
    },
    {
        "id": 72,
        "brand": "adidas",
        "description": "Cap for unisex, color green, size XS, 100% cotton",
        "images": [
            "https://example.com/images/img72_a.jpg",
            "https://example.com/images/img72_b.jpg",
            "https://example.com/images/img72_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "cap",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 0,
        "rating": 4.7,
        "stock": 300
    },
    {
        "id": 73,
        "brand": "levi's",
        "description": "Watch for women, color gray, size XXL, 100% wool",
        "images": [
            "https://example.com/images/img73_a.jpg",
            "https://example.com/images/img73_b.jpg",
            "https://example.com/images/img73_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "watch",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 5,
        "rating": 4.8,
        "stock": 400
    },
    {
        "id": 74,
        "brand": "under armour",
        "description": "Watch for women, color white, size M, 100% wool",
        "images": [
            "https://example.com/images/img74_a.jpg",
            "https://example.com/images/img74_b.jpg",
            "https://example.com/images/img74_c.jpg"
        ],
        "meta keys": [
            "under armour",
            "watch",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 10,
        "rating": 4.9,
        "stock": 500
    },
    {
        "id": 75,
        "brand": "reebok",
        "description": "Backpack for men, color yellow, size L, 100% leather",
        "images": [
            "https://example.com/images/img75_a.jpg",
            "https://example.com/images/img75_b.jpg",
            "https://example.com/images/img75_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "backpack",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 15,
        "rating": 3.5,
        "stock": 600
    },
    {
        "id": 76,
        "brand": "nike",
        "description": "Shoes for men, color white, size M, 100% silk",
        "images": [
            "https://example.com/images/img76_a.jpg",
            "https://example.com/images/img76_b.jpg",
            "https://example.com/images/img76_c.jpg"
        ],
        "meta keys": [
            "nike",
            "shoes",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 0,
        "rating": 3.6,
        "stock": 700
    },
    {
        "id": 77,
        "brand": "reebok",
        "description": "Shoes for men, color gray, size L, 100% silk",
        "images": [
            "https://example.com/images/img77_a.jpg",
            "https://example.com/images/img77_b.jpg",
            "https://example.com/images/img77_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "shoes",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 5,
        "rating": 3.7,
        "stock": 800
    },
    {
        "id": 78,
        "brand": "nike",
        "description": "Watch for men, color green, size L, 100% polyester",
        "images": [
            "https://example.com/images/img78_a.jpg",
            "https://example.com/images/img78_b.jpg",
            "https://example.com/images/img78_c.jpg"
        ],
        "meta keys": [
            "nike",
            "watch",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.04,
            "height": 0.02
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 10,
        "rating": 3.8,
        "stock": 900
    },
    {
        "id": 79,
        "brand": "zara",
        "description": "Backpack for unisex, color yellow, size M, 100% silk",
        "images": [
            "https://example.com/images/img79_a.jpg",
            "https://example.com/images/img79_b.jpg",
            "https://example.com/images/img79_c.jpg"
        ],
        "meta keys": [
            "zara",
            "backpack",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.05,
            "height": 0.03
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 15,
        "rating": 3.9,
        "stock": 1000
    },
    {
        "id": 80,
        "brand": "gucci",
        "description": "Sweater for women, color gray, size L, 100% leather",
        "images": [
            "https://example.com/images/img80_a.jpg",
            "https://example.com/images/img80_b.jpg",
            "https://example.com/images/img80_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "sweater",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 0,
        "rating": 4.0,
        "stock": 100
    },
    {
        "id": 81,
        "brand": "puma",
        "description": "Jeans for men, color orange, size L, 100% leather",
        "images": [
            "https://example.com/images/img81_a.jpg",
            "https://example.com/images/img81_b.jpg",
            "https://example.com/images/img81_c.jpg"
        ],
        "meta keys": [
            "puma",
            "jeans",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 5,
        "rating": 4.1,
        "stock": 200
    },
    {
        "id": 82,
        "brand": "puma",
        "description": "Shorts for unisex, color red, size S, 100% wool",
        "images": [
            "https://example.com/images/img82_a.jpg",
            "https://example.com/images/img82_b.jpg",
            "https://example.com/images/img82_c.jpg"
        ],
        "meta keys": [
            "puma",
            "shorts",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.05,
            "height": 0.02
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 10,
        "rating": 4.2,
        "stock": 300
    },
    {
        "id": 83,
        "brand": "reebok",
        "description": "T-shirt for men, color yellow, size L, 100% leather",
        "images": [
            "https://example.com/images/img83_a.jpg",
            "https://example.com/images/img83_b.jpg",
            "https://example.com/images/img83_c.jpg"
        ],
        "meta keys": [
            "reebok",
            "t-shirt",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.06,
            "height": 0.03
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 15,
        "rating": 4.3,
        "stock": 400
    },
    {
        "id": 84,
        "brand": "zara",
        "description": "Sweater for women, color blue, size S, 100% polyester",
        "images": [
            "https://example.com/images/img84_a.jpg",
            "https://example.com/images/img84_b.jpg",
            "https://example.com/images/img84_c.jpg"
        ],
        "meta keys": [
            "zara",
            "sweater",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 0,
        "rating": 4.4,
        "stock": 500
    },
    {
        "id": 85,
        "brand": "puma",
        "description": "Shoes for men, color brown, size XL, 100% leather",
        "images": [
            "https://example.com/images/img85_a.jpg",
            "https://example.com/images/img85_b.jpg",
            "https://example.com/images/img85_c.jpg"
        ],
        "meta keys": [
            "puma",
            "shoes",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 5,
        "rating": 4.5,
        "stock": 600
    },
    {
        "id": 86,
        "brand": "puma",
        "description": "Shoes for women, color red, size XL, 100% cotton",
        "images": [
            "https://example.com/images/img86_a.jpg",
            "https://example.com/images/img86_b.jpg",
            "https://example.com/images/img86_c.jpg"
        ],
        "meta keys": [
            "puma",
            "shoes",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 10,
        "rating": 4.6,
        "stock": 700
    },
    {
        "id": 87,
        "brand": "adidas",
        "description": "Jeans for women, color yellow, size XL, 100% nylon",
        "images": [
            "https://example.com/images/img87_a.jpg",
            "https://example.com/images/img87_b.jpg",
            "https://example.com/images/img87_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "jeans",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 15,
        "rating": 4.7,
        "stock": 800
    },
    {
        "id": 88,
        "brand": "levi's",
        "description": "Cap for women, color yellow, size XXL, 100% leather",
        "images": [
            "https://example.com/images/img88_a.jpg",
            "https://example.com/images/img88_b.jpg",
            "https://example.com/images/img88_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "cap",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 0,
        "rating": 4.8,
        "stock": 900
    },
    {
        "id": 89,
        "brand": "new balance",
        "description": "Cap for unisex, color white, size S, 100% wool",
        "images": [
            "https://example.com/images/img89_a.jpg",
            "https://example.com/images/img89_b.jpg",
            "https://example.com/images/img89_c.jpg"
        ],
        "meta keys": [
            "new balance",
            "cap",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 5,
        "rating": 4.9,
        "stock": 1000
    },
    {
        "id": 90,
        "brand": "zara",
        "description": "Socks for men, color yellow, size L, 100% cotton",
        "images": [
            "https://example.com/images/img90_a.jpg",
            "https://example.com/images/img90_b.jpg",
            "https://example.com/images/img90_c.jpg"
        ],
        "meta keys": [
            "zara",
            "socks",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.04,
            "height": 0.02
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 10,
        "rating": 3.5,
        "stock": 100
    },
    {
        "id": 91,
        "brand": "adidas",
        "description": "Backpack for men, color gray, size S, 100% cotton",
        "images": [
            "https://example.com/images/img91_a.jpg",
            "https://example.com/images/img91_b.jpg",
            "https://example.com/images/img91_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "backpack",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.05,
            "height": 0.03
        },
        "category": "clothes",
        "price": 12.5,
        "sale": 15,
        "rating": 3.6,
        "stock": 200
    },
    {
        "id": 92,
        "brand": "gucci",
        "description": "Backpack for men, color gray, size L, 100% nylon",
        "images": [
            "https://example.com/images/img92_a.jpg",
            "https://example.com/images/img92_b.jpg",
            "https://example.com/images/img92_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "backpack",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.06,
            "height": 0.01
        },
        "category": "clothes",
        "price": 15.0,
        "sale": 0,
        "rating": 3.7,
        "stock": 300
    },
    {
        "id": 93,
        "brand": "puma",
        "description": "Shoes for women, color black, size XS, 100% leather",
        "images": [
            "https://example.com/images/img93_a.jpg",
            "https://example.com/images/img93_b.jpg",
            "https://example.com/images/img93_c.jpg"
        ],
        "meta keys": [
            "puma",
            "shoes",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 17.5,
        "sale": 5,
        "rating": 3.8,
        "stock": 400
    },
    {
        "id": 94,
        "brand": "h&m",
        "description": "Jeans for women, color yellow, size M, 100% cotton",
        "images": [
            "https://example.com/images/img94_a.jpg",
            "https://example.com/images/img94_b.jpg",
            "https://example.com/images/img94_c.jpg"
        ],
        "meta keys": [
            "h&m",
            "jeans",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.05,
            "height": 0.02
        },
        "category": "clothes",
        "price": 20.0,
        "sale": 10,
        "rating": 3.9,
        "stock": 500
    },
    {
        "id": 95,
        "brand": "levi's",
        "description": "Shorts for men, color blue, size XXL, 100% leather",
        "images": [
            "https://example.com/images/img95_a.jpg",
            "https://example.com/images/img95_b.jpg",
            "https://example.com/images/img95_c.jpg"
        ],
        "meta keys": [
            "levi's",
            "shorts",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.06,
            "height": 0.03
        },
        "category": "clothes",
        "price": 22.5,
        "sale": 15,
        "rating": 4.0,
        "stock": 600
    },
    {
        "id": 96,
        "brand": "adidas",
        "description": "Shorts for men, color gray, size M, 100% cotton",
        "images": [
            "https://example.com/images/img96_a.jpg",
            "https://example.com/images/img96_b.jpg",
            "https://example.com/images/img96_c.jpg"
        ],
        "meta keys": [
            "adidas",
            "shorts",
            "color for"
        ],
        "weight": 0.1,
        "dimensions": {
            "width": 0.04,
            "height": 0.01
        },
        "category": "clothes",
        "price": 25.0,
        "sale": 0,
        "rating": 4.1,
        "stock": 700
    },
    {
        "id": 97,
        "brand": "puma",
        "description": "Backpack for unisex, color green, size S, 100% wool",
        "images": [
            "https://example.com/images/img97_a.jpg",
            "https://example.com/images/img97_b.jpg",
            "https://example.com/images/img97_c.jpg"
        ],
        "meta keys": [
            "puma",
            "backpack",
            "color for"
        ],
        "weight": 0.15,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 27.5,
        "sale": 5,
        "rating": 4.2,
        "stock": 800
    },
    {
        "id": 98,
        "brand": "zara",
        "description": "Shoes for unisex, color black, size L, 100% cotton",
        "images": [
            "https://example.com/images/img98_a.jpg",
            "https://example.com/images/img98_b.jpg",
            "https://example.com/images/img98_c.jpg"
        ],
        "meta keys": [
            "zara",
            "shoes",
            "color for"
        ],
        "weight": 0.2,
        "dimensions": {
            "width": 0.06,
            "height": 0.02
        },
        "category": "clothes",
        "price": 30.0,
        "sale": 10,
        "rating": 4.3,
        "stock": 900
    },
    {
        "id": 99,
        "brand": "new balance",
        "description": "Jacket for women, color red, size XL, 100% nylon",
        "images": [
            "https://example.com/images/img99_a.jpg",
            "https://example.com/images/img99_b.jpg",
            "https://example.com/images/img99_c.jpg"
        ],
        "meta keys": [
            "new balance",
            "jacket",
            "color for"
        ],
        "weight": 0.25,
        "dimensions": {
            "width": 0.04,
            "height": 0.03
        },
        "category": "clothes",
        "price": 32.5,
        "sale": 15,
        "rating": 4.4,
        "stock": 1000
    },
    {
        "id": 100,
        "brand": "gucci",
        "description": "Watch for women, color black, size S, 100% leather",
        "images": [
            "https://example.com/images/img100_a.jpg",
            "https://example.com/images/img100_b.jpg",
            "https://example.com/images/img100_c.jpg"
        ],
        "meta keys": [
            "gucci",
            "watch",
            "color for"
        ],
        "weight": 0.05,
        "dimensions": {
            "width": 0.05,
            "height": 0.01
        },
        "category": "clothes",
        "price": 10.0,
        "sale": 0,
        "rating": 4.5,
        "stock": 100
    }
];

let drawingProducts = products;
const cards = document.querySelector(".product-grid");
const popupWindow = document.querySelector("#popup");
const closeBtn = popupWindow.querySelector("#popup button");
const popupContentWrapper = document.createElement("div");
popupContentWrapper.classList.add("popup-content");
popupWindow.appendChild(popupContentWrapper);

let popupImageInterval;

function draw(i) {
    cards.innerHTML = "";
    drawingProducts.forEach((product, index) => {
        function popup(e) {
            popupContentWrapper.innerHTML = `
                <div class="popup-images">
                    <img id="popup-main-img" src="${product.images[0]}" alt="">
                </div>
                <div class="popup-info">
                    <h2>${product.brand}</h2>
                    <p class="description">${product.description}</p>
                    <p class="price">$${product.price.toFixed(2)}
                        ${product.sale > 0 ? `<span class="old-price">$${(product.price / (1 - product.sale / 100)).toFixed(2)}</span>` : ""}
                    </p>
                    <p class="rating">⭐ ${product.rating}</p>
                    <p class="stock">Stock: ${product.stock}</p>
                    <div class="meta-tags">
                        ${product["meta keys"].map(key => `<span>${key}</span>`).join("")}
                    </div>
                </div>
            `;

            let index = 0;
            const mainImg = document.getElementById("popup-main-img");
            mainImg.alt = product["meta keys"][index];

            popupImageInterval = setInterval(() => {
                index = (index + 1) % product.images.length;
                mainImg.style.transform = "translateY(-20px)";
                mainImg.style.opacity = "0";
                setTimeout(() => {
                    mainImg.alt = product["meta keys"][index];
                    mainImg.src = product.images[index];
                    mainImg.style.transform = "translateY(0)";
                    mainImg.style.opacity = "1";
                }, 300);
            }, 1000);

            popupWindow.style.display = "block";
            document.body.style.overflow = "hidden";
            document.querySelectorAll(".container").forEach(cont => {
                cont.style.pointerEvents = "none";
                cont.style.filter = "blur(10px)";
            });
        }

        if ((index + 1) > i) {
            return;
        }

        const card = document.createElement("div");
        card.className = "card";
        card.id = index + 1;

        card.addEventListener("click", popup);

        const discountedPrice = product.sale > 0
            ? (product.price - (product.price * product.sale / 100)).toFixed(2)
            : null;

        const fullStars = Math.floor(product.rating);
        const halfStar = product.rating % 1 >= 0.5;
        let starsHTML = "★".repeat(fullStars);
        if (halfStar) starsHTML += "½";
        starsHTML = starsHTML.padEnd(5, "☆");

        const metaHTML = product["meta keys"].map(key => `<span>${key}</span>`).join("");

        card.innerHTML = `
            <div class="images">
                <img src="${product.images[0]}" alt="${product["meta keys"][0]}">
                <img src="${product.images[1]}" alt="${product["meta keys"][1]}">
                <img src="${product.images[2]}" alt="${product["meta keys"][2]}">
            </div>
            <div class="card-content">
                <div>
                    <h3>${product.brand}</h3>
                    <div class="category">${product.category}</div>
                    <div class="description">${product.description}</div>
                </div>
                <div>
                    <div class="price">
                        $${discountedPrice ?? product.price}
                        ${discountedPrice ? `<span class="old-price">$${product.price}</span>` : ""}
                    </div>
                    <div class="rating"><span>${starsHTML}</span> (${product.rating.toFixed(1)})</div>
                    <div class="stock">Stock: ${product.stock}</div>
                    <div class="details">
                        Weight: ${product.weight} kg | Size: ${product.dimensions.width}m × ${product.dimensions.height}m
                    </div>
                    <div class="meta-tags">${metaHTML}</div>
                </div>
            </div>
        `;

        cards.appendChild(card);
    });
}

let i = 8;
draw(i);

document.querySelector(".show-more").addEventListener("click", e => {
    e.preventDefault();

    if (i === 8) {
        document.querySelector(".show-less").style.display = "inline";
    }

    if (i < (drawingProducts.length - 8)) {
        draw(i += 8);
    } else {
        draw(i = drawingProducts.length);
        document.querySelector(".show-more").style.display = "none";
    }

});

document.querySelector(".show-less").addEventListener("click", e => {
    e.preventDefault();

    i -= 8;

    if (i < drawingProducts.length) {
        document.querySelector(".show-more").style.display = "inline";
    }

    if (i > 8) {
        draw(i);
    } else {
        draw(i = 8);
        document.querySelector(".show-less").style.display = "none";
    }

});

document.querySelector("#filter").addEventListener("change", e => {
    const val = e.target.value;
    if (val === "rating") {
        drawingProducts = [];
        drawingProducts = products.sort((a, b) => b["rating"] - a["rating"]);
        draw(i);
    } else if (val === "price") {
        drawingProducts = [];
        drawingProducts = products.sort((a, b) => b["price"] - a["price"]);
        draw(i);
    }
});

document.querySelector("#search").addEventListener("input", e => {
    const val = (e.target.value).trim();
    drawingProducts = [];
    products.forEach(product => {
        product["meta keys"].forEach(key => {
            if (key.toLowerCase() === val.toLowerCase()) {
                drawingProducts.push(product);
            }
        });

        if (val.length > 2) if (product.description.includes(val)) drawingProducts.push(product);

        if (product.brand.includes(val)) drawingProducts.push(product);
    });

    if (val === "") {
        drawingProducts = products;
    }

    draw(drawingProducts.length > 8 ? 8 : drawingProducts.length);
});

//

document.querySelectorAll('.card').forEach(card => {
    const imagesContainer = card.querySelector('.images');
    if (!imagesContainer) return;
    const imgs = imagesContainer.querySelectorAll('img');
    if (imgs.length <= 1) return;

    let index = 0;
    let interval;

    card.addEventListener('mouseenter', () => {
        interval = setInterval(() => {
            index = (index + 1) % imgs.length;
            imagesContainer.style.transform = `translateX(-${index * 100}%)`;
        }, 1000);
    });

    card.addEventListener('mouseleave', () => {
        clearInterval(interval);
        index = 0;
        imagesContainer.style.transform = 'translateX(0)';
    });
});

closeBtn.addEventListener("click", () => {
    popupWindow.style.display = "none";
    popupContentWrapper.innerHTML = "";
    document.body.style.overflow = "";
    document.querySelectorAll(".container").forEach(cont => {
        cont.style.pointerEvents = "";
        cont.style.filter = "";
    });
    clearInterval(popupImageInterval);
});