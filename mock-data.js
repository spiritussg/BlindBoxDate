function getMockUsers() {
    return [
        {
            id: 1,
            name: 'Isabelle',
            avatar: 'images/Isabelle.png',
            collection: [
                { series: 'Animal Crossing', name: 'Tom Nook', owned: 2 },
                { series: 'Animal Crossing', name: 'K.K. Slider', owned: 1 },
                { series: 'Animal Crossing', name: 'Celeste', owned: 1 },
                { series: 'Space', name: 'Astronaut', owned: 3 },
                { series: 'Space', name: 'Moon Rover', owned: 1 },
                { series: 'Desserts', name: 'Macaron', owned: 2 },
                { series: 'Desserts', name: 'Cupcake', owned: 1 },
            ],
            wishlist: [
                { series: 'Animal Crossing', name: 'Blathers' },
                { series: 'Space', name: 'Alien' },
                { series: 'Desserts', name: 'Cheesecake' },
                { series: 'Ocean', name: 'Jellyfish' },
            ]
        },
        {
            id: 2,
            name: 'Tom Nook',
            avatar: 'images/Tom_Nook.png',
            collection: [
                { series: 'Animal Crossing', name: 'Blathers', owned: 2 },
                { series: 'Space', name: 'Moon Rover', owned: 1 },
                { series: 'Desserts', name: 'Eclair', owned: 2 },
            ],
            wishlist: [
                { series: 'Animal Crossing', name: 'Tom Nook' },
                { series: 'Space', name: 'Comet' },
                { series: 'Desserts', name: 'Macaron' },
            ]
        },
        {
            id: 3,
            name: 'K.K. Slider',
            avatar: 'images/KK_Slider.png',
            collection: [
                { series: 'Space', name: 'Alien', owned: 2 },
                { series: 'Ocean', name: 'Jellyfish', owned: 1 },
                { series: 'Desserts', name: 'Cheesecake', owned: 3 },
            ],
            wishlist: [
                { series: 'Animal Crossing', name: 'Isabelle' },
                { series: 'Space', name: 'Astronaut' },
            ]
        },
         {
            id: 4,
            name: 'Blathers',
            avatar: 'images/Blathers.png',
            collection: [
                { series: 'Animal Crossing', name: 'Flick', owned: 1 },
                { series: 'Ocean', name: 'Dolphin', owned: 2 },
            ],
            wishlist: [
                { series: 'Animal Crossing', name: 'Celeste' },
                { series: 'Desserts', name: 'Cupcake' },
            ]
        }
    ];
}

function getMockSeries() {
    return {
        'Animal Crossing': [
            { name: 'Tom Nook' }, { name: 'K.K. Slider' }, { name: 'Isabelle' }, 
            { name: 'Blathers' }, { name: 'Celeste' }, { name: 'Flick' }, { name: 'Gulliver' }
        ],
        'Space': [
            { name: 'Astronaut' }, { name: 'Alien' }, { name: 'Moon Rover' }, 
            { name: 'Comet' }, { name: 'Black Hole' }, { name: 'Picky Angel' }
        ],
        'Desserts': [
            { name: 'Cupcake' }, { name: 'Macaron' }, { name: 'Eclair' },
            { name: 'Cheesecake' }, { name: 'Donut' }, { name: 'Ice Cream' }
        ],
        'Ocean': [
            { name: 'Jellyfish' }, { name: 'Dolphin' }, { name: 'Whale' },
            { name: 'Starfish' }, { name: 'Seahorse' }, { name: 'Coral' }
        ]
    };
}
