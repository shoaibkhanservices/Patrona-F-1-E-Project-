// Local Database for Dogs Breeds
const dogsDB = [
    {
        id: 1,
        name: "Labrador Retriever",
        country: "Canada/UK",
        type: "Sporting",
        behavior: "Friendly, Active, Outgoing",
        description: "The Labrador Retriever is one of the most popular breeds in the world, known for its friendly nature and high intelligence. They make excellent family pets and service dogs.",
        image: "https://plus.unsplash.com/premium_photo-1683134036144-82b0a3d50f11?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TGFicmFkb3IlMjBSZXRyaWV2ZXIlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 2,
        name: "German Shepherd",
        country: "Germany",
        type: "Herding",
        behavior: "Confident, Courageous, Smart",
        description: "A versatile working dog, capable of everything from guiding the blind to taking down criminals. They are intensely loyal and protective of their families.",
        image: "https://images.unsplash.com/photo-1613656741959-70b2eaeb6db8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8R2VybWFuJTIwU2hlcGhlcmQlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 3,
        name: "Golden Retriever",
        country: "Scotland",
        type: "Sporting",
        behavior: "Intelligent, Friendly, Devoted",
        description: "Golden Retrievers are excellent hunters, guide dogs, and family pets due to their patient nature. They love water and playing fetch.",
        image: "https://images.unsplash.com/photo-1687211818108-667d028f1ae4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8R29sZGVuJTIwUmV0cmlldmVyJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        id: 4,
        name: "French Bulldog",
        country: "France/UK",
        type: "Non-Sporting",
        behavior: "Adaptable, Playful, Smart",
        description: "With their bat-like ears and affectionate nature, Frenchies are one of the world's most popular small-dog breeds. They require minimal exercise but lots of love.",
        image: "https://images.unsplash.com/photo-1645362183592-c5601e49b3d1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEZyZW5jaCUyMEJ1bGxkb2clMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 5,
        name: "Bulldog",
        country: "United Kingdom",
        type: "Non-Sporting",
        behavior: "Docile, Willful, Friendly",
        description: "A dignified and kind breed, known for its loose skin, pushed-in nose, and rolling gait. They are calm companions perfect for relaxed lifestyles.",
        image: "https://images.unsplash.com/photo-1568315056761-1f1a3d66d72d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJ1bGxkb2clMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 6,
        name: "Poodle (Standard)",
        country: "Germany/France",
        type: "Non-Sporting",
        behavior: "Active, Proud, Very Smart",
        description: "Beneath the curly, hypoallergenic coat is an elegant athlete and companion for all reasons and seasons. They excel in agility and obedience training.",
        image: "https://plus.unsplash.com/premium_photo-1663045324784-5be64f38db45?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UG9vZGxlJTIwKFN0YW5kYXJkKSUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: 7,
        name: "Beagle",
        country: "United Kingdom",
        type: "Hound",
        behavior: "Merry, Friendly, Curious",
        description: "Beagles are excellent hunting dogs and loyal companions, known for their keen sense of smell. They are great with children and other dogs.",
        image: "https://plus.unsplash.com/premium_photo-1663127269060-38cef02d82e0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YmVhZ2xlJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        id: 8,
        name: "Rottweiler",
        country: "Germany",
        type: "Working",
        behavior: "Loyal, Loving, Confident",
        description: "A robust working breed of great strength descended from the mastiffs of the Roman legions. They are gentle playmates and protectors within the family circle.",
        image: "https://plus.unsplash.com/premium_photo-1693028809731-47471835365a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Um90dHdlaWxlciUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: 9,
        name: "Dachshund",
        country: "Germany",
        type: "Hound",
        behavior: "Friendly, Spunky, Curious",
        description: "The famous 'wiener dog', they were originally bred to dig into badger dens. They are lively and courageous to the point of rashness.",
        image: "https://images.unsplash.com/photo-1627808436533-c0000b2a8313?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fERhY2hzaHVuZCUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: 10,
        name: "Siberian Husky",
        country: "Siberia (Russia)",
        type: "Working",
        behavior: "Loyal, Outgoing, Mischievous",
        description: "Known for their amazing endurance and willingness to work, Huskies are beautiful sled dogs. They are friendly but can be independent and stubborn.",
        image: "https://images.unsplash.com/photo-1550973078-ce53733d6117?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2liZXJpYW4lMjBodXNreSUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 11,
        "name": "Doberman Pinscher",
        "country": "Germany",
        "type": "Working",
        "behavior": "Alert, Loyal, Fearless",
        "description": "Dobermans are powerful, energetic dogs known for loyalty and intelligence.",
        "image": "https://plus.unsplash.com/premium_photo-1664391975811-a7b73672a584?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8RG9iZXJtYW4lMjBQaW5zY2hlciUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 12,
        "name": "Shih Tzu",
        "country": "China",
        "type": "Toy",
        "behavior": "Affectionate, Playful, Outgoing",
        "description": "Shih Tzus are loving lap dogs bred for companionship.",
        "image": "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 13,
        "name": "Boxer",
        "country": "Germany",
        "type": "Working",
        "behavior": "Energetic, Fun-loving, Loyal",
        "description": "Boxers are playful, strong dogs with great family bonds.",
        "image": "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 14,
        "name": "Great Dane",
        "country": "Germany",
        "type": "Working",
        "behavior": "Gentle, Friendly, Dependable",
        "description": "Great Danes are gentle giants with calm temperaments.",
        "image": "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 15,
        "name": "Chihuahua",
        "country": "Mexico",
        "type": "Toy",
        "behavior": "Alert, Lively, Devoted",
        "description": "Chihuahuas are tiny dogs with huge personalities.",
        "image": "https://plus.unsplash.com/premium_photo-1677181729027-a7873c1f6cb5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fENoaWh1YWh1YSUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 16,
        "name": "Pomeranian",
        "country": "Germany/Poland",
        "type": "Toy",
        "behavior": "Playful, Smart, Curious",
        "description": "Pomeranians are fluffy, lively dogs with confident personalities.",
        "image": "https://plus.unsplash.com/premium_photo-1718060690374-2fcea18326bd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fFBvbWVyYW5pYW4lMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 17,
        "name": "Border Collie",
        "country": "United Kingdom",
        "type": "Herding",
        "behavior": "Energetic, Intelligent, Alert",
        "description": "Border Collies are extremely intelligent and excel in agility and obedience.",
        "image": "https://plus.unsplash.com/premium_photo-1661903055250-d4cd3d70f805?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Qm9yZGVyJTIwQ29sbGllJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 18,
        "name": "Cocker Spaniel",
        "country": "United Kingdom",
        "type": "Sporting",
        "behavior": "Gentle, Happy, Affectionate",
        "description": "Cocker Spaniels are cheerful dogs with silky coats and loving nature.",
        "image": "https://images.unsplash.com/photo-1736028169808-8310d4165526?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Q29ja2VyJTIwU3BhbmllbCUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 19,
        "name": "Australian Shepherd",
        "country": "United States",
        "type": "Herding",
        "behavior": "Smart, Energetic, Loyal",
        "description": "Australian Shepherds are hardworking dogs that thrive on activity.",
        "image": "https://images.unsplash.com/photo-1701826783940-d833a07a6ee2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEF1c3RyYWxpYW4lMjBTaGVwaGVyZCUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 20,
        "name": "Maltese",
        "country": "Malta",
        "type": "Toy",
        "behavior": "Gentle, Playful, Charming",
        "description": "Maltese dogs are affectionate companions with flowing white coats.",
        "image": "https://plus.unsplash.com/premium_photo-1669277336130-f5efae4b4d60?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8TWFsdGVzZSUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 21,
        "name": "Akita",
        "country": "Japan",
        "type": "Working",
        "behavior": "Dignified, Loyal, Courageous",
        "description": "Akitas are powerful dogs known for loyalty and calm confidence.",
        "image": "https://images.unsplash.com/photo-1679314540920-e37054878e8e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QWtpdGElMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 22,
        "name": "Alaskan Malamute",
        "country": "United States",
        "type": "Working",
        "behavior": "Strong, Friendly, Independent",
        "description": "Malamutes are large, powerful dogs bred for hauling heavy loads.",
        "image": "https://images.unsplash.com/photo-1624193527943-26a0b13835c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QWxhc2thbiUyME1hbGFtdXRlJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 23,
        "name": "Boston Terrier",
        "country": "United States",
        "type": "Non-Sporting",
        "behavior": "Friendly, Lively, Smart",
        "description": "Boston Terriers are compact, friendly dogs with tuxedo markings.",
        "image": "https://images.unsplash.com/photo-1701809206272-95d81f813816?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fCUyMm5hbWUlMjIlM0ElMjAlMjJCb3N0b24lMjBUZXJyaWVyJTIyJTJDJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 24,
        "name": "Bernese Mountain Dog",
        "country": "Switzerland",
        "type": "Working",
        "behavior": "Calm, Affectionate, Strong",
        "description": "Bernese Mountain Dogs are gentle giants with striking tri-color coats.",
        "image": "https://images.unsplash.com/photo-1560603065-d99d67c6efe5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QmVybmVzZSUyME1vdW50YWluJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 25,
        "name": "Pug",
        "country": "China",
        "type": "Toy",
        "behavior": "Charming, Mischievous, Loving",
        "description": "Pugs are compact dogs with big personalities and expressive faces.",
        "image": "https://images.unsplash.com/photo-1618655896205-af94835b8b19?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UHVnJTIwY2hpbmElMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 26,
        "name": "Samoyed",
        "country": "Siberia",
        "type": "Working",
        "behavior": "Friendly, Gentle, Alert",
        "description": "Samoyeds are famous for their smiling faces and fluffy white coats.",
        "image": "https://plus.unsplash.com/premium_photo-1674236550435-cffd5dddf90a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8U2Ftb3llZCUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 27,
        "name": "Shar Pei",
        "country": "China",
        "type": "Non-Sporting",
        "behavior": "Calm, Loyal, Independent",
        "description": "Shar Peis are known for their loose wrinkled skin and loyalty.",
        "image": "https://images.unsplash.com/photo-1664474205071-82d0b93bdca1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8U2hhciUyMHBlaSUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 28,
        "name": "Basset Hound",
        "country": "France",
        "type": "Hound",
        "behavior": "Laid-back, Patient, Charming",
        "description": "Basset Hounds are calm dogs with long ears and excellent scent skills.",
        "image": "https://images.unsplash.com/photo-1675218929693-3d57b1c2f31e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmFzc2V0JTIwaG91bmQlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 29,
        "name": "Saint Bernard",
        "country": "Switzerland",
        "type": "Working",
        "behavior": "Gentle, Patient, Friendly",
        "description": "Saint Bernards are massive dogs with kind hearts and calm nature.",
        "image": "https://images.unsplash.com/photo-1583511655879-0c6cce4a1b12?w=500&auto=format&fit=crop&q=60"
    },
    {
        "id": 30,
        "name": "Weimaraner",
        "country": "Germany",
        "type": "Sporting",
        "behavior": "Energetic, Intelligent, Alert",
        "description": "Weimaraners are sleek, athletic dogs bred for hunting.",
        "image": "https://images.unsplash.com/photo-1652793848425-9237d22bb407?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFdlaW1hcmFuZXIlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 31,
        "name": "Papillon",
        "country": "France",
        "type": "Toy",
        "behavior": "Alert, Happy, Intelligent",
        "description": "Papillons are small dogs with butterfly-like ears and sharp minds.",
        "image": "https://images.unsplash.com/photo-1601329493952-a6a52ad5d664?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UGFwaWxsb24lMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 32,
        "name": "Whippet",
        "country": "United Kingdom",
        "type": "Hound",
        "behavior": "Quiet, Athletic, Gentle",
        "description": "Whippets are sleek, fast dogs with calm indoor behavior.",
        "image": "https://images.unsplash.com/photo-1627928546880-503361ded790?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdoaXBwZXQlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 33,
        "name": "Bull Terrier",
        "country": "United Kingdom",
        "type": "Non-Sporting",
        "behavior": "Playful, Energetic, Loyal",
        "description": "Bull Terriers are muscular dogs with a distinctive egg-shaped head.",
        "image": "https://images.unsplash.com/photo-1729177753937-a3cd9adddf81?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QnVsbCUyMHRlcnJpZXIlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 34,
        "name": "Cane Corso",
        "country": "Italy",
        "type": "Working",
        "behavior": "Protective, Confident, Intelligent",
        "description": "Cane Corsos are powerful guardians with strong protective instincts.",
        "image": "https://images.unsplash.com/photo-1718609737695-54c04010442b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FuZSUyMGNvcnNvJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 35,
        "name": "Lhasa Apso",
        "country": "Tibet",
        "type": "Non-Sporting",
        "behavior": "Alert, Confident, Playful",
        "description": "Lhasa Apsos are small dogs bred as indoor watchdogs.",
        "image": "https://images.unsplash.com/photo-1607429982010-cdc2677c45ea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGhhc2ElMjBhcHNvJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 36,
        "name": "Irish Setter",
        "country": "Ireland",
        "type": "Sporting",
        "behavior": "Energetic, Friendly, Outgoing",
        "description": "Irish Setters are graceful dogs with beautiful red coats.",
        "image": "https://images.unsplash.com/photo-1693674648821-5ffd2c9ee262?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aXJpc2glMjBzZXR0ZXIlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 37,
        "name": "Newfoundland",
        "country": "Canada",
        "type": "Working",
        "behavior": "Sweet, Patient, Gentle",
        "description": "Newfoundlands are large dogs known for lifesaving instincts.",
        "image": "https://images.unsplash.com/photo-1609619352378-2274c27642d9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TmV3Zm91bmRsYW5kJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 38,
        "name": "Miniature Schnauzer",
        "country": "Germany",
        "type": "Terrier",
        "behavior": "Alert, Friendly, Smart",
        "description": "Miniature Schnauzers are spirited dogs with distinctive beards.",
        "image": "https://plus.unsplash.com/premium_photo-1661963197975-bb2c1b1baeaf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWluaWF0dXJlJTIwU2NobmF1emVyJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 39,
        "name": "Afghan Hound",
        "country": "Afghanistan",
        "type": "Hound",
        "behavior": "Independent, Elegant, Reserved",
        "description": "Afghan Hounds are known for long coats and dignified presence.",
        "image": "https://images.unsplash.com/photo-1631629971748-4e5947cbfc2f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QWZnaGFuJTIwaG91bmQlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 40,
        "name": "Jack Russell Terrier",
        "country": "United Kingdom",
        "type": "Terrier",
        "behavior": "Energetic, Bold, Intelligent",
        "description": "Jack Russells are small, energetic dogs with big personalities.",
        "image": "https://images.unsplash.com/photo-1602177997318-9ef568fd7404?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SmFjayUyMFJ1c3NlbGwlMjBUZXJyaWVyJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 41,
        "name": "Dalmatian",
        "country": "Croatia",
        "type": "Non-Sporting",
        "behavior": "Energetic, Friendly, Outgoing",
        "description": "Dalmatians are active dogs famous for their spotted coats.",
        "image": "https://images.unsplash.com/photo-1698522146643-48af8d585b10?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8RGFsbWF0aWFuJTIwZG9nfGVufDB8fDB8fHww"
    },
    {
        "id": 42,
        "name": "Tibetan Mastiff",
        "country": "Tibet",
        "type": "Working",
        "behavior": "Independent, Protective, Calm",
        "description": "Tibetan Mastiffs are ancient guardian dogs with massive size.",
        "image": "https://images.unsplash.com/photo-1717265362618-81cd08bfecf0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGliZXRhbiUyME1hc3RpZmYlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 43,
        "name": "Greyhound",
        "country": "United Kingdom",
        "type": "Hound",
        "behavior": "Gentle, Quiet, Athletic",
        "description": "Greyhounds are the fastest dog breed with calm indoor nature.",
        "image": "https://images.unsplash.com/photo-1626907638314-faacde3e30f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEdyZXlob3VuZCUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 44,
        "name": "Belgian Malinois",
        "country": "Belgium",
        "type": "Herding",
        "behavior": "Focused, Intelligent, Energetic",
        "description": "Malinois are elite working dogs used in police and military work.",
        "image": "https://images.unsplash.com/photo-1615663482253-acbc6c6da050?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEJlbGdpYW4lMjBNYWxpbm9pcyUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 45,
        "name": "English Springer Spaniel",
        "country": "United Kingdom",
        "type": "Sporting",
        "behavior": "Friendly, Energetic, Obedient",
        "description": "Springer Spaniels are lively dogs with great family temperament.",
        "image": "https://plus.unsplash.com/premium_photo-1673967770813-cd9083ea85e0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RW5nbGlzaCUyMFNwcmluZ2VyJTIwU3BhbmllbCUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 46,
        "name": "Havanese",
        "country": "Cuba",
        "type": "Toy",
        "behavior": "Social, Playful, Affectionate",
        "description": "Havanese are cheerful companion dogs with silky coats.",
        "image": "https://images.unsplash.com/photo-1631703243017-fdd57e781ed0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8SGF2YW5lc2UlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 47,
        "name": "Basenji",
        "country": "Africa",
        "type": "Hound",
        "behavior": "Independent, Curious, Quiet",
        "description": "Basenjis are unique dogs known for not barking.",
        "image": "https://images.unsplash.com/photo-1604319781834-9cb373738599?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmFzZW5qaSUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 48,
        "name": "Leonberger",
        "country": "Germany",
        "type": "Working",
        "behavior": "Gentle, Friendly, Confident",
        "description": "Leonbergers are massive yet gentle family dogs.",
        "image": "https://images.unsplash.com/photo-1617181815299-b24fd319f6b3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TGVvbmJlcmdlciUyMGRvZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        "id": 49,
        "name": "Chinese Crested",
        "country": "China",
        "type": "Toy",
        "behavior": "Affectionate, Lively, Alert",
        "description": "Chinese Cresteds are unique dogs with hairless appearance.",
        "image": "https://images.unsplash.com/photo-1612195203234-57b0d171d4a0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hpbmVzZSUyMENyZXN0ZWQlMjBkb2d8ZW58MHx8MHx8fDA%3D"
    },
    {
        "id": 50,
        "name": "Keeshond",
        "country": "Netherlands",
        "type": "Non-Sporting",
        "behavior": "Friendly, Alert, Playful",
        "description": "Keeshonds are fluffy dogs known for expressive faces.",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7sTyr4YmlrQ1SATUscbOgJ7AqBdfOmHgNlQ&s"
    }
];